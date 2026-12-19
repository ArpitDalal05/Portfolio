# ASSETS.md — Media, Texture, Icon, Font & Resume Status

> Exact paths and status for every asset in `D:\Arpit_Portfolio`.

---

## 1. Ready Now (All Committed in Repo!)

| Asset | Path | Spec / Size | Status |
| :--- | :--- | :--- | :--- |
| **Local Variable Fonts** | `public/fonts/` (`fonts.css` + 7 `.woff2` files) | `Syne`, `Plus Jakarta Sans` (+italic), `Inter` (+italic), `JetBrains Mono` (+italic) — `~327 KB` total, zero external CDN | **READY** |
| **Analog Film-Grain Tile** | [`public/textures/grain-128.png`](./public/textures/grain-128.png) | `128×128` 8-bit grayscale tile (`13.9 KB`, `mix-blend-overlay` at `3.5%`) | **READY** |
| **`AD` Brand Monogram** | [`public/brand/monogram-ad.svg`](./public/brand/monogram-ad.svg) | Geometric SVG with vermilion accent dot | **READY** |
| **Dark Matte Favicon** | [`public/brand/favicon.svg`](./public/brand/favicon.svg) | `64×64` rounded-square SVG w/ specular border | **READY** |
| **Resume PDF** | [`public/resume/Arpit-Dalal-Resume.pdf`](./public/resume/Arpit-Dalal-Resume.pdf) | `100 KB` downloadable PDF *(swap to phone-redacted copy later if preferred)* | **READY** |
| **Dual Hero — Craft (`#FF5A26`)** | [`public/hero/craft-hero.jpg`](./public/hero/craft-hero.jpg) | `3:4` obsidian bust, warm vermilion left rim light (`463 KB` — optimize to WebP `<200KB` in Phase 1) | **READY (AI Placeholder)** |
| **Dual Hero — Systems (`#1E90FF`)** | [`public/hero/systems-hero.jpg`](./public/hero/systems-hero.jpg) | `3:4` pixel-aligned obsidian bust, electric cobalt right rim light (`518 KB` — optimize to WebP `<200KB` in Phase 1) | **READY (AI Placeholder)** |
| **UTMASH Cover** | [`public/projects/utmash-cover.jpg`](./public/projects/utmash-cover.jpg) | `16:9` isometric phones + cobalt BLE mesh nodes (`503 KB`) | **READY** |
| **Vecna-AI Cover** | [`public/projects/vecna-ai-cover.jpg`](./public/projects/vecna-ai-cover.jpg) | `16:9` 9 obsidian glass nodes DAG + vermilion conduits (`524 KB`) | **READY** |
| **Solar Quotation Cover** | [`public/projects/solar-quotation-cover.jpg`](./public/projects/solar-quotation-cover.jpg) | `16:9` matte solar cells + amber bevel light (`639 KB`) | **READY** |
| **Anomaly Detection Cover** | [`public/projects/behavioral-anomaly-cover.jpg`](./public/projects/behavioral-anomaly-cover.jpg) | `16:9` slate waveforms + violet radar anomaly spike (`453 KB`) | **READY** |

---

## 2. Optional Future Swaps

- **Real Dual Portraits:** Replace `craft-hero.jpg` / `systems-hero.jpg` anytime with 2 aligned studio portraits (or upload straight via `/admin`).
- **CryptoTag POS / Rex Cover:** Auto-capture crisp screenshots directly from `https://rex-rex7.vercel.app` during Phase 2/3 using Chrome DevTools / Playwright.
- **Phone-Redacted Resume PDF:** If you want your phone number hidden inside the downloadable PDF as well as on the webpage, swap `public/resume/Arpit-Dalal-Resume.pdf` with a redacted export.
- **WebP Compression Pass (Phase 1):** Convert the 6 `.jpg` assets to optimized WebP (`quality 82–85`) so every image sits cleanly under `200 KB` for `<1.8s` LCP.
- **Dynamic OG Cards:** Auto-generated at `/api/og/[slug]` in Phase 5.
