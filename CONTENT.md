# CONTENT.md — Arpit Dalal's Portfolio Content (Populated from Resume + Composio)

> **Status:** Pre-filled with verified data from your uploaded resume and active Composio connections (**GitHub `ArpitDalal05`**, **LinkedIn `arpit-dalal`**, **YouTube `@beyondtherepx`**).
> Only items marked **`[CONFIRM]`** still need your quick input before Phase 1.

---

## 1. Identity & Hero Setup

- **Display Name:** `Arpit Dalal`
- **Monogram / Initials (SVG mark):** `AD` *(generated → [`public/brand/monogram-ad.svg`](./public/brand/monogram-ad.svg))*
- **Location & Timezone:** `Pune, Maharashtra, India · Asia/Kolkata (IST)`
- **Education:** `B.Tech — Computer Science & Engineering, Vishwakarma Institute of Technology, Pune (2027) · CGPA: 8.35 / 10`
- **Contact Email:** `arpit.dalal23@vit.edu`
- **Phone:** *Hidden publicly (do not display on any page or API).*
- **Domain:** `*.vercel.app` initially (no custom domain yet — update `NEXT_PUBLIC_SITE_URL` when purchased).
- **Availability Status:** `open` — `OPEN FOR INTERNSHIPS & PROJECTS · 2027`

### Dual-Persona Hero Split Labels
- **Left Identity (Vermilion `#FF5A26`):** `SYSTEMS & AI` *(or `DESIGN & AI` — **`[CONFIRM]`**)*
- **Right Identity (Cobalt `#1E90FF`):** `FULL-STACK CODE` *(or `ENGINEERING` — **`[CONFIRM]`**)*
- **Hero Overlapping Headline:** `ARPIT DALAL`
- **One-Line Positioning Statement:** *"CS undergraduate who pairs end-to-end software engineering with autonomous AI agents, offline-first systems, and data pipelines."*
- **Floating Left Micro-Chips (2):** `Multi-Agent AI` · `IEEE & AIP Published`
- **Floating Right Micro-Chips (2):** `Next.js + Supabase` · `Kotlin BLE Mesh`

---

## 2. Palette, Fonts & Deck Preferences

- **Accent Trio:** Vermilion `#FF5A26` + Cobalt `#1E90FF` + Emerald `#34D399`
- **Fonts:** **Local variable `.woff2` files installed in `public/fonts/`** (`Syne`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` — zero external font CDN calls!)
- **Signal Deck Audio Loop:** Purely visual/interactive project switcher (no autoplay audio).

---

## 3. Verified Social & Developer Links

- **GitHub Profile:** `https://github.com/ArpitDalal05` (`13` public repos, active since May 2025)
- **Portfolio Repository:** `https://github.com/ArpitDalal05/Portfolio.git`
- **LinkedIn:** `https://www.linkedin.com/in/arpit-dalal`
- **Live Product Demo (Rex):** `https://rex-rex7.vercel.app`
- **Downloadable Resume PDF:** `/resume/Arpit-Dalal-Resume.pdf` *(enabled as 1-click download button on Hero/About/Footer; Note: the attached resume PDF still contains your phone number inside it — swap to a redacted PDF later if you want it hidden there too)*
- **YouTube:** *Excluded by request.*
- **X / Twitter / Cal.com:** *Omitted for now.*

---

## 4. Featured Case Studies (All 5 Real Projects Verified!)

### Project 01 — UTMASH (Offline-First Bluetooth Mesh)
- **Slug:** `utmash`
- **Category:** `systems`
- **Role & Year:** `Lead Android & Protocol Engineer · 2026`
- **Short Hook:** `Infrastructure-free multi-hop Bluetooth LE mesh communication platform for Android smartphones.`
- **Accent Hex:** `#1E90FF` (Telemetry Cobalt)
- **Tech Stack:** `Kotlin`, `Android (BLE/GATT)`, `Room`, `SQLCipher`, `Python (bleak / WinRT)`
- **Outcome Metric:** `Multi-hop BLE + Under IEEE Review (Dec 2026)`
- **GitHub Repo:** `ArpitDalal05/UTMASH` (`https://github.com/ArpitDalal05/UTMASH`)
- **Live URL:** `null` *(Android hardware project — showcase architecture diagram + debug log!)*
- **Story Bullets:**
  - *Problem:* Standard messaging fails completely during outages, disasters, or remote zones with zero cellular/Wi-Fi infrastructure.
  - *Design & Architecture:* Decoupled routing engine inside an Android Foreground Service using separate TX, RX, and forwarding queues to keep packet handling deterministic and battery-safe.
  - *Build:* Neighbor discovery, route discovery, TTL management, duplicate detection, store-and-forward buffering, encrypted local persistence via Room + SQLCipher, plus a Python (`bleak` / `WinRT`) dual-mode GATT test harness.
  - *Outcome:* Working prototype powering a companion research paper (*Adaptive Multi-Hop Bluetooth Communication for Infrastructure-Free Smartphone Networks*, under review Dec 2026).

### Project 02 — Vecna-AI (Autonomous Multi-Agent Platform)
- **Slug:** `vecna-ai`
- **Category:** `systems`
- **Role & Year:** `Architect & Solo Developer · 2026`
- **Short Hook:** `Autonomous AI software company where 9 scoped agent roles collaborate, debate, critique, and ship under formal engineering standards.`
- **Accent Hex:** `#FF5A26` (Editorial Vermilion)
- **Tech Stack:** `TypeScript`, `Multi-Agent Orchestration`, `DAG Execution`, `Static Analysis`, `LLMs`
- **Outcome Metric:** `9 Agent Roles · 11 VES Standards · ≥75% Consensus Gate`
- **GitHub Repo:** `ArpitDalal05/Vecna-AI` (`https://github.com/ArpitDalal05/Vecna-AI`)
- **Live URL:** `null` *(showcase agent DAG graph + VES standards writeup)*
- **Story Bullets:**
  - *Problem:* Unconstrained coding agents overwrite each other's files, skip verification, and ship hallucinated architectures.
  - *Design:* Authored 11 formal **Vecna Engineering Standards (VES-000 to VES-010)** enforcing traceability, independent review, evidence-based debate, and least-privilege security.
  - *Build:* TypeScript orchestration engine featuring DAG parallel batching (max 4 concurrent tasks) with file locking, static Critic checks, and automatic rework task injection gated on `≥75%` consensus.
  - *Outcome:* Repeatable, auditable multi-agent workflow capable of debating trade-offs and self-correcting before accepting deliverables.

### Project 03 — Automatic Solar Power System Quotation Platform
- **Slug:** `solar-quotation-platform`
- **Category:** `fullstack`
- **Role & Year:** `Full-Stack Engineer & Co-Author · 2026`
- **Short Hook:** `End-to-end platform automating solar sizing, component selection, pricing, and PDF quotation generation.`
- **Accent Hex:** `#F59E0B` (Solar Amber)
- **Tech Stack:** `TypeScript`, `Python`, `Docker`, `Automated PDF Engine`
- **Outcome Metric:** `2–3 hrs → ~8 min (~94% faster) · IEEE PES ISGT Asia 2026`
- **GitHub Repo:** `ArpitDalal05/solar-quotation-platform` (`https://github.com/ArpitDalal05/solar-quotation-platform`)
- **Live URL:** `null`
- **Story Bullets:**
  - *Problem:* Manual solar engineering quotes take 2–3 hours of repetitive spreadsheet sizing, vendor pricing lookups, and formatting.
  - *Build:* Containerized full-stack pipeline (`TypeScript` + `Python` + `Docker`) automating sizing math, optimal component pairing, pricing breakdown, and instant branded PDF output.
  - *Outcome:* Reduced turnaround from **2–3 hours to ~8 minutes** across 20 test scenarios. Paper accepted at **IEEE PES ISGT Asia 2026**, ICITCBT'26, ICRICSET 2026, ICSECTS-26 (Abstract), and accepted w/ revisions at IEEE ICEI 2026.

### Project 04 — CryptoTag POS / Rex (Retail Management Platform)
- **Slug:** `cryptotag-rex`
- **Category:** `fullstack`
- **Role & Year:** `Full-Stack Developer · 2026`
- **Short Hook:** `Next.js + Supabase retail POS with AES-256 encrypted QR stickers, live camera scanning, and silent thermal printing.`
- **Accent Hex:** `#34D399` (Live Emerald)
- **Tech Stack:** `Next.js`, `TypeScript`, `Supabase`, `AES-256`, `Web Camera API`, `Thermal Printing`
- **Outcome Metric:** `AES-256 Encrypted QR · Live Production Demo`
- **GitHub Repo:** `ArpitDalal05/rex` (`https://github.com/ArpitDalal05/rex`)
- **Live URL:** `https://rex-rex7.vercel.app`
- **Story Bullets:**
  - *Problem:* Standard barcode/QR retail tags expose wholesale cost and sensitive pricing data to anyone with a phone scanner.
  - *Build:* Full-stack Next.js + TypeScript + Supabase app generating AES-256 encrypted QR stickers, real-time camera scanning, and silent mobile thermal printer integration.
  - *Outcome:* Deployed live on Vercel (`rex-rex7.vercel.app`) — proving clean product UX paired with practical cryptography and hardware integration.

### Project 05 — AI-Powered Behavioral Anomaly Detection for Cybersecurity
- **Slug:** `behavioral-anomaly-detection`
- **Category:** `experiment` *(or `systems` — great for `/work` & `/lab`)*
- **Role & Year:** `ML & Security Engineer · 2026`
- **Short Hook:** `GRU autoencoder pipeline with per-entity baselines, attack classification, plain-language alerts, and a Streamlit SOC dashboard.`
- **Accent Hex:** `#A78BFA` (Violet Alert)
- **Tech Stack:** `Python`, `PyTorch / GRU Autoencoders`, `Streamlit`, `Synthetic Logs`, `Anomaly Detection`
- **Outcome Metric:** `Per-Entity Baseline + Plain-Language SOC Alerts`
- **GitHub Repo:** `ArpitDalal05/AI-Powered-Behavioral-Anomaly-Detection-for-Cybersecurity` *(forked team repo)*
- **Live URL:** `null`
- **Story Bullets:**
  - *Problem:* Raw security logs overwhelm analysts with noisy threshold alerts and cryptic error codes.
  - *Build:* Pipeline generating synthetic access logs, modeling per-entity behavioral baselines via a GRU autoencoder, classifying attack types, translating anomalies into plain-language explanations, and surfacing everything in a Streamlit SOC dashboard.

### Additional Repos for `/lab` Archive
- `Friday` (JavaScript) · `https://github.com/ArpitDalal05/Friday`
- `2048-Game` (Python) · `https://github.com/ArpitDalal05/2048-Game`
- `LogisticsShippingRates` (Python) · `https://github.com/ArpitDalal05/LogisticsShippingRates`

---

## 5. "Now Building" Signal Deck Items (Pre-Filled)

| Slot | Title | Subtitle / Branch | Progress | Link |
| :--- | :--- | :--- | :--- | :--- |
| `building` | `UTMASH` | `Kotlin BLE Mesh · main (pushed Dec 2026)` | `82` | `https://github.com/ArpitDalal05/UTMASH` |
| `learning` | `Arpit Portfolio` | `Next.js 15 + Supabase + Motion` | `15` | `https://github.com/ArpitDalal05` |
| `listening` | `IEEE Paper Prep` | `Adaptive Multi-Hop BLE (Under Review)` | `90` | `https://github.com/ArpitDalal05/UTMASH` |

---

## 6. Skill Pillars (For the Glowing Cobalt Rotary Dial — 5 Pillars)

| # | Label | Level | Tools | Short Note |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `Full-Stack` | `92` | `TypeScript, Next.js, React, Node.js, Django, Flask` | End-to-end web products shipped from schema to Vercel deploy. |
| 2 | `AI & Agents` | `90` | `Multi-Agent Systems, LLMs, spaCy, PyTorch, GRU` | Orchestrated agent workflows, NLP pipelines, and anomaly detection. |
| 3 | `Data & Cloud` | `86` | `Supabase, Postgres, SQL, Power BI, Docker, K8s` | Structured databases, RLS security, analytics, and containerized pipelines. |
| 4 | `Mobile & Mesh` | `84` | `Kotlin, Android BLE/GATT, Room, SQLCipher` | Infrastructure-free offline-first communication and encrypted storage. |
| 5 | `Leadership` | `85` | `Agile, Gantt, Event Ops, Technical Docs, Research` | VIT Pune EDEC & Google Cloud AI Lab ops + 4 research publications. |

---

## 7. About Dual Manifesto, Experience, Certifications & Publications

### Dual Manifesto
- **Part Builder / Systems Engineer:** *"I enjoy turning ambiguous, messy problems into deterministic systems — whether that's a 9-agent DAG scheduler with file locking, an offline-first BLE mesh routing packets without cell towers, or a containerized solar sizing pipeline cutting hours into minutes."*
- **Part Product & Data Thinker:** *"Good engineering means nothing if it feels clunky or unshippable. From AES-256 QR flows for real retail staff to Power BI analytics and clean UI polish, I care deeply about usability, clarity, and measurable outcomes."*
- **Human Touch (`[CONFIRM / TWEAK]`):** *"CS undergrad at VIT Pune (2027), published researcher, and builder who ships fast and sweats the small details."*

### Experience & Leadership
1. **Front Desk & Database Assistant** — *Entrepreneurship Development Execution Committee, VIT Pune* (Pune, Maharashtra)
2. **Technology & Operations Volunteer** — *Google Cloud AI Lab* (Pune, Maharashtra)

### Certifications (5)
1. **Master Microsoft Power BI** — LinkedIn Learning *(Nov 2026)*
2. **Explore a Career in Data Analysis** — LinkedIn Learning Path *(Nov 2026)*
3. **Advance Your Skills in Natural Language Processing** — LinkedIn Learning Path *(Nov 2026)*
4. **IBM Full Stack Software Developer** — IBM & Coursera *(Nov 2025)*
5. **Foundations of Cybersecurity & Manage Security Risks** — Google / Coursera *(Feb–Apr 2024)*

### Publications (4 — Great for `/about` & Trust Strip!)
1. **Gas Leak Detection and Notification System Using ESP32 and Blynk** — *AIP Conf. Proc., Vol. 3325, Issue 1 (Oct 2025)* · [DOI: 10.1063/5.0292076](https://doi.org/10.1063/5.0292076)
2. **Design and Development of an Automatic Solar Power System Quotation Platform** — *Accepted, IEEE PES ISGT Asia 2026, ICITCBT'26, ICRICSET 2026, ICSECTS-26; Accepted w/ Revisions, IEEE ICEI 2026*
3. **Crime Pattern Prediction System Using Spatio-Temporal Data Mining** — *Accepted, ICSTEM 2026 & ISER; Under Review, ICDAI 2026*
4. **Adaptive Multi-Hop Bluetooth Communication for Infrastructure-Free Smartphone Networks** — *Under Review, IEEE / International Conferences (Dec 2026)*

### Testimonials
- **`[CONFIRM: Optional — leave empty to hide section until you have 2–3 quotes from mentors/teammates]`**
