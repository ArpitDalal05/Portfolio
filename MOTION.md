# MOTION.md — Animation Choreography, Physics & 60fps Rules

> Guided by Emil Kowalski’s design-engineering principles (`emil-design-eng`, `animate`, `choreograph`, `gestures`, `interrupt-ui`) and official GSAP React patterns (`gsap-react`, `gsap-scrolltrigger`).

---

## 1. Motion Philosophy (When to Animate vs. Not)

- **Purpose over spectacle:** Motion communicates *spatial relationship, dual-persona identity, tactile feedback, or active state* — never decoration that delays reading.
- **High-frequency elements stay instant:** Navigation clicks, filter switching, copy buttons, and `⌘K` search results must feel immediate (`≤ 180ms` or instant state flip).
- **Never `scale(0)` entrances:** Elements enter from `scale(0.95)`–`scale(0.97)` paired with `opacity: 0 → 1`, originating from their trigger (`transform-origin` matched to anchor).
- **No `ease-in` on UI entrances:** Always use crisp deceleration (`ease-out` / custom expo-out) for arrivals, faster symmetric curves for exits.
- **Interruptible by default:** Rapidly hovering/clicking across hero modes, projects, or dial segments must smoothly retarget velocity via springs — never lock input or jump back to frame zero.

---

## 2. Physics & Timing Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| **`ease.expoOut`** | `[0.22, 1, 0.36, 1]` | Section reveals, modal entrances, editorial frame settling |
| **`ease.uiOut`** | `[0.16, 1, 0.3, 1]` | Snappy hover states, drawer slides, pills (`180–260ms`) |
| **`ease.ambient`** | `ease-out` (`700ms`) | Background `--ambient-rgb` hue crossfades |
| **`spring.seam`** | `{ stiffness: 180, damping: 26, mass: 0.9 }` | Dual-Persona Hero vertical seam pointer tracking |
| **`spring.dial`** | `{ stiffness: 260, damping: 30, mass: 0.8 }` | Rotary Skill Dial angle snap & active tick detent |
| **`spring.micro`** | `{ stiffness: 420, damping: 32, mass: 0.6 }` | Button press, magnetic pill return, cursor morph |
| **`duration.micro`** | `140–200ms` | Tooltips, button hover, focus transitions |
| **`duration.ui`** | `220–300ms` | Drawers, `⌘K`, tabs, filter indicator (`layoutId`) |
| **`duration.editorial`** | `500–700ms` | Hero mount stagger, tilted cover leveling |

---

## 3. Tool Split: Motion vs. GSAP vs. CSS

| Tool | Exact Responsibility | Why |
| :--- | :--- | :--- |
| **Pure CSS** | Static hovers, focus rings, `.eq-bar` idle pulse, `.stamp-spin` slow rotation (`22s linear infinite`), film-grain layer | Zero JS overhead, GPU compositor native |
| **Motion (`motion/react`)** | Dual-Hero pointer seam (`useMotionValue` + `useSpring`), Signal Deck swaps, `layoutId` active pills, `⌘K` & Menu overlays, Rotary Dial drag spring, custom cursor | Declarative React state, interruptible springs, effortless `AnimatePresence` exits |
| **GSAP (`@gsap/react` + `ScrollTrigger`)** | Scroll-linked parallax on giant ghost typography, subtle horizontal drift on case-study numbers, progressive case-study reading progress arc | Precision scroll scrubbing with automatic cleanup via `useGSAP()` |
| **Lenis** | Subtle weighted smooth scrolling (desktop wheel only; `syncTouch: false` so native mobile momentum stays crisp) | Tactile editorial glide synchronized directly to `gsap.ticker` |

### Mandatory Lenis + GSAP Integration Pattern

```ts
// Inside SmoothScrollProvider ('use client')
lenis.on('scroll', ScrollTrigger.update);
const tick = (time: number) => lenis.raf(time * 1000);
gsap.ticker.add(tick);
gsap.ticker.lagSmoothing(0);

return () => {
  gsap.ticker.remove(tick);
  lenis.destroy();
};
```
*Always gate Lenis behind `!prefersReducedMotion` and clean up `tick` on unmount.*

---

## 4. Signature Choreography Blueprints

### A. Initial Hero Mount Sequence (`≤ 850ms` total — Zero Blocking LCP)
- **T+0ms:** Portrait frame & `<h1>` are visible in initial HTML/opacity-ready state (avoid hiding LCP behind `opacity: 0` waiting for JS!).
- **T+0–450ms:** Portrait frame gently settles (`scale: 1.03 → 1`, `rotate: -3.5deg → -2deg`).
- **T+80–520ms:** Ghost outline letters slide `±24px → 0` horizontally (`expoOut`).
- **T+160–600ms:** Floating glass micro-chips settle (`y: 12 → 0`, `opacity: 0 → 1`, `60ms` stagger).
- **T+300ms:** Rotating vermilion circular stamp fades in and begins gentle `22s` continuous orbit.

### B. Pointer-Scrubbed Dual-Persona Hero Seam
- Track pointer X inside hero stage via **`useMotionValue`** (zero React state re-renders per pixel!).
- Smooth with `useSpring(rawPct, spring.seam)`.
- Drive:
  - `clip-path: inset(0 calc(100% - var(--seam)) 0 0)` on the **Systems** portrait layer over the **Craft** base layer.
  - Subtle vertical hairline divider glow at `--seam`.
  - Opacity/cross-weight of Craft vs. Systems meta-captions and ambient radial light position.
- **Touch / Mobile Fallback:** Horizontal drag scrubber + tap toggle buttons (`CRAFT` / `SPLIT` / `SYSTEMS`) animating `rawPct` to `15` / `50` / `85`.

### C. Featured Case Study Cover & Ambient Hue Bleed
- Hovering a project row:
  - Cover straightens (`--tilt` → `0deg`) and scales inner `<img>` to `1.035` (`450ms expoOut`).
  - Page-level `--ambient-rgb` interpolates smoothly (`700ms ease-out`) to `project.accent_hex`.
  - Cursor pill (desktop only) morphs into `VIEW`.
- Clicking into `/work/[slug]` keeps instant visual continuity using matching accent bleed and top header fade-in.

### D. Rotary Skill Spectrum Dial
- Pointer drag angle converted via `Math.atan2(dy, dx)` into discrete stepped detent angles.
- Active SVG arc stroke (`stroke-dashoffset`) sweeps smoothly with `spring.dial`.
- Center giant numeral switches via vertical masked slot-fade (`160ms`, `y: 10 → 0`).
- Keyboard (`ArrowLeft` / `ArrowRight`) steps cleanly between skill pillars with zero drag required.

### E. Bottom Arc Chapter Dock & Command Palette
- Arc notch SVG path reflects scroll progress (`scaleX` / `stroke-dashoffset` driven by `ScrollTrigger`).
- Opening `MENU` or `⌘K`: backdrop fades `0 → 1` (`180ms`), dialog enters `scale(0.96) translateY(8px) → scale(1) translateY(0)` (`220ms uiOut`). Closing reverses swiftly (`150ms`) and immediately restores focus to trigger.

### F. Rotating Circular Stamp CTA
- CSS `@keyframes stamp-spin` rotates SVG `<textPath>` `0deg → 360deg` in `22s linear infinite`.
- On hover: pauses smoothly (`animation-play-state: paused`) while inner arrow nudges diagonally `translate(2px, -2px)`.

---

## 5. Performance & Reduced-Motion Guardrails

- **Compositor only:** Never animate `backdrop-filter`, `box-shadow`, `top/left`, or `width/height` inside scroll callbacks.
- **`will-change` discipline:** Apply only transiently on actively dragged elements (hero seam divider, dial indicator) — never globally.
- **Pause offscreen loops:** Pause `.eq-bar` equalizer animations via `IntersectionObserver` when scrolled out of viewport.
- **`prefers-reduced-motion: reduce`:**
  - Disables Lenis smooth scroll, parallax drifts, tilted scroll rotation, and continuous `.stamp-spin` / `.eq-bar` loops.
  - Preserves subtle `150ms` opacity crossfades and keeps every interactive control (seam toggle, dial step, modal) 100% functional.
- **Frame budget:** Verify **0 long tasks > 50ms** and **steady 60fps** on `chrome-devtools-mcp` performance traces before launch.
