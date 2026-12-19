// Vercel serverless function: GET + POST /api/reviews
// Backed by a serverless Postgres (Neon). Set DATABASE_URL in your Vercel env.
//
// Self-contained on purpose: NO relative imports (Vercel can fail to bundle
// `_`-prefixed helper files, which crashes the function at load before any
// try/catch can run). The DB driver is imported lazily inside the handler.

export const config = { runtime: "nodejs" };

// Reviews submitted in the last 10 minutes from one IP — basic flood control.
const RATE_LIMIT = 3;
const RATE_WINDOW_MIN = 10;

const URL_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|xyz|info|store|shop|biz)\b)/i;
const SPAM_WORDS = [
  "viagra", "cialis", "casino", "porn", "crypto", "bitcoin", "loan",
  "seo service", "buy now", "click here", "free money", "telegram",
];

type CleanReview = { name: string; rating: number; comment: string };
type ValidateResult =
  | { ok: true; value: CleanReview }
  | { ok: false; status: number; error: string };

function validateReview(input: Record<string, unknown>): ValidateResult {
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: false, status: 400, error: "Rejected." }; // honeypot
  }
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const comment = typeof input.comment === "string" ? input.comment.trim() : "";
  const rating = Number(input.rating);

  if (name.length < 2 || name.length > 60)
    return { ok: false, status: 400, error: "Please enter your name (2–60 characters)." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5)
    return { ok: false, status: 400, error: "Rating must be between 1 and 5." };
  if (comment.length < 5 || comment.length > 500)
    return { ok: false, status: 400, error: "Please write a review between 5 and 500 characters." };

  const haystack = `${name} ${comment}`.toLowerCase();
  if (URL_RE.test(haystack))
    return { ok: false, status: 400, error: "Links aren’t allowed in reviews." };
  if (SPAM_WORDS.some((w) => haystack.includes(w)))
    return { ok: false, status: 400, error: "Your review was flagged as spam." };

  return { ok: true, value: { name, rating, comment } };
}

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
      let body: Record<string, unknown> = {};
      try { body = JSON.parse(raw || "{}"); } catch { /* keep {} */ }

      const result = validateReview(body);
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
    if (method === "GET") return send(res, 200, []);
    return send(res, 500, { error: "Something went wrong. Please try again." });
  }
}
