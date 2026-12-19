# Arpit's Portfolio — Midnight Telemetry / Editorial Zine

> A production-ready, dual-identity personal portfolio combining the storytelling clarity of [adhamdannaway.com](https://www.adhamdannaway.com/) with frosted dark glassmorphism, matte analog editorial typography, and tactile graphite telemetry UI — powered by **Next.js + Supabase + GitHub**.

**Workspace:** `D:\Arpit_Portfolio`  
**Status:** Documentation Complete (Ready for Content Input → Phase 1 Build)

---

## Creative Vision in One Sentence

An editorial dark-matte portfolio where visitors **literally scrub between your two disciplines** (Craft vs. Systems) in a tilted split-stage hero, explore case studies with **dynamic ambient color bleed**, inspect **live GitHub + Supabase telemetry** on a glowing rotary SVG dial, and navigate via a sleek **bottom hairline-arc chapter dock**.

---

## Design Synthesis Pillars

| Influence | Principle Borrowed | Original Execution |
| :--- | :--- | :--- |
| **adhamdannaway.com** | Dual-persona hook, UX narrative case studies, playful human warmth | Interactive split-stage portrait + honest metric-backed craft breakdown |
| **Dark Glass Media Deck** | Frosted blur, ambient artwork hue bleed, specular hairline border, solid white primary CTA, live emerald pulse | **"Now Building" Signal Deck** synced to active projects & GitHub |
| **Editorial Poster** | Matte charcoal grain, monumental angled display type breaking over tilted frame, ghost outline letters, rotating vermilion stamp, bottom arc menu | Subtle 3.5% film-grain zine layer, readable case-study slabs, rotating `NEXT CASE` stamp, persistent **Arc Dock** |
| **Tactile Telemetry UI** | Layered graphite depth, ultra-light tabular numerals, glowing cobalt rotary gauge | **Proof Telemetry Bento** + interactive **Skill Spectrum Rotary Dial** |

---

## Core Tech Stack

- **Frontend:** Next.js 15+ (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@theme` tokens), CVA (`class-variance-authority`), Radix UI / shadcn primitives
- **Motion:** Motion (`motion/react`), GSAP (`@gsap/react` + `ScrollTrigger`), Lenis smooth scroll
- **Backend & Storage:** **Supabase** (Postgres + RLS, Auth, Storage, Edge Functions, `pg_cron`)
- **Source & Live Data:** **GitHub** (GraphQL/REST API snapshot sync + Actions CI/CD)
- **Forms, Email & Ops:** Zod, React Hook Form, Cloudflare Turnstile, Resend, Sentry, Playwright, Lighthouse CI
- **Hosting:** Vercel (Edge, ISR + HMAC tag revalidation, Web Analytics, Dynamic OG)

---

## Planned Repository Structure

```text
D:\Arpit_Portfolio\
├── AGENTS.md                 # AI agent instructions & engineering laws
├── README.md                 # This file
├── DESIGN.md                 # Complete visual design system & tokens
├── MOTION.md                 # Animation choreography, physics & 60fps rules
├── COMPONENTS.md             # Element inventory, states & component contracts
├── ARCHITECTURE.md           # Routes, RSC boundaries, data flows & key modules
├── DATABASE.md               # Supabase SQL schema, RLS, Storage, RPCs & Edge Functions
├── INTEGRATIONS.md           # GitHub, Vercel, Resend, Turnstile, Sentry & tooling
├── CONTENT.md                # Arpit's fill-in copy & case-study workbook
├── ASSETS.md                 # Portrait, mockups, grain tile, icon, font & audio checklist
├── ROADMAP.md                # Phase 0–5 build plan & risk register
├── DEPLOYMENT.md             # Production env vars, CI/CD, caching, SEO & launch checklist
├── QA.md                     # Testing strategy, Playwright, Lighthouse & a11y audit
│
└── (Created in Phase 1+)
    ├── src/
    │   ├── app/              # App Router pages, layouts, API routes, OG generator
    │   ├── components/       # ui/, layout/, hero/, showcase/, telemetry/, admin/
    │   ├── hooks/            # useHeroSeam, useRotaryDial, useMotionConfig
    │   ├── lib/              # supabase/, queries/, github/, actions/, ambient/, validators/
    │   ├── styles/           # globals.css, surfaces.css, typography.css, effects.css
    │   └── types/            # database.types.ts, portfolio.ts
    ├── supabase/
    │   ├── migrations/       # Versioned Postgres SQL migrations + RLS
    │   ├── functions/        # Edge Functions (sync-github-stats, notify-contact)
    │   └── seed.sql          # Sample data for local/dev preview
    ├── tests/
    │   └── e2e/              # Playwright test suites
    └── public/
        ├── textures/         # Pre-baked 256×256 grain tile
        └── fonts/            # Optional local .woff2 fonts
```

---

## Quick Start Sequence (Next Steps)

1. Fill in your personal info, dual roles, and projects in [`CONTENT.md`](./CONTENT.md).
2. Gather or request generation of the visuals listed in [`ASSETS.md`](./ASSETS.md).
3. Review/tweak any visual preferences in [`DESIGN.md`](./DESIGN.md) or motion details in [`MOTION.md`](./MOTION.md).
4. Give the green light to start **Phase 1** in [`ROADMAP.md`](./ROADMAP.md) (scaffold app + Supabase schema + GitHub repo setup).
