# ROADMAP.md — Phased Build Plan, Exit Gates & Risk Register

> Ordered, verifiable milestones from empty workspace → production deployment. Each phase has a **strict exit gate** before moving forward.

---

## Phase Timeline

```mermaid
flowchart LR
  P0["Phase 0: Docs & Assets"] --> P1["Phase 1: Foundation & DB"]
  P1 --> P2["Phase 2: Shell, Dock & Dual Hero"]
  P2 --> P3["Phase 3: Showcase, Dial & Pages"]
  P3 --> P4["Phase 4: Integrations & /admin"]
  P4 --> P5["Phase 5: Polish, QA & Launch"]
```

---

## Detailed Phase Breakdown

### Phase 0 — Documentation, Content & Visual Direction *(Complete)*
- [x] Create full 13-file markdown blueprint in `D:\Arpit_Portfolio`.
- [x] Install & confirm AI toolkit (`Context7`, `Vercel`, `Stitch`, `Mobbin`, `Supabase`, `GitHub`, `Chrome DevTools`).
- [x] Fill [`CONTENT.md`](./CONTENT.md) with verified resume + Composio data (YouTube excluded, phone hidden, downloadable resume enabled).
- [x] Copy local variable `.woff2` fonts, generate film-grain tile, `AD` monogram/favicon, and cohesive hero/project visuals.
- [x] Commit initial foundation directly to `https://github.com/ArpitDalal05/Portfolio.git`.
- **Exit Gate:** Ready to start Phase 1 repo scaffold & Supabase schema!

### Phase 1 — Repo Scaffold, Design Tokens & Supabase Schema
- Initialize Next.js 15+ (App Router, TypeScript strict, Tailwind v4, pnpm).
- Create `src/styles/` (`globals.css`, `surfaces.css`, `typography.css`, `effects.css`), `next/font/google` wiring, CVA `Button`/`Badge`/`Surface` primitives, and `public/textures/grain-256.webp`.
- Configure Supabase project, apply SQL migrations (`admin_users`, `projects`, `skill_pillars`, `now_items`, `articles`, `testimonials`, `contact_messages`, `github_stats_cache`, `site_settings`, `increment_project_view` RPC, `media` bucket + RLS).
- Seed starter sample data (`seed.sql`) and generate `src/types/database.types.ts`.
- Push initial scaffold to GitHub repo and connect Vercel preview project.
- **Exit Gate:** `supabase` Security Advisor = 0 critical alerts · `pnpm typecheck && pnpm build` green · live preview URL online.

### Phase 2 — Global Chrome, Motion Core & Dual-Persona Hero
- Build `SmoothScrollProvider` (Lenis + GSAP `ticker` sync + reduced-motion gate).
- Build `TopWhisperBar`, `AmbientGlowCanvas`, `GrainOverlay`, `BottomArcDock`, `MenuOverlay`, `CommandPalette` (`⌘K`), and desktop `CustomCursor`.
- Build `DualPersonaHero` (`useHeroSeam` spring mask, ghost outlined type, floating glass chips, `RotatingStamp`, mobile touch scrubber).
- **Exit Gate:** Visually verified at `390px`, `768px`, and `1440px` · steady 60fps scrub verified in Chrome DevTools trace.

### Phase 3 — Core Portfolio Showcase & Secondary Routes
- Build `SignalDeck` ("Now Building"), `FeaturedWorksList` with dynamic `--ambient-rgb` hue bleed, `TelemetryBento` + `RotarySkillDial` + `GitHubPulseCard`, `AboutSplit`, `TestimonialsStrip`, `ClosingContactCTA`, `Footer`.
- Build `/work` (URL-synced filters + Grid/Index view), `/work/[slug]` (`BlockRenderer` + `NextProjectStamp`), `/about`, `/lab`, `/writing` + `/writing/[slug]`, and styled `not-found.tsx` / `error.tsx`.
- Implement loading skeletons, empty states, and long-content clamps across every data view.
- **Exit Gate:** All routes render real Supabase data cleanly with zero hydration warnings or CLS.

### Phase 4 — Backend Integrations & Protected `/admin` CMS
- Deploy `sync-github-stats` Edge Function + `pg_cron` (6h cadence).
- Build `/contact` Server Action (Zod + Turnstile + honeypot + hashed-IP throttle + Resend email).
- Build `/api/revalidate` (HMAC webhook) + connect Supabase DB webhooks.
- Build protected `/admin` (Auth login, project CRUD + image upload + accent picker + `now_items` editor + message inbox + manual GitHub sync trigger).
- **Exit Gate:** End-to-end tested: submitting contact saves + emails; editing a project in `/admin` refreshes live site via HMAC tag revalidation; GitHub snapshot updates cleanly.

### Phase 5 — Motion Polish, QA, SEO & Production Launch
- Motion & interruptibility audit (`improve-animations`, `interrupt-ui`, `animation-performance`).
- Accessibility & contrast sweep (`ui-a11y`, keyboard-only navigation, `prefers-reduced-motion`).
- Dynamic `/api/og/[slug]`, `sitemap.xml`, `robots.txt`, JSON-LD `Person` / `CreativeWork`, Sentry wiring, CSP headers.
- GitHub Actions CI (`typecheck` + `lint` + `build` + Playwright E2E + Lighthouse CI).
- Run `ponytail-review` to trim dead code, connect custom domain, verify real production smoke tests.
- **Exit Gate:** Lighthouse `Perf ≥ 92`, `A11y ≥ 95`, `Best Practices ≥ 95`, `SEO ≥ 95` · Zero console/Sentry errors · Ready to share publicly!

---

## Risk Register & Mitigations

| Risk | Likelihood | Impact | Mitigation |
| :--- | :--- | :--- | :--- |
| **`backdrop-filter` / grain lag on mid-tier phones** | High | High | Max 3 blurred surfaces visible; pre-baked `256×256` WebP tile; compositor-only animations |
| **Dual Hero hover unusable on mobile** | High | High | Dedicated touch drag scrubber + tap pills (`CRAFT \| SPLIT \| SYSTEMS`) |
| **LCP > 2.5s from oversized hero media/fonts** | Medium | High | `next/font/google` + `priority` WebP `<220KB` + `placeholder="blur"` + no `opacity: 0` LCP gate |
| **Too many glowing accents looking cluttered** | Medium | High | Enforce 60-30-10 rule & isolate `--ambient-rgb` per section |
| **GitHub API outage / rate limit** | Medium | Medium | Cached singleton row via 6h Edge Function; never called client-side |
| **Contact spam or RLS leakage** | Medium | High | RLS denies `anon` inserts; Turnstile + honeypot + hashed-IP throttle; `get_advisors` check |
| **Over-engineering `/admin` delays launch** | Medium | Medium | Keep Phase 4 `/admin` clean & focused on core CRUD; defer fancy drag-and-drop page builders |
