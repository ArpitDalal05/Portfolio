# QA.md — Quality Assurance, Performance Budgets & Verification Plan

> Used alongside **`playwright-skill`**, **`chrome-devtools-mcp`**, **`ui-a11y`**, **`ui-review`**, **`ux-audit`**, and **`web-design-guidelines`** during Phase 2–5.

---

## 1. Performance & Core Web Vitals Budgets (CI Gate)

| Metric | Target (Production) | Hard Fail Threshold |
| :--- | :--- | :--- |
| **Lighthouse Performance** | `≥ 95` (desktop) / `≥ 92` (mobile) | `< 88` |
| **Lighthouse Accessibility** | `≥ 98` | `< 95` |
| **Lighthouse Best Practices** | `100` | `< 92` |
| **Lighthouse SEO** | `100` | `< 95` |
| **LCP (Largest Contentful Paint)** | `< 1.8s` | `> 2.5s` |
| **INP (Interaction to Next Paint)** | `< 100ms` | `> 200ms` |
| **CLS (Cumulative Layout Shift)** | `< 0.02` | `> 0.08` |
| **Hero Initial JS (gzipped)** | `< 170 KB` | `> 240 KB` |
| **Scroll Frame Rate** | Steady `60fps` (0 dropped-frame spikes > 50ms) | Repeated jank |

---

## 2. Playwright E2E Test Suite (`tests/e2e/`)

| Test Spec | Critical User Flow Verified |
| :--- | :--- |
| `01-hero-and-nav.spec.ts` | Homepage loads without console errors; Dual Hero renders portrait + seam responds to pointer move and mobile pill buttons; `BottomArcDock` opens/closes `MenuOverlay` and `Escape` restores focus. |
| `02-command-palette.spec.ts` | `Cmd/Ctrl+K` opens palette, filters projects by title, navigates to `/work/[slug]`, and triggers Copy Email toast. |
| `03-work-archive.spec.ts` | Category filter pills update URL params & cards; Grid/Index view toggle persists across reload; empty search shows reset button. |
| `04-case-study.spec.ts` | `/work/[slug]` displays title, metrics, blocks, and rotating `NEXT CASE` stamp links to a valid next project; invalid slug renders custom 404. |
| `05-rotary-dial.spec.ts` | Clicking pillar ticks and pressing `ArrowRight` / `ArrowLeft` rotates active arc and updates tool list & numeric count. |
| `06-contact-form.spec.ts` | Inline Zod errors fire on invalid email/short message; valid submission (mocked Turnstile in test env) shows emerald confirmation state; honeypot silently rejects bots. |
| `07-admin-guard.spec.ts` | Unauthenticated visit to `/admin` redirects cleanly to `/admin/login`; no unpublished draft project slugs leak into `/work` or `/sitemap.xml`. |
| `08-reduced-motion.spec.ts` | With `reducedMotion: 'reduce'`, hero/dial/modals remain interactive with disabled continuous spinning loops. |

---

## 3. Responsive Visual Audit Matrix

Inspect live screenshots via `chrome-devtools-mcp` across **4 exact viewports**:
1. **`390×844` (iPhone mobile)** — verify touch hero scrubber, Arc Dock bottom safe-area clearance, no horizontal overflow (`scrollWidth <= innerWidth`), comfortable tap targets (`≥ 44×44px`).
2. **`768×1024` (Tablet portrait)** — verify Telemetry Bento grid wrapping, top nav collapse threshold, readable case-study width.
3. **`1440×900` (Standard laptop)** — verify hero proportions above the fold, tilted frame clearance, Signal Deck balance, ambient hue transition.
4. **`1920×1080` (Wide desktop)** — verify containers cap cleanly (`max-w-[1440px]` / `1280px`), grain tile seamless, ghost type doesn't clip awkwardly.

---

## 4. Chrome DevTools Motion & Paint Trace Checklist

- [ ] Start `performance_start_trace` → scrub Dual Hero seam + scroll full homepage + hover 3 project covers + drag Rotary Dial.
- [ ] Confirm **zero forced synchronous layouts (layout thrashing)** during scroll.
- [ ] Confirm **zero continuous main-thread blur/shadow repaints** from `AmbientGlowCanvas` or `GrainOverlay`.
- [ ] Verify `backdrop-filter` count visible simultaneously never exceeds **3**.
- [ ] Verify GSAP ScrollTriggers & Lenis listeners clean up cleanly on client route transitions (no duplicate listeners after 5 navigations).

---

## 5. Accessibility & Browser Compatibility Audit

- [ ] Keyboard-only pass: `Tab` through entire homepage → clear visible focus ring on every interactive control, skip-to-content works, no focus traps.
- [ ] Screen-reader semantics: landmark roles present, single `<h1>`, `aria-hidden="true"` on ghost outline letters/cursor/grain, descriptive `alt` text on all content images.
- [ ] Color contrast verified: primary `#F4F5F7`, secondary `#A7B0BE`, muted `#747F91` all `≥ 4.5:1` on dark surfaces.
- [ ] Cross-browser sanity check: **Chromium**, **Safari/WebKit** (check `backdrop-filter` prefix & smooth scroll), **Firefox** (check grain blend mode & font rendering).
