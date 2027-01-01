<div align="center">

<img src="public/brand/logo.png" alt="Quantum Cyber Academy Logo" width="110" />

# Quantum Cyber Academy

**Think Deeper. Learn Smarter. Build the Future.**

An international, multi-disciplinary digital academy connecting **Artificial Intelligence**, **Software Engineering**, **Science**, **Mathematics**, and **Rational Inquiry** — featuring an official **dual-theme system (`Azure` + `Amber`)** engineered on **Stitch Canvas V2** with **3-tier symmetrical page shells**, an **interactive Three.js 3D quantum hero**, bespoke futuristic visual artwork across courses/divisions/methods, **Framer Motion** choreography, a **YouTube Studio–style Admin Drawer with full CRUD**, adaptive Bayesian practice, and enterprise safeguarding/AI governance.

*Independent academy, operated by **SHIVAM ITCS**.*

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)
![Three.js](https://img.shields.io/badge/Three.js-3D%20WebGL-00F5D4?style=flat-square&logo=three.js)
![Themes](https://img.shields.io/badge/Themes-Azure%20%7C%20Amber-FBBF24?style=flat-square)
![Prisma](https://img.shields.io/badge/Prisma-100%20Models-2D3748?style=flat-square&logo=prisma)
![Tests](https://img.shields.io/badge/Tests-22%2F22%20Passing-42D6AA?style=flat-square)
![Emotion Ban](https://img.shields.io/badge/Biometric%20Emotion%20AI-Prohibited%20(Art%205)-FF6B8A?style=flat-square)

</div>

---

## Visual Tour — Dual Themes (`Azure` + `Amber`), 3-Tier Symmetry & Admin Studio

### Interactive Three.js 3D Hero — Side-by-Side Dual Themes
| **Azure Theme** (Default — Cyan / Cobalt / Violet) | **Amber Theme** (Obsidian / Amber Gold / Copper) |
|---|---|
| ![Quantum Cyber Academy Azure Homepage](docs/screenshots/01-homepage.png) | ![Quantum Cyber Academy Amber Homepage](docs/screenshots/09-homepage-amber.png) |

### Bespoke Futuristic Imagery Across Divisions, Courses & Live Tuition
| Three Learning Divisions (`/subjects`) | Course Catalogue — Amber (`/courses`) |
|---|---|
| ![Three Learning Divisions](docs/screenshots/10-subjects-divisions.png) | ![Course Catalogue Amber](docs/screenshots/02-courses.png) |

| Live 1:1 Global Mentoring (`/live-tuition`) | Quantum Qubit Simulator (`/quantum-lab`) |
|---|---|
| ![Live Tuition Classroom](docs/screenshots/11-live-tuition.png) | ![Quantum Qubit Simulator](docs/screenshots/05-quantum-lab.png) |

### QCA Studio — YouTube-Style Collapsible Admin Drawer & Full CRUD
| Academy Metrics Dashboard (`/admin`) | Courses Manager CRUD & Readiness (`/admin?tab=courses`) |
|---|---|
| ![Admin Studio Dashboard](docs/screenshots/12-admin-studio-drawer.png) | ![Admin Courses CRUD](docs/screenshots/13-admin-courses-crud.png) |

### Learner Experience & Enterprise Governance
| Today Cockpit (`/today`) | Adaptive Practice DAG/BKT (`/practice`) |
|---|---|
| ![Today Cockpit](docs/screenshots/03-today-cockpit.png) | ![Adaptive Practice](docs/screenshots/04-adaptive-practice.png) |

| W3C Verifiable Credential (`/credentials/verify/QCA-VC-DEMO-2026`) | v3.0 AI Act & Emotion-Ban Console (`/admin/v3`) |
|---|---|
| ![Verifiable Credential Verifier](docs/screenshots/06-credential-verify.png) | ![Admin v3 Governance Console](docs/screenshots/07-admin-v3.png) |

---

## Platform Scale & Verified Metrics

| Metric | v1.0 (`90363cc`) | v2.0 (`6c5ef4a`) | v3.0 (`f3d47e5`) | v4.0 (`ed0b947`) | v5.0 (Current) |
|---|---:|---:|---:|---:|---:|
| Next.js Pages (`src/app/**/page.tsx`) | 35 | 45 | 52 | 52 | **52** |
| API Route Handlers (`src/app/api/**/route.ts`) | 38 | 54 | 70 | 75 | **75** |
| Prisma Data Models (`prisma/schema.prisma`) | 47 | 75 | 100 | 100 | **100** |
| Themes | 1 (`Azure`) | 1 (`Azure`) | 1 (`Azure`) | 2 (`Azure` + `Prism RGB`) | **2 (`Azure` + `Amber`)** |
| Symmetrical Page Shells (`PageShells.tsx`) | — | — | — | — | **3 Tiers + Admin** |
| Bespoke Visual Assets (`public/images/`) | — | — | — | 6 HD 16:9 | **6 HD 16:9 Renders** |
| Automated Unit Tests (`npm test`) | 8/8 | 13/13 | 22/22 | 22/22 | **22/22** |
| TypeScript / ESLint | Pass | Pass | Pass | Pass | **0 errors · 0 warnings** |

> **Honest Production Notice:** Local build and test passing does **not** certify commercial production readiness across international education markets. See [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) for explicit `[LIVE LOCAL]`, `[ADAPTER READY]`, `[LEGAL GATE]`, and `[DEFERRED §3.4]` status tags.

---

## Highlights Added in v5.0 (Azure & Amber, Stitch Canvas V2 & 3-Tier Symmetry)

- **Official Dual-Theme Design System (`Azure` + `Amber`):** Replaced `Prism RGB` with the warm obsidian/amber/copper/champagne **`Amber`** palette (`data-theme="amber"`) synced to **Stitch Canvas V2** (`projects/256608698036010110`) and `.stitch/DESIGN.md`, with automatic backward-compatible migration of legacy `"prism"` preferences → `"amber"` and zero-flash SSR bootstrap.
- **3-Tier Symmetrical Page Architecture (`src/components/layout/PageShells.tsx`):** Unified header/eyebrow/title/description/action/divider geometry across **Tier 1 Homepage**, **Tier 2 Major Hubs** (`MajorPageShell` — `/courses`, `/today`), **Tier 3 Internal Sub-Pages** (`SubPageShell` — `/practice`, `/accommodations`, `/accessibility`, `/tutor/apply`, `/credentials/verify/[id]`), and **Admin Studio Consoles** (`AdminSectionShell` — `/admin/v3`, `/admin/international`, `/admin/editor`).
- **Live-Synced Three.js 3D Hero (`QuantumThreeHero.tsx`):** Real-time WebGL icosahedron core, wireframe lattice, torus-knot braid, orbital rings, and 260-particle field with a `MutationObserver` on `document.documentElement[data-theme]` so switching between **Azure** and **Amber** re-tints the 3D scene immediately on frame 0.
- **Hardcoded Hex & Color Utility Sweep:** Eliminated raw dark-navy hex drift and off-theme Tailwind color utilities across 22 pages/components so every surface, card, border, badge, and hover state responds cleanly to both themes.

## Highlights Added in v4.0 (3D Hero, Imagery & Admin Studio)

- **Interactive Three.js 3D Quantum Hero (`QuantumThreeHero.tsx`):** Real-time WebGL icosahedron core, geodesic wireframe lattice, torus-knot braid, 3 tilted orbital rings, 260-particle additive field, cursor parallax, click-to-pulse spring, resize observer, and graceful reduced-motion/non-WebGL fallback.
- **Bespoke Futuristic Artwork (`public/images/`):** 6 custom 16:9 watermark-free renders (`division-ai-tech.jpg`, `division-science-maths.jpg`, `division-philosophy.jpg`, `course-quantum.jpg`, `course-fullstack.jpg`, `method-live-tuition.jpg`) wired across Homepage Divisions, Flagships, Audience Pathways, Learning Methods, `/subjects`, `/courses`, and `/live-tuition`.
- **QCA Studio — YouTube-Style Collapsible Admin Drawer (`AdminDrawerShell.tsx` + `AdminStudioClient.tsx`):** Sticky collapsible left rail (plus mobile slide-over drawer) organizing 11 management sections + 3 Pro Consoles (`Lesson Studio`, `International Ops`, `AI & Gov Console`), animated metrics & division bars, and **end-to-end Create/Edit/Delete CRUD modals & APIs** for **Courses**, **Live Tuition Offerings**, **Articles & SEO**, **Enquiry CRM**, **Testimonials**, and **Banner CMS**.
- **Watermark-Free Brand Identity:** Clean transparent phoenix-shield `public/brand/logo.png`, full wordmark `public/brand/logo-full.png`, multi-res `public/favicon.ico` (16/32/48/64), `public/brand/apple-touch-icon.png`, and seamlessly inpainted `1200×630` `public/brand/og-cover.png`.

---

## Architecture Overview

```mermaid
flowchart LR
  User["Learner / Parent / Tutor / Admin"] --> Next["Next.js 15 App Router<br/>52 Pages · Azure + Amber · 3-Tier Shells"]
  Next --> Three["Three.js 3D Hero + Framer Motion<br/>6 Bespoke Futuristic Renders"]
  Next --> API["75 REST API Route Handlers<br/>Zod · JWT RBAC · Admin CRUD"]
  API --> Engines["Domain Engines (src/lib/)<br/>BKT Mastery · Entitlements · Tax<br/>Crisis Scanner · W3C VC · Math Verifier"]
  API --> Prisma["Prisma ORM (100 Models)<br/>PG-Portable Schema"]
  Prisma --> DB[("Local: data/SQLite.db<br/>Prod: PostgreSQL + pgvector")]
```

---

## Quick Start (Local)

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

### Local Demo Accounts

> **Security Notice:** Demo passwords have been removed from version control. Configure `SEED_DEMO_PASSWORD` in your local gitignored `.env` before running `npm run db:seed`, and rotate all credentials before any shared pilot or production deployment.

| Role | Email | Key Portals |
|---|---|---|
| **Admin** | `admin@quantumcyberacademy.example` | `/admin` (Studio Drawer & CRUD), `/admin/editor`, `/admin/international`, `/admin/v3` |
| **Mentor / Tutor** | `vijay@quantumcyberacademy.example` | `/tutor`, `/live-tuition/book`, `/classroom/[bookingId]` |
| **Mentor / Tutor** | `ajay@quantumcyberacademy.example` | `/tutor`, `/live-tuition/book`, `/classroom/[bookingId]` |
| **Student** | `student@quantumcyberacademy.example` | `/today`, `/practice`, `/dashboard`, `/learn/[slug]`, `/accommodations` |

**Seeded Demo Tokens:** Gift Card **`QCA-GIFT-DEMO50`** · Verifiable Credential **`/credentials/verify/QCA-VC-DEMO-2026`**

---

## Documentation Index

| File | Description |
|---|---|
| [`docs/DESIGN_THEMES.md`](./docs/DESIGN_THEMES.md) | Dual-theme token specification (**Azure** vs **Amber**) |
| [`.stitch/DESIGN.md`](./.stitch/DESIGN.md) | Stitch Canvas V2 design tokens, typography & 3-tier symmetry spec |
| [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) | Unified v1.0–v3.0 System Spec, QA Playbook & Honest Status Matrix |
| [`docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md) | Master PRD v3.0 (Build/Buy/Defer triggers, counsel gates & open questions) |
| [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md) | Migrating local `data/SQLite.db` → production PostgreSQL |
| [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) | Pre-production keys, CDN, safeguarding & legal sign-off checklist |
| [`CHANGELOG.md`](./CHANGELOG.md) | Versioned release history |
| [`SECURITY.md`](./SECURITY.md) | Safeguarding, EU AI Act Art 5 biometric ban & security reporting |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | Dev setup, PostgreSQL portability & PR checks |

---

<div align="center">
<sub>© Quantum Cyber Academy · Operated by SHIVAM ITCS (Vijay &amp; Ajay Paliwal)</sub>
</div>
