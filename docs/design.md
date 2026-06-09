# Splash Bros Detailing — Website Improvement Design

**Date:** 2026-06-08
**Status:** Approved (user delegated full implementation — "just make it great")

## Goal

Make the Splash Bros Detailing marketing site "the best it can be" across four
user-chosen dimensions: **more bookings**, **more premium feel**, **better local
SEO**, and **easier to host**.

## Context

- One-page React + Vite + Tailwind v4 + shadcn/ui site, Framer Motion animations.
- Business: car detailing (primary) + boat detailing (secondary). Mobile + drop-off.
- Booking via Cal.com; deposits via Stripe; phone 602-935-0547; drop-off at
  W8594 Dunneisen Lane; Instagram @splashbrosdetailco.
- Currently wired for Replit (requires `PORT`/`BASE_PATH`, pnpm `catalog:` deps,
  Clerk auth) and a heavy Reviews backend (Express + Postgres + Clerk proxy).
- Real assets available: high-res job photos (IMG_*.JPG), 3 video clips (.MOV),
  Instagram exports (already used in Gallery).

## Decisions (from brainstorming)

| Question | Decision |
|---|---|
| Primary goal | All four: bookings, premium, SEO, host-ability |
| Reviews | Keep visitor-submitted, but harden + move to serverless |
| Hosting | Vercel/Netlify (static frontend + serverless function) |
| Positioning | Cars first, boats a strong secondary |
| Stats claims | Replace inflated numbers with honest non-numeric trust signals |
| Workflow | Implement all, check in at milestones with screenshots |

## Architecture target

- **Frontend:** static SPA, deployable to Vercel with zero env gymnastics.
  Remove Clerk entirely (`App.tsx`, sign-in/up routes, ClerkProvider). Keep
  React Query + Tooltip/Toaster providers.
- **Reviews API:** single Vercel serverless function (`/api/reviews`, GET+POST)
  backed by a free hosted Postgres (Neon) via a lightweight client. Add spam
  protection (honeypot + length/rate limits + basic content checks) and
  optional moderation flag so submissions are not auto-published blindly.
- **Local dev:** runs with `npm/pnpm dev` and sensible defaults; no required
  env vars to boot the frontend. Reviews degrade gracefully if API/DB absent
  (curated reviews still render).

## Workstreams

### 1. De-Replit + deploy-ready (host-ability)
- Strip Clerk from `App.tsx`; remove `SignIn`/`SignUp` pages and the throw-on-
  missing-key guard. Provide a clean default `BASE_PATH`/`PORT` so vite runs
  locally without manual env setup.
- Convert `artifacts/api-server` reviews route into a Vercel serverless function
  (`/api/reviews`) + Neon Postgres. Keep the same JSON contract the frontend
  expects (`{id,name,rating,comment,createdAt}`).
- Add `vercel.json`, `.env.example`, README with deploy steps.
- Remove dead components (`Rewards`, `Subscription`, `Testimonials`) unless we
  repurpose them.

### 2. SEO + performance (get found on Google)
- `LocalBusiness` (AutoDetailing) JSON-LD structured data with name, phone,
  address/geo, hours, services, sameAs (Instagram), priceRange.
- Canonical URL, geo meta, theme-color, refreshed title/description that include
  boats + locality; keep OG/Twitter cards (regenerate OG image if needed).
- Lazy-load gallery images, add width/height + `loading="lazy"`/`decoding`,
  compress oversized assets; preload only the hero image and heading font.
- `sitemap.xml` + `robots.txt`. Section anchors get proper headings.

### 3. Conversion + premium polish (bookings + premium)
- Persistent mobile sticky "Book Now" CTA bar.
- Hero: sharpen copy, optional before/after or video accent, stronger primary CTA.
- Add a tasteful before/after showcase using real high-res photos.
- Trust row near hero (insured, satisfaction guaranteed, locally owned) —
  replaces inflated Stats numbers.
- Pricing: fix vehicle-size tiers so mobile mode updates correctly; clarify
  deposit/fee language.
- Fix Footer dead links (remove unused socials, wire Privacy/Terms to the Policy
  section or real content). Honest Stats/trust signals.
- Accessibility pass: focus states, alt text, aria labels, reduced-motion.

## Out of scope (YAGNI)
- Customer accounts/auth, online payments beyond existing Stripe deposit links,
  blog/CMS, multi-page routing, i18n.

## Success criteria
- `npm run build` + typecheck pass; site runs locally with no manual env setup.
- Reviews submit + display via serverless function against a hosted DB, with
  spam protection.
- Lighthouse: Performance/SEO/Best-Practices/Accessibility all strong (>=90 goal).
- Valid `LocalBusiness` structured data (passes Rich Results test).
- No dead links; all claims truthful.
