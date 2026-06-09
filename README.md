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

- **`index.html` structured data** — fill in your real city, state, ZIP and
  map coordinates in the `application/ld+json` block, and update the canonical
  / Open Graph URL to your real domain. This is what helps you rank in local
  Google searches.
- **Footer social links** — only Instagram is wired up; add Facebook/others or
  remove them in `src/components/Footer.tsx`.
- **Booking links** — Cal.com / Stripe URLs live in the section components
  (`Hero`, `Pricing`, `BoatDetail`, `Contact`).
