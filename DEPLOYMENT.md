# DEPLOYMENT.md — Production Configuration, CI/CD & Launch Checklist

> Everything required to ship `D:\Arpit_Portfolio` safely to production on **Vercel + Supabase + GitHub**.

---

## 1. Environment Variables Matrix

### Public (Safe in Browser Bundle — Prefix `NEXT_PUBLIC_`)
| Variable | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (`https://<project>.vercel.app` initially; swap once custom domain is added) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project REST endpoint |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (protected strictly by RLS policies) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public site key |
| `NEXT_PUBLIC_SENTRY_DSN` | Optional Sentry client error DSN |

### Server-Only Secrets (**NEVER** Prefix `NEXT_PUBLIC_`)
| Variable | Where Set | Purpose |
| :--- | :--- | :--- |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel + Supabase Edge | Server Action contact inserts, rate-limit check, GH sync upsert |
| `GITHUB_TOKEN` | Supabase Edge Secrets | Fine-grained read-only PAT for GitHub GraphQL stats |
| `GITHUB_USERNAME` | Supabase Edge Secrets | Target GitHub profile handle |
| `RESEND_API_KEY` | Vercel + Supabase Edge | Transactional contact alert emails |
| `ADMIN_EMAIL` | Vercel + Supabase Edge | Notification recipient & admin middleware double-check |
| `TURNSTILE_SECRET_KEY` | Vercel | Server-side captcha token verification |
| `REVALIDATE_HMAC_SECRET` | Vercel + Supabase Webhook | Authenticates `POST /api/revalidate` requests |
| `IP_HASH_SALT` | Vercel | Random 32-byte salt for privacy-safe contact rate limiting |
| `SENTRY_AUTH_TOKEN` | Vercel (Build only) | Uploads readable production source maps |

---

## 2. Hosting & Region Pairing

- **Primary Host:** Vercel connected to `main` branch of `https://github.com/ArpitDalal05/Portfolio.git`.
- **Preview Deploys:** Enabled on all PRs (with Preview env vars pointing to staging or safe read-only prod keys — keep `contact_messages` test writes flagged or separate).
- **Region Optimization:** Pin Vercel Serverless Function region to **match your Supabase Postgres region** (e.g., `bom1` Mumbai ↔ Supabase `ap-south-1` Mumbai) for minimal SSR round-trip latency.

---

## 3. Caching, ISR & On-Demand Revalidation

- **Static / Texture Assets:** `Cache-Control: public, max-age=31536000, immutable` on `/textures/*` and `/fonts/*`.
- **Images (`next/image`):** `formats: ['image/avif', 'image/webp']`, `remotePatterns` strictly scoped to `<project-ref>.supabase.co/storage/v1/object/public/media/**`.
- **ISR Pages:** Tagged with `projects`, `now`, `skills`, `articles`, `testimonials`, `github`, `settings` + fallback `revalidate = 3600`.
- **Instant Busting:** Supabase DB webhooks sign payload with `HMAC-SHA256` (`x-signature` header) → `/api/revalidate` verifies with `crypto.timingSafeEqual` → calls `revalidateTag(...)`.

---

## 4. Security Headers (`next.config.ts`)

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- Scoped `Content-Security-Policy` allowing only self, Supabase Storage/API, Cloudflare Turnstile, Vercel Analytics, and Sentry ingest.

---

## 5. SEO, Metadata & Shareability

- Unique `<title>` (`%s · Arpit`), description, and canonical URL on every route.
- Dynamic `/api/og/[slug]` generating branded `1200×630` dark-matte cards with each project's `accent_hex`.
- JSON-LD structured data: `Person` on `/` and `/about`, `CreativeWork` on `/work/[slug]`, `Article` on `/writing/[slug]`.
- Clean `/sitemap.xml` and `/robots.txt` (explicitly disallowing `/admin` and `/api/`).

---

## 6. Pre-Launch Checklist (Go-Live Gate)

- [ ] All `.env` secrets set on Vercel & Supabase Edge; zero secrets committed to Git history.
- [ ] Supabase RLS enabled on **100%** of `public` tables; `get_advisors` returns zero security errors.
- [ ] Automated daily Supabase backups verified / active.
- [ ] GitHub Actions CI passes on `main` (`typecheck` · `lint` · `build` · Playwright E2E · LHCI).
- [ ] Custom domain DNS + HTTPS verified (`www` redirects cleanly to apex or vice versa).
- [ ] Send 1 real test message via `/contact` → confirm Supabase row + Resend email arrived.
- [ ] Edit 1 field in `/admin` → confirm HMAC revalidation updates live production page within 2 seconds.
- [ ] Verify OG preview renders cleanly on Twitter/X, LinkedIn, and WhatsApp/Discord share debuggers.
- [ ] Confirm Sentry receives zero unexpected errors and Vercel Speed Insights begins recording.
- [ ] Delete any temporary `seed` placeholder projects before sharing link publicly.
