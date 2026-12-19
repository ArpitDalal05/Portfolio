# ARCHITECTURE.md — System Design, Data Flows & Module Blueprint

> Single reference for how Next.js App Router, Supabase, GitHub, and Vercel interlock — optimized for **low client JS, instant cached reads, strict security, and zero layout shift**.

---

## 1. High-Level System Diagram

```mermaid
flowchart TB
  subgraph Client["Browser Client (React 19 + Motion + Lenis)"]
    UI["Editorial UI / Glass Decks / Rotary Dial"]
    HERO["DualPersonaHero (useMotionValue seam)"]
    CMD["CommandPalette + BottomArcDock"]
  end

  subgraph Edge["Vercel Edge & Next.js App Router"]
    RSC["Server Components (SSR / ISR + Tag Cache)"]
    SA["Server Actions (Contact, View RPC, Admin CRUD)"]
    OG["Edge OG Generator (/api/og/[slug])"]
    REV["Webhook Revalidator (/api/revalidate)"]
    MW["Middleware (/admin Auth Guard)"]
  end

  subgraph Supa["Supabase Platform"]
    PG[("Postgres DB + Strict RLS")]
    AUTH["Supabase Auth (Single Admin)"]
    STORE["Supabase Storage (media bucket)"]
    EF["Edge Functions (sync-github-stats, notify-contact)"]
    CRON["pg_cron (Every 6h)"]
  end

  subgraph GH["GitHub Ecosystem"]
    REPO["GitHub Repo & PR Previews"]
    API["GitHub GraphQL / REST API"]
    ACT["GitHub Actions (CI / Playwright / LHCI)"]
  end

  EXT["Resend Email · Cloudflare Turnstile · Sentry"]

  UI --> RSC
  HERO --> UI
  CMD --> RSC
  UI --> SA
  RSC -->|"Cached anon reads"| PG
  SA -->|"Validated writes / rate limit"| PG
  SA -->|"Signed image upload"| STORE
  SA -->|"Verify + Notify"| EXT
  MW --> AUTH
  STORE -->|"Optimized WebP / AVIF"| UI
  PG -->|"HMAC DB Webhook"| REV
  REV -->|"revalidateTag()"| RSC
  CRON --> EF
  EF -->|"Server-only GITHUB_TOKEN"| API
  EF -->|"Upsert github_stats_cache"| PG
  EF -->|"Contact alert email"| EXT
  REPO --> ACT
  ACT -->|"Promote on green"| Edge
  RSC --> OG
```

---

## 2. Route Map & Rendering Strategy

| Route | Rendering Strategy | Cache Tags | Auth | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `/` | ISR (`revalidate = 3600`) | `projects`, `now`, `skills`, `github`, `testimonials`, `settings` | Public | Primary showcase; zero client fetch waterfall |
| `/work` | SSR + URL-synced client filters | `projects` | Public | Shareable filtered URLs (`?category=systems&view=index`) |
| `/work/[slug]` | ISR + `generateStaticParams` | `projects`, `project:[slug]` | Public | Dynamic metadata + Edge OG image per case study |
| `/about` | ISR (`revalidate = 3600`) | `skills`, `settings` | Public | Shared `RotarySkillDial` + extended story |
| `/lab` | ISR (`revalidate = 3600`) | `projects`, `github` | Public | Experiments + cached pinned GitHub repos |
| `/writing` | ISR (`revalidate = 3600`) | `articles` | Public | Technical/design essays |
| `/writing/[slug]` | ISR + `generateStaticParams` | `articles`, `article:[slug]` | Public | MDX rendering with syntax highlight |
| `/contact` | Static shell + Server Action | `settings` | Public | Validated anti-spam inquiry flow |
| `/admin` | Dynamic SSR (`no-store`) | None | **Admin Only** | Protected by Middleware + Supabase Auth + RLS |
| `/admin/login` | Dynamic SSR | None | Public (noindex) | Magic link / password sign-in |
| `/api/revalidate` | Route Handler (`POST`) | — | **HMAC Secret** | Triggered by Supabase DB webhook or `/admin` |
| `/api/og/[slug]` | Edge Runtime (`GET`) | — | Public | Generates `1200×630` branded OG card using `accent_hex` |
| `/sitemap.xml` | Dynamic metadata route | `projects`, `articles` | Public | Excludes `/admin` |
| `/robots.txt` | Metadata route | — | Public | Disallows `/admin` & `/api/` |

---

## 3. Server vs. Client Component Boundary

| Keep as Server Component (Default) | Mark `'use client'` (Thin Interactive Islands) |
| :--- | :--- |
| Page shells, data fetching, `ProjectShowcaseCard` layout/prose, `AboutSplit`, `TestimonialsStrip`, `Footer`, `MdxArticleBody`, `CaseStudyHero`, metadata/JSON-LD | `SmoothScrollProvider` (Lenis + GSAP), `AmbientGlowCanvas`, `DualPersonaHero` (pointer/drag seam), `SignalDeck` (cycle/audio), `RotarySkillDial`, `BottomArcDock`, `MenuOverlay`, `CommandPalette`, `CustomCursor`, `ContactForm`, `ArchiveFilterBar`, `/admin` editors |

*Rule:* Pass plain serialized JSON props from Server → Client. Never pass Supabase clients or class instances across the boundary.

---

## 4. Core Data Flows

### Flow 1: Public Page Load (Zero Waterfall)
1. Request hits Vercel Edge → serves ISR HTML immediately on cache hit.
2. On miss/revalidation, Server Component runs `Promise.all([getFeaturedProjects(), getNowItems(), getSkillPillars(), getGithubStats(), getTestimonials(), getSiteSettings()])`.
3. Queries use `src/lib/queries/portfolio.ts` with typed `unstable_cache` tags.
4. HTML streams with LCP hero portrait preloaded (`priority`) + initial `--ambient-rgb` inline CSS variable so zero color flash occurs.

### Flow 2: GitHub Telemetry Sync (Zero Browser API Exposure)
1. `pg_cron` invokes Edge Function `sync-github-stats` every **6 hours** (manual trigger also available in `/admin`).
2. Edge Function calls GitHub GraphQL API using server-only secret `GITHUB_TOKEN`.
3. Computes yearly contributions, 24-week sparkline array, public repo count, total stars, pinned repos, and latest commit SHA of portfolio repo.
4. Upserts singleton row (`id = 1`) in `github_stats_cache`.
5. Supabase DB webhook hits `POST /api/revalidate` (HMAC signed) → clears `'github'` cache tag.

### Flow 3: Contact Form Submission (Defense-in-Depth)
1. Client validates inline using Zod + React Hook Form.
2. Server Action `submitInquiry()` re-validates via Zod, checks hidden honeypot field, verifies Cloudflare Turnstile token, hashes client IP (`SHA-256` + server salt) to enforce `≤ 3 submissions / hour`.
3. Inserts row into `contact_messages` using server-only `createAdminSupabase()`.
4. Sends alert email via Resend (and optional crisp confirmation email to sender).
5. Returns `{ ok: true, ticketId }` → UI plays emerald success transition.

### Flow 4: Admin CMS Update → Instant Edge Refresh
1. Authenticated admin signs in via `/admin/login`.
2. Middleware checks session & email match (`ADMIN_EMAIL`).
3. Image uploads push straight to Supabase Storage `media/projects/<slug>/...` (MIME & size validated).
4. Saving a project/now-item/setting writes to Postgres (enforced by RLS).
5. DB webhook fires `/api/revalidate` → calls `revalidateTag('projects')` and `revalidatePath('/work/[slug]')`.

---

## 5. Key Modules & Function Signatures

| File Path | Exports | Responsibility |
| :--- | :--- | :--- |
| `src/lib/supabase/server.ts` | `createServerSupabase()`, `createAdminSupabase()` | Safe SSR/anon client vs. `server-only` service-role client |
| `src/lib/supabase/client.ts` | `createBrowserSupabase()` | Minimal browser client used strictly for `/admin` Auth & Storage uploads |
| `src/lib/queries/portfolio.ts` | `getFeaturedProjects()`, `getArchiveProjects(filters)`, `getProjectBySlug(slug)`, `getSkillPillars()`, `getNowItems()`, `getArticles()`, `getGithubStats()`, `getSiteSettings()` | Single typed data-access layer wrapped in `unstable_cache` with tags |
| `src/lib/github/client.ts` | `fetchGitHubSnapshot(username, token)` | Shared GraphQL fetch + defensive fallback normalizer |
| `src/lib/actions/contact.ts` | `submitInquiry(prev, formData)` | Zod validation, Turnstile check, IP throttle, DB write, Resend dispatch |
| `src/lib/actions/projects.ts` | `saveProject(input)`, `deleteProject(id)`, `incrementProjectView(slug)`, `triggerRevalidate(tags)` | Admin CRUD + safe view counter RPC |
| `src/lib/validators/schemas.ts` | `contactSchema`, `projectSchema`, `nowItemSchema`, `caseStudyBlockSchema` | Shared Zod schemas (single source of truth client + server) |
| `src/lib/ambient/color.ts` | `hexToRgbTriplet(hex)`, `safeAccentHex(input)`, `buildAmbientVars(hex)` | Converts stored hex accents into `--ambient-rgb` safely |
| `src/hooks/useHeroSeam.ts` | `useHeroSeam(ref)` | Pointer/touch spring math (`useMotionValue` + `useSpring`) without re-renders |
| `src/hooks/useRotaryDial.ts` | `useRotaryDial(items, initial)` | Polar angle drag math + discrete detent snapping + keyboard nav |
| `src/hooks/useMotionConfig.ts` | `useMotionConfig()` | Unified reduced-motion detection + manual user override |

---

## 6. Error Handling & Resilience Strategy

- Route-level `error.tsx` and `not-found.tsx` styled in matching dark editorial aesthetic.
- Supabase query errors are caught in `queries/portfolio.ts` and logged to Sentry, returning empty safe arrays or stale cached snapshots instead of white-screening the homepage.
- `server-only` package imported at the top of `src/lib/supabase/admin.ts` and `src/lib/github/client.ts` so Next.js refuses to bundle secrets into client JS at build time.
