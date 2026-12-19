# DESIGN.md — Visual Design System & Token Specification

> **Aesthetic:** *Midnight Telemetry / Editorial Zine* — Deep matte analog charcoal, frosted optical glass with specular hairline edges, monumental poster typography, and tactile graphite telemetry cards.
> **Anti-Slop Rule:** 70% dark neutrals · 20% crisp slate/white typography · **≤ 10% saturated accent per viewport zone**.

---

## 1. Color Palette & Semantic Tokens

### Layer 1: Neutrals, Elevation & Surfaces

| Token | CSS Variable | Hex / RGBA | Contrast vs `#F4F5F7` | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas Deep** | `--bg-canvas` | `#0B0D10` | `17.4:1` | Primary global background (soft matte void, never flat `#000`) |
| **Canvas Alt** | `--bg-canvas-alt` | `#101318` | `16.4:1` | Alternating editorial band background |
| **Surface 1** | `--surface-1` | `#151920` | `15.4:1` | Base telemetry bento card / case-study slab |
| **Surface 2** | `--surface-2` | `#1C212A` | `14.1:1` | Nested micro-cards, inputs, inactive tactile controls |
| **Surface 3** | `--surface-3` | `#242B36` | `12.5:1` | Hover / active tactile chips & pill buttons |
| **Glass Base** | `--glass-bg` | `rgba(20, 24, 31, 0.58)` | — | Signal Deck, Arc Dock, floating hero chips |
| **Glass Strong** | `--glass-bg-strong` | `rgba(14, 17, 22, 0.82)` | — | Command Palette (`⌘K`) & Menu overlay |
| **Border Hairline** | `--border-subtle` | `rgba(255, 255, 255, 0.08)` | — | Structural card/section dividers |
| **Border Specular** | `--border-specular` | `rgba(255, 255, 255, 0.16)` | — | Top/left light edge on glass panels |
| **Border Focus** | `--border-focus` | `rgba(255, 255, 255, 0.42)` | — | Keyboard focus rings |

### Layer 2: Typography Colors (WCAG Verified on `#0B0D10`)

| Token | CSS Variable | Value | Contrast | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `--text-primary` | `#F4F5F7` | `~17.4:1` (AAA) | Headings, active labels, hero wordmark |
| **Secondary** | `--text-secondary` | `#A7B0BE` | `~8.4:1` (AAA) | Body copy, case-study paragraphs, nav links |
| **Muted** | `--text-muted` | `#747F91` | `~4.8:1` (AA) | Metadata, uppercase HUD labels, timestamps, indices |
| **Ghost Stroke** | `--text-ghost` | `rgba(255, 255, 255, 0.09)` | Decorative | Giant outlined background hero letters (`aria-hidden`) |
| **Inverse** | `--text-inverse` | `#0B0D10` | `~17.4:1` on `#FFF` | Text/icons inside solid white buttons |

### Layer 3: Tri-Accent System (Functional Roles)

| Token | CSS Variable | Value | Soft Glow (`RGB`) | Functional Meaning |
| :--- | :--- | :--- | :--- | :--- |
| **Craft / Editorial Vermilion** | `--accent-craft` | `#FF5A26` | `255, 90, 38` | Design side of hero, rotating CTA stamp, active arc dock notch |
| **Systems / Telemetry Cobalt** | `--accent-systems` | `#1E90FF` | `30, 144, 255` | Engineering side of hero, rotary dial gauge, GitHub telemetry highlights |
| **Live / Status Emerald** | `--accent-live` | `#34D399` | `52, 211, 153` | Available indicator, live equalizer pulse, shipped badges, form success |
| **Focal Solid White** | `--action-primary` | `#FFFFFF` | — | High-contrast circular play/open button & primary CTA |
| **Danger / Error** | `--accent-danger` | `#F87171` | `248, 113, 113` | Inline validation errors & destructive admin actions |
| **Dynamic Ambient Bleed** | `--ambient-rgb` | Per-project (default `255, 90, 38`) | — | Soft radial background glow (`0.14–0.22` alpha) tied to active project |

> **Accent Budget Rule:** Never display Vermilion, Cobalt, and Emerald at full glow in the same `200px` cluster. One accent leads per section.

---

## 2. Typography System

Served locally via **`next/font/local`** (or `/public/fonts/fonts.css`) from self-hosted variable `.woff2` files in `D:\Arpit_Portfolio\public\fonts\` — **zero external CDN latency, zero CLS flicker** (`font-display: swap`).

| Role | Font Family | Weights | Fluid Size (`clamp()`) | Line Height | Tracking | CSS Class / Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Monumental Poster** | `Syne` *(or local `Clash Display`)* | `700, 800` | `clamp(3.25rem, 11vw, 10.5rem)` | `0.90` | `-0.04em` | `.type-monument` · uppercase, optional `-2deg` tilt |
| **Ghost Background** | Same Display Font | `700` | `clamp(6rem, 22vw, 20rem)` | `0.85` | `-0.03em` | `.type-ghost-outline` · `transparent` fill + `1px` stroke |
| **Telemetry Numerals** | `Plus Jakarta Sans` | `200, 300` | `clamp(2.75rem, 6vw, 5.25rem)` | `1.0` | `-0.03em` | `.type-telemetry-num` · `tabular-nums` |
| **Display Heading (`h2`)** | `Plus Jakarta Sans` | `600, 700` | `clamp(1.85rem, 3.8vw, 3.25rem)` | `1.08` | `-0.025em` | `text-wrap: balance` |
| **Card Title (`h3`)** | `Plus Jakarta Sans` | `600` | `clamp(1.25rem, 2vw, 1.625rem)` | `1.2` | `-0.015em` | Crisp max 2 lines on archive cards |
| **Body Prose** | `Inter` | `400, 500` | `clamp(0.95rem, 1.05vw, 1.0625rem)` | `1.65` | `-0.005em` | Max measure `65ch` on case studies |
| **HUD / Meta / Code** | `JetBrains Mono` | `400, 500` | `0.72rem–0.8125rem` (`11.5–13px`) | `1.3` | `+0.10em` | `.type-hud-label` · uppercase, `tabular-nums` |

---

## 3. Layout Grid, Spacing & Responsive Breakpoints

| Spec | Mobile (`<640px`) | Tablet (`640–1023px`) | Desktop (`1024–1439px`) | Wide (`≥1440px`) |
| :--- | :--- | :--- | :--- | :--- |
| **Grid Columns** | `4 cols` | `8 cols` | `12 cols` | `12 cols` |
| **Horizontal Gutter** | `20px` (`px-5`) | `32px` (`px-8`) | `48px` (`px-12`) | `48px` (`px-12`) |
| **Column Gap** | `16px` (`gap-4`) | `20px` (`gap-5`) | `24–32px` (`gap-6 lg:gap-8`) | `32px` |
| **Section Vertical Pad** | `72px` (`py-18`) | `104px` | `136px` | `152px` |
| **Standard Container** | `100%` | `100%` | `max-w-[1280px]` | `max-w-[1280px]` |
| **Hero Stage Max** | `100%` | `100%` | `max-w-[1440px]` | `max-w-[1440px]` |
| **Case Study Prose Max** | `100%` | `680px` | `max-w-[720px]` | `max-w-[720px]` |
| **Bottom Arc Clearance** | `pb-28` | `pb-28` | `pb-32` | `pb-32` |

> **Safe Clearance:** Always reserve bottom padding (`pb-28`/`pb-32`) above the footer and sticky bottom sheets so the fixed **Arc Dock** never obscures links or form CTAs.

---

## 4. Radii, Blur, Elevation, Shadows & Texture

### Border Radii
- Micro badge / keycap (`⌘K`): `8px` (`rounded-lg`)
- Input / standard button: `12px` (`rounded-xl`)
- Bento telemetry card / nested panel: `20px` (`rounded-[20px]`)
- Signal Deck / Hero portrait frame / featured cover: `24px`–`28px`
- Pill CTA / circular play button / rotary dial / status dot: `9999px` (`rounded-full`)

### Backdrop Blur Tiers (Max 3 Concurrent Visible)
- **Tier 1 (Chips):** `blur(10px) saturate(130%)`
- **Tier 2 (Signal Deck & Arc Dock):** `blur(24px) saturate(150%)`
- **Tier 3 (Command Palette & Menu Overlay):** `blur(36px) saturate(160%)`

### Shadow & Specular Recipes
```css
/* Tactile graphite depth (Telemetry Bento) */
--shadow-telemetry: 0 18px 40px -12px rgba(0, 0, 0, 0.65),
                    inset 0 1px 0 rgba(255, 255, 255, 0.08);

/* Frosted optical deck (Signal Deck & Arc Dock) */
--shadow-glass: 0 24px 64px -16px rgba(0, 0, 0, 0.72),
                inset 0 1px 0 rgba(255, 255, 255, 0.16),
                inset 0 -1px 0 rgba(255, 255, 255, 0.03);

/* Soft colored glow (Dynamic ambient + active dial arc) */
--shadow-ambient: 0 0 32px -6px rgba(var(--ambient-rgb), 0.45);
--shadow-cobalt-dial: 0 0 26px -2px rgba(30, 144, 255, 0.55);
```

### Pre-Baked Analog Film Grain Overlay
- **Asset:** `/public/textures/grain-128.png` (8-bit monochrome seamless tile, `13.9 KB`, already generated!).
- **CSS:** Fixed full-viewport `pointer-events-none`, `opacity: 0.035`, `mix-blend-mode: overlay`, `z-index: 60`.
- **Bonus:** Eliminates 8-bit color banding across large dark radial ambient glows!

---

## 5. Z-Index Ladder

| Layer | Z-Index | Element |
| :--- | :--- | :--- |
| Background | `z-0` | Fixed `.ambient-bleed` radial glow layer |
| Ghost Layer | `z-[1]` | Outlined monumental hero background typography |
| Content | `z-10` | Main sections, prose, grids, footer |
| Stage Overlays | `z-20` | Overlapping tilted hero wordmark, floating glass chips, rotating stamp |
| Persistent Chrome | `z-30` | Whisper top bar, fixed bottom Arc Dock |
| Floating Feedback | `z-40` | Toast notifications (Sonner), copy confirmations |
| Modals / Overlays | `z-50` | Fullscreen Menu Index Overlay, `⌘K` Command Palette, Image Lightbox |
| Texture | `z-[60]` | Analog micro-grain tile (`pointer-events-none`) |
| Pointer | `z-[70]` | Custom desktop cursor pill (`pointer: fine` only) |

---

## 6. CSS Architecture & Reusable Class Map

```text
src/styles/
├── globals.css      # @import "tailwindcss"; @theme tokens; @layer base; scrollbar; focus rules
├── surfaces.css     # .surface-glass, .surface-glass-strong, .surface-telemetry, .specular-ring
├── typography.css   # .type-monument, .type-ghost-outline, .type-telemetry-num, .type-hud-label
└── effects.css      # .ambient-bleed, .tilt-frame, .stamp-spin, .eq-bar, .grain-overlay
```

### Component Variant System (`CVA`)

| Component | Variants | Sizes | Active / Focus Polish |
| :--- | :--- | :--- | :--- |
| **`Button`** | `solid-white` · `glass` · `craft-accent` · `systems-accent` · `ghost` · `icon-circle` | `sm` · `md` · `lg` · `icon` | `active:scale-[0.97]`, `focus-visible:ring-2 ring-white/40 ring-offset-2 ring-offset-[#0B0D10]` |
| **`Badge / Chip`** | `hud` · `craft` · `systems` · `live` · `metric` | `sm` · `md` | Hairline border, crisp `tabular-nums`, optional `6px` pulsing dot |
| **`Surface`** | `telemetry` · `glass` · `glass-strong` · `flat` | `p-4` · `p-6` · `p-8` | Consistent `20px–24px` radii & specular top edge |

---

## 7. Tailwind v4 `@theme` Starter Mapping (Reference for Phase 1)

```css
@theme {
  --color-canvas: #0b0d10;
  --color-canvas-alt: #101318;
  --color-surface-1: #151920;
  --color-surface-2: #1c212a;
  --color-surface-3: #242b36;
  --color-ink-primary: #f4f5f7;
  --color-ink-secondary: #a7b0be;
  --color-ink-muted: #747f91;
  --color-craft: #ff5a26;
  --color-systems: #1e90ff;
  --color-live: #34d399;
  --font-display: var(--font-syne), system-ui, sans-serif;
  --font-heading: var(--font-jakarta), system-ui, sans-serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;
}
```
