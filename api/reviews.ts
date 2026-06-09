// Vercel serverless function: GET + POST /api/reviews
// Backed by a serverless Postgres (Neon). Set DATABASE_URL in your Vercel env.
import { neon } from "@neondatabase/serverless";
import { validateReview } from "./_validate";

type Req = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
};
type Res = {
  status: (code: number) => Res;
  json: (body: unknown) => void;
  setHeader: (k: string, v: string) => void;
};

const DATABASE_URL = process.env.DATABASE_URL;

// Reviews submitted in the last 10 minutes from one IP — basic flood control.
const RATE_LIMIT = 3;
const RATE_WINDOW_MIN = 10;

let schemaReady: Promise<void> | null = null;

function getSql() {
  if (!DATABASE_URL) throw new Error("DATABASE_URL is not configured.");
  return neon(DATABASE_URL);
}

function ensureSchema() {
  if (!schemaReady) {
    const sql = getSql();
    schemaReady = (async () => {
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
    })().catch((e) => {
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}

function clientIp(req: Req): string {
  const fwd = req.headers["x-forwarded-for"];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  return (raw?.split(",")[0] || "unknown").trim();
}

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");

  if (!DATABASE_URL) {
    // Degrade gracefully: the frontend still shows curated reviews.
    if (req.method === "GET") return res.status(200).json([]);
    return res.status(503).json({ error: "Reviews are temporarily unavailable." });
  }

  try {
    const sql = getSql();
    await ensureSchema();

    if (req.method === "GET") {
      const rows = await sql`
        SELECT id, name, rating, comment, created_at AS "createdAt"
        FROM reviews
        WHERE approved = TRUE
        ORDER BY created_at ASC`;
      return res.status(200).json(rows);
    }

    if (req.method === "POST") {
      const body =
        typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body ?? {});
      const result = validateReview(body);
      if (!result.ok) return res.status(result.status).json({ error: result.error });

      const ip = clientIp(req);
      const recent = await sql`
        SELECT COUNT(*)::int AS n FROM reviews
        WHERE ip = ${ip} AND created_at > now() - (${RATE_WINDOW_MIN} || ' minutes')::interval`;
      if ((recent[0]?.n ?? 0) >= RATE_LIMIT) {
        return res.status(429).json({ error: "You’re posting too fast. Please try again later." });
      }

      const { name, rating, comment } = result.value;
      const inserted = await sql`
        INSERT INTO reviews (name, rating, comment, ip)
        VALUES (${name}, ${rating}, ${comment}, ${ip})
        RETURNING id, name, rating, comment, created_at AS "createdAt"`;
      return res.status(201).json(inserted[0]);
    }

    return res.status(405).json({ error: "Method not allowed." });
  } catch (err) {
    console.error("reviews api error:", err);
    if (req.method === "GET") return res.status(200).json([]);
    return res.status(500).json({ error: "Something went wrong. Please try again." });
  }
}
