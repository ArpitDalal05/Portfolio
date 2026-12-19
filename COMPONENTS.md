# COMPONENTS.md — UI Element Inventory, Contracts & State Matrix

> Every element, prop contract, responsive behavior, and mandatory UI state across all routes.

---

## 1. Global Persistent Chrome (`src/components/layout/`)

| Component | Key Elements & Responsibility | Responsive Notes | A11y Contract |
| :--- | :--- | :--- | :--- |
| **`TopWhisperBar`** | Left: SVG monogram + name + live emerald dot (`AVAILABLE`). Right: `WORK`, `ABOUT`, `CONTACT` links + `⌘K` pill button. | Desktop shows inline links; `<768px` hides links (accessible via bottom `MENU` dock). | `<header>` landmark, `aria-label="Primary"`, skip-to-content link first in tab order. |
| **`AmbientGlowCanvas`** | Fixed background layer holding dual radial gradients bound to `--ambient-rgb`. | Scales radius smoothly (`420px` mobile → `680px` desktop). | `aria-hidden="true"`, `pointer-events-none`. |
| **`GrainOverlay`** | Fixed pre-baked `256×256` tile at `3.5%` opacity (`mix-blend-overlay`). | Same tile across all viewports (no scaling blur). | `aria-hidden="true"`, `pointer-events-none`. |
| **`BottomArcDock`** | Hairline SVG arc spanning bottom center, animated progress stroke, Prev/Next chapter arrows, centered `MENU` trigger. | Stays compact (`max-w-[340px]`) on mobile above safe-area inset (`pb-[env(safe-area-inset-bottom)]`). | `<nav aria-label="Chapter navigation">`, `aria-expanded` on Menu trigger. |
| **`MenuOverlay`** | Frosted full-screen index overlay: large numbered links (`01 HOME` → `05 CONTACT`), quick social icons, availability badge, copy-email pill. | Single column large tap targets (`≥52px`) on mobile; 2-column split on desktop. | Focus trap, `Escape` closes, returns focus to trigger. |
| **`CommandPalette`** | `⌘K` / `Ctrl+K` modal powered by `cmdk`: jump to route/project, flip Hero mode (`Craft`/`Systems`), copy email, open GitHub, toggle reduced motion. | Full-width sheet near top on mobile; centered `max-w-[560px]` modal on desktop. | Combobox semantics, arrow-key navigation, `Escape` closes. |
| **`CustomCursor`** | Subtle trailing dot morphing into pill label (`VIEW`, `DRAG`, `NEXT`, `OPEN`) over `[data-cursor]` targets. | **Strictly disabled** on `@media (pointer: coarse)`. | `aria-hidden="true"`, `pointer-events-none`. |

---

## 2. Homepage Section Components

### A. `DualPersonaHero` (`src/components/hero/`)
- **Structure:** Ghost outlined background type (`CRAFT` / `BUILD` or Arpit's custom pair) · Tilted `4:5` dual-layer portrait frame (`Craft` base + `Systems` masked overlay) · Hairline vertical seam handle · Overlapping bold display headline · Left Craft & Right Systems meta-captions · 4 floating glass micro-chips (2 design, 2 live code telemetry) · Rotating vermilion `RotatingStamp` CTA (`SCROLL TO EXPLORE`).
- **Props:** `{ leftLabel, rightLabel, headline, craftPortrait, systemsPortrait, latestSha, featuredAnchorId }`
- **Touch / Mobile:** Displays tactile segmented pill scrubber (`CRAFT | SPLIT | SYSTEMS`) beneath portrait; swipe/drag supported.
- **States:** Priority image loaded with blur placeholder (`placeholder="blur"`); fallback monochrome abstract editorial visual if portrait asset not uploaded yet.

### B. `SignalDeck` (`src/components/showcase/SignalDeck.tsx`)
- **Inspiration:** Image 1 frosted glass media deck.
- **Structure:** Square cover thumbnail w/ edge glow · Live emerald equalizer bars + uppercase slot label (`CURRENTLY SHIPPING` / `LEARNING` / `LISTENING`) · Title + subtitle/branch · Milestone progress scrubber bar · Solid white circular primary button (opens live/repo link) · Optional prev/next mini toggle to cycle 3 `now_items`. *(Optional audio hum toggle if MP3 provided.)*
- **States:** Empty (`now_items` empty) collapses cleanly; missing cover falls back to subtle monogram gradient tile.

### C. `FeaturedWorksList` & `ProjectShowcaseCard` (`src/components/showcase/`)
- **Structure:** Alternating asymmetric rows showing index (`01`, `02`, `03`), tilted framed cover (`-1.5deg` / `+1.5deg`), overlapping title, role + year HUD label, 1-line hook, `outcome_metric` chip, and compact CTAs (`CASE STUDY` solid white + `LIVE`/`GITHUB` glass icon pills).
- **Interaction:** Hover updates parent `activeAccentHex` → smoothly shifts `AmbientGlowCanvas`!
- **States:** Loading skeletons matching exact `16:10` cover ratio; empty state with link to `/admin` (only shown if DB truly empty); long titles gracefully clamp at 2 lines (`line-clamp-2`).

### D. `TelemetryBento` & `RotarySkillDial` (`src/components/telemetry/`)
- **Inspiration:** Image 3 layered matte graphite dashboard + glowing cobalt dial.
- **Cards:**
  1. **`RotarySkillDial` (Span 7 cols desktop):** Interactive glowing cobalt SVG ring gauge; giant ultra-light `tabular-nums` metric inside; click ticks, drag ring, or use `←`/`→` keys to cycle skill pillars (*Interface, Frontend, Backend/Supabase, Motion, AI Workflows*), updating tools list & project count below.
  2. **`GitHubPulseCard` (Span 5 cols):** Cached yearly commits, public repos, total stars, minimal 24-week SVG sparkline, subtle `"Synced X ago"` mono footer.
  3. **`CraftSpecsCard` (Span 6 cols):** Lighthouse `99` target badge, avg LCP, primary stack pills, response-time SLA.
  4. **`HumanStatusCard` (Span 6 cols):** Playful Adham-inspired personal chips (live local clock in Arpit's timezone, availability status, coffee/tea meter, location).
- **States:** If `github_stats_cache` is older than 24h or missing, displays subtle `"Snapshot offline"` chip with neutral dashes (`—`) — never crashes or shows `NaN`.

### E. `AboutSplit` & `TestimonialsStrip`
- **Structure:** 2-column balanced manifesto (**Part Designer** with vermilion top hairline vs. **Part Engineer** with cobalt top hairline) + optional horizontal glass testimonial strip (automatically hidden if `testimonials` has 0 published rows).

### F. `ClosingContactCTA` & `Footer`
- **Structure:** Monumental statement (`HAVE SOMETHING WORTH BUILDING?`) · Solid white CTA (`/contact`) + one-click `COPY EMAIL` button (fires crisp Sonner toast) · 3-column minimal footer (Routes, Socials, Colophon + live short commit SHA badge).

---

## 3. Secondary Page Components

| Route | Key Components | Mandatory Edge States |
| :--- | :--- | :--- |
| **`/work`** | `ArchiveFilterBar` (URL-synced category pills + Grid/Index view toggle + debounced search) · `ArchiveGrid` · `ArchiveIndexRow` | No-match empty state with `"Reset filters"` button; URL param recovery on invalid category. |
| **`/work/[slug]`** | `CaseStudyHero` (accent bleed + metrics bar) · `BlockRenderer` (supports `prose`, `metrics_grid`, `split_image`, `gallery`, `code_highlight`, `callout`, `quote`) · `NextProjectStamp` (rotating vermilion circular CTA) | `notFound()` custom dark editorial 404 page; graceful handling of missing live/repo URLs or long code blocks (`overflow-x-auto`). |
| **`/about`** | `BioTimeline` · `RotarySkillDial` (shared) · `ToolsMatrix` · `OutsideScreenCards` | Clean responsive stacking on `390px`. |
| **`/lab`** | `ExperimentCard` grid + `PinnedReposGrid` (from `github_stats_cache.pinned_repos`) | Empty repos fallback linking directly to GitHub profile. |
| **`/writing` & `[slug]`** | `ArticleList` · `MdxArticleBody` (syntax-highlighted code, reading time, TOC) | Custom typography styles, `overflow-x-auto` tables/code, copy-code button. |
| **`/contact`** | `ContactForm` (React Hook Form + Zod + project type pills + budget selector + Turnstile + honeypot) · `DirectEmailCard` | Idle, inline field errors, submitting spinner, emerald success confirmation with ticket ID, rate-limit friendly message, network error retry. |
| **`/admin`** | `AdminLoginGate` · `ProjectTable` · `ProjectEditorForm` (image uploader, color picker for `accent_hex`, JSON/ordered block builder) · `NowItemsEditor` · `MessagesInbox` · `SyncGithubButton` | Auth redirect, upload size/MIME error toast, unsaved changes prompt, delete confirmation dialog. |

---

## 4. Universal State Checklist (Every Async View)

1. **Loading:** Geometry-matched dark matte pulse skeletons (`#151920` → `#1C212A`). Never generic spinning circles covering the page.
2. **Empty:** Clear editorial copy + single recovery action.
3. **Error:** Non-blocking inline alert or stale cache fallback (`error.tsx` boundary per segment).
4. **Long Content:** `line-clamp-2` on card titles/summaries, `min-w-0` on flex children, `break-words` on URLs/slugs.
5. **Offline / Slow Network:** Next.js image blur placeholders + disabled double-submit on forms.
6. **Success:** Crisp emerald check pulse + tactile Sonner toast (`duration: 3000ms`, bottom-center above Arc Dock!).
