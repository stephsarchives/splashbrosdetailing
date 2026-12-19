// Vercel serverless function: GET + POST /api/reviews
// Backed by a serverless Postgres (Neon). Set DATABASE_URL in your Vercel env.
//
// Written to be runtime-portable: uses raw Node res methods (no reliance on
// Vercel's res.status()/.json() helpers), lazy-imports the DB driver so a module
// issue can't crash the function, and always degrades GET to [] instead of 500.
import { validateReview } from "./_validate";

export const config = { runtime: "nodejs" };

// Reviews submitted in the last 10 minutes from one IP — basic flood control.
const RATE_LIMIT = 3;
const RATE_WINDOW_MIN = 10;

type AnyReq = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  on?: (event: string, cb: (chunk?: unknown) => void) => void;
};
type AnyRes = {
  statusCode: number;
  setHeader: (k: string, v: string) => void;
  end: (body?: string) => void;
};

function send(res: AnyRes, code: number, obj: unknown) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

function readBody(req: AnyReq): Promise<string> {
  // Vercel's enhanced request may already have parsed the body.
  if (req.body !== undefined && req.body !== null) {
    return Promise.resolve(typeof req.body === "string" ? req.body : JSON.stringify(req.body));
  }
  return new Promise((resolve) => {
    if (typeof req.on !== "function") return resolve("");
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => resolve(data));
    req.on("error", () => resolve(""));
  });
}

function clientIp(req: AnyReq): string {
  const fwd = req.headers["x-forwarded-for"];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  return ((raw as string | undefined)?.split(",")[0] || "unknown").trim();
}

export default async function handler(req: AnyReq, res: AnyRes) {
  const method = (req.method || "GET").toUpperCase();

  try {
    const DATABASE_URL = process.env.DATABASE_URL;
    if (!DATABASE_URL) {
      if (method === "GET") return send(res, 200, []);
      return send(res, 503, { error: "Reviews are temporarily unavailable." });
    }

    // Lazy import so a load-time problem is caught rather than crashing the fn.
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(DATABASE_URL);

    await sql`
      CREATE TABLE IF NOT EXISTS reviews (
        id          SERIAL PRIMARY KEY,
        name        TEXT NOT NULL,
        rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
        comment     TEXT NOT NULL,
        approved    BOOLEAN NOT NULL DEFAULT TRUE,
        ip          TEXT,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`;

    if (method === "GET") {
      const rows = await sql`
        SELECT id, name, rating, comment, created_at AS "createdAt"
        FROM reviews
        WHERE approved = TRUE
        ORDER BY created_at ASC`;
      return send(res, 200, rows);
    }

    if (method === "POST") {
      const raw = await readBody(req);
      let body: unknown = {};
      try { body = JSON.parse(raw || "{}"); } catch { /* keep {} */ }

      const result = validateReview(body as Record<string, unknown>);
      if (!result.ok) return send(res, result.status, { error: result.error });

      const ip = clientIp(req);
      const recent = await sql`
        SELECT COUNT(*)::int AS n FROM reviews
        WHERE ip = ${ip} AND created_at > now() - (${RATE_WINDOW_MIN} || ' minutes')::interval`;
      if ((recent[0]?.n ?? 0) >= RATE_LIMIT) {
        return send(res, 429, { error: "You’re posting too fast. Please try again later." });
      }

      const { name, rating, comment } = result.value;
      const inserted = await sql`
        INSERT INTO reviews (name, rating, comment, ip)
        VALUES (${name}, ${rating}, ${comment}, ${ip})
        RETURNING id, name, rating, comment, created_at AS "createdAt"`;
      return send(res, 201, inserted[0]);
    }

    return send(res, 405, { error: "Method not allowed." });
  } catch (err) {
    console.error("reviews api error:", err);
    // GET must never hard-fail — the frontend still shows curated reviews.
    if (method === "GET") return send(res, 200, []);
    return send(res, 500, { error: "Something went wrong. Please try again." });
  }
}
