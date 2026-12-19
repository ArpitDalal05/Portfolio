# INTEGRATIONS.md — External Services, APIs & AI Tooling Workflow

> Everything outside the Next.js codebase and how it integrates cleanly without leaking keys or creating fragile dependencies.

---

## 1. GitHub Integration

### A. Live Portfolio Telemetry (GraphQL API)
- **Token:** Fine-grained Personal Access Token (read-only: `public_repo` + profile read). Stored strictly in Supabase Edge Function secrets (`GITHUB_TOKEN`) and Vercel server env (if ever needed for fallback).
- **Query Pulls:**
  - `contributionsCollection.contributionCalendar.totalContributions` (last 12 months)
  - Weekly contribution bucket array (trimmed to latest **24 weeks** for the crisp Telemetry sparkline)
  - `repositories(privacy: PUBLIC, first: 100)` → count + summed `stargazerCount`
  - `pinnedItems(first: 6)` → name, description, primaryLanguage + color, stargazers, url, updatedAt
  - Latest commit SHA on default branch of this portfolio repo (displayed subtly in footer colophon!)
- **Graceful Degradation:** Browser never calls `api.github.com`. If GitHub returns `403`/`5xx`, `sync-github-stats` logs the error, preserves the previous cached row, and `/admin` shows the last successful `synced_at` timestamp.

### B. CI/CD & Repository Automation
- Connected directly to Vercel for automatic Preview URLs per PR.
- GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every PR and push to `main`:
  1. `pnpm install --frozen-lockfile`
  2. `pnpm typecheck` (`tsc --noEmit`)
  3. `pnpm lint`
  4. `pnpm build`
  5. Playwright E2E smoke suite against built app
  6. Lighthouse CI budget assertions (see [`QA.md`](./QA.md))

---

## 2. Supabase Integration

- Uses **`@supabase/ssr`** (cookie-aware auth for App Router & Middleware).
- Always run `npx supabase gen types typescript` (or Supabase MCP `generate_typescript_types`) whenever schema changes → saves to `src/types/database.types.ts`.
- Run **Security Advisor** and **Performance Advisor** after every migration.
- Local dev uses `.env.local` (never committed); production secrets managed in Vercel Environment Variables + Supabase Vault/Secrets.

---

## 3. Vercel Hosting & Observability

- **Region:** Auto-edge for middleware/OG; Node serverless functions pinned near Supabase project region (e.g., `bom1` Mumbai or `sin1` Singapore if targeting India/Asia — **match Vercel region to Supabase region** to cut SSR DB latency to `<15ms`!).
- **Features Used:** Preview Deployments, ISR + `revalidateTag()`, Web Analytics (cookieless), Speed Insights (real-user Core Web Vitals).
- **CSP & Headers:** Configured in `next.config.ts` (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, scoped `Content-Security-Policy` allowing Supabase Storage, Turnstile, and Google Fonts).

---

## 4. Email & Anti-Spam

- **Resend (`resend` SDK):** Sends clean dark-styled HTML notification to Arpit on every contact inquiry + optional crisp auto-confirmation to sender.
- **Cloudflare Turnstile:** Invisible / minimal dark widget on `/contact` form to block automated spam without ugly image CAPTCHAs.
- **Honeypot Field + Hashed-IP Rate Limit:** Backup protection inside the Server Action (`≤ 3` inquiries per IP hash per hour).

---

## 5. Error Monitoring

- **Sentry (`@sentry/nextjs`):** Lightweight error capture on client + server + Edge; source maps uploaded during production build; `tracesSampleRate: 0.1` so bundle/overhead stays minimal.

---

## 6. AI Design & Development Plugins Workflow

| Tool | Exact Stage to Use It |
| :--- | :--- |
| **Stitch Design** | Phase 0/1 visual exploration — generate & compare Dual-Persona Hero, Signal Deck, and Telemetry Bento layouts before coding |
| **Mobbin** | Reference real shipped dark-mode mobile navigation, archive filters, case-study headers, and empty states |
| **Context7** | Verify exact APIs for Next.js 15, Tailwind v4, `motion/react`, `@gsap/react`, `lenis`, and `@supabase/ssr` before writing code |
| **Supabase MCP** | Apply migrations, verify RLS via `get_advisors`, generate DB types, deploy Edge Functions |
| **GitHub MCP** | Repo creation, branches, PRs, code pushes, CI checks |
| **Vercel MCP** | Inspect preview builds, env vars, runtime logs, caching headers |
| **Chrome DevTools MCP** | Live screenshots (`390px`, `768px`, `1440px`), FPS/layout-shift traces, `lighthouse_audit` |
