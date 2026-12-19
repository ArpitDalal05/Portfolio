# AGENTS.md — AI Coding & Design Agent Instructions

> **Source of truth** for any AI agent or developer working in `D:\Arpit_Portfolio`.
> Read this file **first** before modifying code, running migrations, or installing packages.

---

## 1. Project Identity

- **Project:** Arpit's Personal Portfolio — *"Midnight Telemetry / Editorial Zine"*
- **Status:** Pre-code documentation & specification phase (do **not** scaffold app code until explicitly approved).
- **Primary Stack:** Next.js 15+ (App Router, React 19, TypeScript strict) · Tailwind CSS v4 · Radix UI / shadcn primitives · Motion (`motion/react`) · GSAP (`@gsap/react` + `ScrollTrigger`) · Lenis · **Supabase** (Postgres, Auth, Storage, Edge Functions) · **GitHub** (GraphQL/REST + Actions) · **Vercel**
- **Creative Goal:** Combine the dual-persona storytelling clarity of `adhamdannaway.com` with dark frosted glassmorphism, restrained analog editorial poster typography, and tactile graphite telemetry UI — **original, cohesive, 60fps smooth, zero generic AI slop**.

---

## 2. Documentation Map (Read Before Acting)

| File | When to Read It |
| :--- | :--- |
| [`README.md`](./README.md) | High-level overview, stack summary, directory layout |
| [`DESIGN.md`](./DESIGN.md) | Any UI styling, colors, fonts, spacing, shadows, blur, CSS classes, or CVA variants |
| [`MOTION.md`](./MOTION.md) | Any animation, hover/press state, scroll reveal, hero seam, rotary dial, arc dock, or Lenis/GSAP work |
| [`COMPONENTS.md`](./COMPONENTS.md) | Building or editing any component, page section, modal, form, or empty/loading/error state |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Routing, RSC vs. Client boundaries, data flows, key modules/hooks, error handling |
| [`DATABASE.md`](./DATABASE.md) | Any Supabase migration, table, RLS policy, Storage bucket, RPC, or Edge Function |
| [`INTEGRATIONS.md`](./INTEGRATIONS.md) | GitHub API sync, Resend, Turnstile, Sentry, Vercel, Stitch, Mobbin, Context7 |
| [`CONTENT.md`](./CONTENT.md) | Copywriting, identity, dual roles, featured projects, testimonials, and socials |
| [`ASSETS.md`](./ASSETS.md) | Portraits, project mockups, grain tile, favicon/monogram, audio, fonts |
| [`ROADMAP.md`](./ROADMAP.md) | Phase order, exit gates, challenges, and risk mitigations |
| [`DEPLOYMENT.md`](./DEPLOYMENT.md) | Env vars, CI/CD, caching/ISR/revalidation, SEO, OG images, launch checklist |
| [`QA.md`](./QA.md) | Playwright E2E tests, Lighthouse budgets, DevTools profiling, accessibility verification |

---

## 3. Installed Skills & MCP Routing Table

Always activate the matching local skill/MCP before starting work in that domain:

| Domain | Skill(s) to Read / Apply | MCP / Plugin to Use |
| :--- | :--- | :--- |
| **Library Docs (Next.js, Tailwind v4, Motion, GSAP, Supabase SSR)** | `context7-mcp` | `context7` (`resolve-library-id`, `query-docs`) — verify APIs before coding |
| **Visual Ideation & Layout Exploration** | `frontend-design`, `high-end-visual-design`, `ui-ux-pro-max`, `design-system` | `stitch` (2D mockups / `DESIGN.md`), `mobbin` (real shipped UI patterns) |
| **UI Components & Styling** | `tailwind-design-system`, `shadcn`, `ui-styling`, `ui-states`, `mobile-design` | — |
| **Micro-Interactions & Motion Craft** | `emil-design-eng`, `animate`, `choreograph`, `gestures`, `animation-performance`, `interrupt-ui`, `design-spells` | — |
| **GSAP + ScrollTrigger + Lenis** | `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` | — |
| **Database, RLS & Edge Functions** | `supabase`, `supabase-postgres-best-practices` | `supabase` MCP (`apply_migration`, `execute_sql`, `get_advisors`, `generate_typescript_types`) |
| **GitHub Repo, PRs & Stats** | — | `github-mcp-server` |
| **Deploys, Previews, Logs & Caching** | `deployments-cicd`, `env-vars`, `cdn-caching`, `runtime-cache`, `verification` | `vercel-plugin` MCP |
| **Performance, Visual & A11y QA** | `ui-a11y`, `ui-review`, `ux-audit`, `web-design-guidelines`, `playwright-skill`, `ponytail-review` | `chrome-devtools-mcp` (`lighthouse_audit`, `performance_start_trace`, `take_screenshot`) |

---

## 4. Non-Negotiable Engineering Laws

1. **Strict Visual Discipline (Anti-Slop):**
   - Never use generic purple/indigo neon gradients, random floating blobs, centered cookie-cutter 3-card grids, or unstyled shadcn defaults.
   - Respect the **60-30-10 color budget** defined in [`DESIGN.md`](./DESIGN.md). Never stack Vermilion, Cobalt, and Emerald at full glow inside the same viewport block.
   - Use exact tokens from `@theme` in `globals.css`. No arbitrary hex codes scattered across JSX unless coming dynamically from `project.accent_hex`.
2. **60fps Compositor-Only Motion:**
   - Animate **only** `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, `filter: blur()`, or `box-shadow` directly on scroll.
   - Follow [`MOTION.md`](./MOTION.md): no `ease-in` entrances, no `scale(0)` pops, snappy UI transitions (`150–300ms`), `useGSAP()` for every GSAP timeline, and full `prefers-reduced-motion: reduce` support.
   - Cap concurrent `backdrop-filter` glass panels visible per viewport to **≤ 3**.
   - Use a pre-baked `256×256` film-grain PNG/WebP tile — **never** a live SVG `<feTurbulence>` filter rendered per frame.
3. **Server-First Next.js Architecture:**
   - Default to **Server Components**. Add `'use client'` only on leaf interactive islands (`DualHero`, `SignalDeck`, `RotaryDial`, `ArcDock`, `CommandPalette`, forms).
   - Never fetch Supabase service-role secrets or GitHub PAT tokens in client code.
   - Always import Motion from `motion/react` (verify installed package via `context7`).
4. **Supabase Security & RLS Discipline:**
   - Every table in `public` **must** have Row Level Security enabled from creation.
   - Public `anon` writes are forbidden directly on tables; contact forms go through validated Server Actions, and view counts go through a locked `SECURITY DEFINER` RPC.
   - Wrap `auth.uid()` / `auth.jwt()` inside `(select ...)` in RLS policies to prevent per-row re-evaluation.
   - Run Supabase Security & Performance Advisors (`get_advisors`) after every migration.
5. **Accessibility & Progressive Enhancement:**
   - Semantic HTML (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), one `<h1>` per page, real DOM text (never trap copy inside canvas/SVG).
   - All custom interactive controls (Dual Hero seam scrubber, Rotary Skill Dial, Arc Dock, Command Palette) **must** support keyboard navigation and touch drag fallbacks.
   - Maintain `≥ 4.5:1` contrast for body/muted text and `≥ 3:1` for large text/controls.
6. **Code Hygiene & Honesty:**
   - TypeScript `strict: true`; zero `any` types (use generated `database.types.ts` + Zod inference).
   - Every data-driven component handles **loading, empty, error, long-content, and success** states.
   - Never ship unverified code: run `tsc --noEmit`, `eslint`, `next build`, and inspect live screenshots/traces before declaring a phase done.
   - Keep code lean — no speculative abstractions, unused dependencies, or premature CMS complexity.

---

## 5. Git & Workflow Conventions

- **Branches:** `main` (production, protected) · `dev` (integration) · `feat/<slug>` · `fix/<slug>` · `docs/<slug>`
- **Remote Repository:** `https://github.com/ArpitDalal05/Portfolio.git`
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `perf:`, `style:`, `test:`)
- **PR Gate:** Passing CI (`typecheck` + `lint` + `build` + Playwright smoke) + Vercel Preview URL visually inspected on desktop (`1440px`) and mobile (`390px`).

---

## 6. Current Phase Guardrail

> **Important:** Until Arpit confirms the filled details in [`CONTENT.md`](./CONTENT.md) and approves Phase 1 in [`ROADMAP.md`](./ROADMAP.md), keep changes strictly limited to documentation and optional design mockups (e.g., Stitch).
