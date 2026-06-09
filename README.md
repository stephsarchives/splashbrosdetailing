# Splash Bros Detailing — Website

Premium marketing site for Splash Bros Detailing (car &amp; boat detailing).
React + Vite + Tailwind CSS v4 + Framer Motion. Deploys to Vercel as a static
site with one serverless function for customer reviews.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173). No environment
variables are needed for local development — submitted reviews are saved to a
local `.dev-reviews.json` file so you can test the full flow offline.

Other commands:

```bash
npm run build       # production build → dist/
npm run preview     # preview the production build
npm run typecheck   # TypeScript check, no emit
```

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Import it at https://vercel.com/new — it auto-detects Vite.
3. (For reviews) create a free Postgres at https://neon.tech, copy its
   connection string, and add it in Vercel → Project → Settings → Environment
   Variables as `DATABASE_URL`. The `reviews` table is created automatically on
   first use.

That's it. The site is live; `/api/reviews` runs as a serverless function.

## Reviews & spam protection

- `GET /api/reviews` returns approved reviews; `POST` accepts new ones.
- Protection: honeypot field, length limits, link blocking, spam-word filter,
  and a per-IP rate limit (3 / 10 min). Submissions auto-publish; to require
  manual approval instead, change the `approved` default to `FALSE` in
  `api/reviews.ts` and approve rows in your database.

## Things to personalize

Almost everything lives in one file: **`src/config/site.ts`**. Edit it and the
whole site + SEO data updates.

- **Local SEO (important)** — fill in `city`, `state`, `postalCode`, `latitude`,
  and `longitude` in `src/config/site.ts`. These power the `LocalBusiness`
  structured data that helps you rank in "near me" Google searches. Blank fields
  are safely omitted (never faked), so add them when you can. Also set `url` to
  your real domain, and update the same domain in `public/sitemap.xml`,
  `public/robots.txt`, and the canonical/OG URLs in `index.html`.
- **Phone, address, booking links, Instagram** — all in `src/config/site.ts`.

## Photos

- Gallery photos live in `src/assets/gallery/` as `.webp`. Drop new ones in and
  run `node scripts/optimize-images.mjs` — they're auto-discovered, no code edit.
- Featured-work photos are in `src/assets/featured/`.

## Before / after slider (ready when you are)

`src/components/BeforeAfter.tsx` is a finished, accessible comparison slider. We
left it off the live page because there's no genuine "before" (dirty) photo yet —
faking one would be dishonest. When you shoot a real pair (same spot, messy →
detailed), drop the two images into `src/assets/featured/` and render
`<BeforeAfter before={...} after={...} alt="..." />` in a new section. Usage notes
are at the top of that file.
