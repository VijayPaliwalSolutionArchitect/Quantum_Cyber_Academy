<div align="center">

# Quantum Cyber Academy

**Think Deeper. Learn Smarter. Build the Future.**

An international, multi-disciplinary digital academy connecting **Artificial Intelligence**, **Software Engineering**, **Science**, **Mathematics**, and **Rational Inquiry** — uniting structured recorded courses, interactive STEM & quantum labs, adaptive Bayesian practice, live 1:1 / cohort tuition, and enterprise safeguarding/AI governance in one platform.

*Independent academy, operated by **SHIVAM ITCS**.*

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-100%20Models-2D3748?style=flat-square&logo=prisma)
![Tests](https://img.shields.io/badge/Tests-22%2F22%20Passing-42D6AA?style=flat-square)
![Pages](https://img.shields.io/badge/Pages-52-32D6FF?style=flat-square)
![APIs](https://img.shields.io/badge/API%20Routes-70-8B7CFF?style=flat-square)
![Emotion Ban](https://img.shields.io/badge/Biometric%20Emotion%20AI-Prohibited%20(Art%205)-FF6B8A?style=flat-square)

</div>

---

## Visual Tour (Real Local v3.0 Screenshots)

### Homepage — Quantum Hero & Interactive Canvas
![Quantum Cyber Academy Homepage](docs/screenshots/01-homepage.png)

### Learner Experience — Today Cockpit & Adaptive Practice
| Today Learning Cockpit (`/today`) | Adaptive Practice & Skill Graph (`/practice`) |
|---|---|
| ![Today Cockpit](docs/screenshots/03-today-cockpit.png) | ![Adaptive Practice](docs/screenshots/04-adaptive-practice.png) |

### Interactive Labs & Verifiable Credentials
| Quantum Single-Qubit Simulator (`/quantum-lab`) | W3C Verifiable Credential Verifier (`/credentials/verify/QCA-VC-DEMO-2026`) |
|---|---|
| ![Quantum Qubit Simulator](docs/screenshots/05-quantum-lab.png) | ![Verifiable Credential Verifier](docs/screenshots/06-credential-verify.png) |

### Catalogue & Enterprise Operations Consoles
| Course Catalogue (`/courses`) | v3.0 Governance Console (`/admin/v3`) |
|---|---|
| ![Course Catalogue](docs/screenshots/02-courses.png) | ![Admin v3 Governance Console](docs/screenshots/07-admin-v3.png) |

| International Operations Command (`/admin/international`) |
|---|
| ![International Operations Console](docs/screenshots/08-admin-international.png) |

---

## Platform Scale & Verified Metrics (v3.0 Master Release)

| Metric | v1.0 (`90363cc`) | v2.0 (`6c5ef4a`) | v3.0 (Current) |
|---|---:|---:|---:|
| Next.js Pages (`src/app/**/page.tsx`) | 35 | 45 | **52** |
| API Route Handlers (`src/app/api/**/route.ts`) | 38 | 54 | **70** |
| Prisma Data Models (`prisma/schema.prisma`) | 47 | 75 | **100** |
| Automated Unit Tests (`npm test`) | 8/8 | 13/13 | **22/22** |
| TypeScript / ESLint | Pass | Pass | **0 errors · 0 warnings** |
| Live HTTP Smoke & RBAC Checks | 15/15 | 13/13 | **17/17 v3.0 checks passed** |

> **Honest Production Readiness Notice:** Local build and test passing does **not** certify commercial production readiness across international education markets. See [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) for explicit **`[LIVE LOCAL]`**, **`[ADAPTER READY]`**, **`[LEGAL GATE]`**, and **`[DEFERRED §3.4]`** tags (UK VAT opinion, EU AI Act Annex III counsel pack, live DBS/WWCC providers, Ed25519 DID signing, Postgres exclusion constraint, and independent ACR/VPAT assistive-tech audit).

---

## Architecture Overview

```mermaid
flowchart LR
  User["Learner / Parent / Tutor / Admin"] --> Next["Next.js 15 App Router<br/>52 Pages · Reader+ Modes"]
  Next --> API["70 REST API Route Handlers<br/>Zod · JWT RBAC · Rate Limit"]
  API --> Engines["Domain Engines (src/lib/)<br/>BKT Mastery · Entitlements · Tax<br/>Crisis Scanner · W3C VC · Math Verifier"]
  API --> Prisma["Prisma ORM (100 Models)<br/>PG-Portable Schema"]
  Prisma --> DB[("Local: data/SQLite.db<br/>Prod: PostgreSQL + pgvector")]
  API -. "[ADAPTER READY]" .-> Ext["Stripe / Razorpay / PayPal<br/>Resend · Zoom/Meet · Video CDN"]
```

### Stack Highlights
- **Frontend:** Next.js 15 (App Router, TypeScript), Tailwind CSS (Quantum Dark / Warm Paper / High Contrast Reader+ modes), Framer Motion (reduced-motion safe), `react-markdown` + `remark-math` + `rehype-katex`.
- **Database:** Prisma ORM backed by local **`data/SQLite.db`** (gitignored), engineered to swap cleanly to **PostgreSQL** (see [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md)).
- **Security & Safeguarding:** HTTP-only JWT cookies (`jose` + `bcryptjs`), RBAC (`STUDENT`, `TUTOR`, `ADMIN`), TOTP MFA helper, SHA-256 anti-enumeration guardian linkage, fail-closed DBS/WWCC tutor gate, GB/US/AU/IN crisis hotline & off-platform contact/grooming scanner, **hard EU AI Act Art 5 emotion-recognition ban** (statically asserted in CI).

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env

# 3. Create local SQLite.db, push schema, and seed demo data
npm run db:setup

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Local Demo Accounts

All seeded accounts share the local development password **`Quantum@2026!`** (rotate or remove before production deployment):

| Role | Email | Key Portals |
|---|---|---|
| **Admin** | `admin@quantumcyberacademy.example` | `/admin`, `/admin/editor`, `/admin/international`, `/admin/v3` |
| **Mentor / Tutor** | `vijay@quantumcyberacademy.example` | `/tutor`, `/live-tuition/book`, `/classroom/[bookingId]` |
| **Mentor / Tutor** | `ajay@quantumcyberacademy.example` | `/tutor`, `/live-tuition/book`, `/classroom/[bookingId]` |
| **Student** | `student@quantumcyberacademy.example` | `/today`, `/practice`, `/dashboard`, `/learn/[slug]`, `/accommodations` |

**Seeded Demo Tokens:** Gift Card **`QCA-GIFT-DEMO50`** · Verifiable Credential **`/credentials/verify/QCA-VC-DEMO-2026`**

---

## Key Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma Client and run production build |
| `npm run typecheck` | TypeScript strict check (`tsc --noEmit`) |
| `npm run lint` | ESLint check (`next lint`) |
| `npm test` | Run all **22 unit tests** (`tests/core.test.ts` + `tests/v3.test.ts`) |
| `npm run db:setup` | Generate client, push schema to `SQLite.db`, and seed |
| `npm run db:seed` | Re-run idempotent seed script |
| `npm run db:reset` | Wipe local `SQLite.db`, recreate schema, and re-seed |

---

## Release Milestones

- [x] **v1.0 FINAL (`90363cc`)** — Public website, 3 learning divisions, course catalogue & previews, diagnostic quiz, `/labs`, LMS with KaTeX/quizzes/notes/Q&A/Socratic AI, booking & `.ics`, safeguarding & `/parent`, `/b2b`, `/admin` CMS/CRM, QR certificates (35 pages · 38 APIs · 47 models).
- [x] **v2.0 INTL (`6c5ef4a`)** — i18n dictionary, tax & UK VAT opinion gates, fail-closed DBS/WWCC tutor gate, SM-2 spaced review, mock exams, virtual classroom whiteboard, Quantum Qubit Lab (`QC01`), consent banner, DSAR 30-day workflow, gift cards, `/outcomes`, `/plans`, `/status`, `/admin/international`, `/llms.txt` (45 pages · 54 APIs · 75 models).
- [x] **v3.0 MASTER (`f3d47e5`)** — Skill Graph DAG + BKT adaptive practice (`/practice`), `/today` cockpit, W3C VC / Open Badges 3.0 signing & public verifier, SHA-256 guardian linkage, GB/US/AU/IN crisis hotline & grooming redaction, unified entitlements & 14-day cooling-off evaluator, `/accommodations` & WCAG 2.2 AA `/accessibility`, `/tutor/apply`, `/admin/v3` governance console (EU AI Act register & emotion-ban, golden-set AI evals, safe arithmetic verifier, ASA/CAP/FTC ad-claims linter, DLQ job replay) (**52 pages · 70 APIs · 100 models · 22/22 unit tests**).

---

## Repository Guides & Documentation

| File | Description |
|---|---|
| [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) | **Unified v1.0 + v2.0 + v3.0 System Spec & Feature Matrix** (QA playbook + live/adapter/legal-gate audit) |
| [`docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md) | **Master PRD v3.0** (architecture, Build/Buy/Defer triggers, counsel gates & §13 open questions) |
| [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md) | Migrating local `data/SQLite.db` → production PostgreSQL |
| [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) | Pre-production keys, CDN, safeguarding & legal sign-off checklist |
| [`CHANGELOG.md`](./CHANGELOG.md) | Full versioned release history (v1.0 → v2.0 → v3.0) |
| [`SECURITY.md`](./SECURITY.md) | Security, safeguarding, Art 5 biometric ban & vulnerability reporting |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | Dev setup, integrity rules & required PR checks |
| [`.github/PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md) | PR quality, safeguarding & status-tag checklist |
| [`docs/PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md) | Historical International Edition PRD v2.0 |
| [`docs/PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md) | Historical Final PRD v1.0 |
| [`docs/UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md`](./docs/UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md) | UI/UX & extended feature roadmap spec |

---

<div align="center">
<sub>© Quantum Cyber Academy · Operated by SHIVAM ITCS · Built with Next.js, TypeScript, Tailwind CSS &amp; Prisma.</sub>
</div>
