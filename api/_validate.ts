// Shared review validation + spam filtering used by both the Vercel serverless
// function (production) and the Vite dev middleware (local development).

export interface ReviewInput {
  name?: unknown;
  rating?: unknown;
  comment?: unknown;
  website?: unknown; // honeypot — real users never fill this
}

export interface CleanReview {
  name: string;
  rating: number;
  comment: string;
}

export type ValidateResult =
  | { ok: true; value: CleanReview }
  | { ok: false; status: number; error: string };

// Crude but effective spam signals for a small business review form.
const URL_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|xyz|info|store|shop|biz)\b)/i;
const SPAM_WORDS = [
  "viagra", "cialis", "casino", "porn", "crypto", "bitcoin", "loan",
  "seo service", "buy now", "click here", "free money", "telegram",
];

export function validateReview(input: ReviewInput): ValidateResult {
  // Honeypot: if filled, silently treat as spam.
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: false, status: 400, error: "Rejected." };
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const comment = typeof input.comment === "string" ? input.comment.trim() : "";
  const rating = Number(input.rating);

  if (name.length < 2 || name.length > 60) {
    return { ok: false, status: 400, error: "Please enter your name (2–60 characters)." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false, status: 400, error: "Rating must be between 1 and 5." };
  }
  if (comment.length < 5 || comment.length > 500) {
    return { ok: false, status: 400, error: "Please write a review between 5 and 500 characters." };
  }

  const haystack = `${name} ${comment}`.toLowerCase();
  if (URL_RE.test(haystack)) {
    return { ok: false, status: 400, error: "Links aren’t allowed in reviews." };
  }
  if (SPAM_WORDS.some((w) => haystack.includes(w))) {
    return { ok: false, status: 400, error: "Your review was flagged as spam." };
  }

  return { ok: true, value: { name, rating, comment } };
}
