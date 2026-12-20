# Quantum Cyber Academy

**Think Deeper. Learn Smarter. Build the Future.**

An international, multi-disciplinary digital academy connecting Artificial Intelligence, Software Engineering, Science, Mathematics, and Rational Inquiry — combining structured **recorded courses** with personalised **live tuition** (1-on-1 & small-group cohorts) under one unified enterprise platform.

> *Independent academy, operated by **SHIVAM ITCS**.*

## Architecture & Current Metrics (v3.0 Master Release)

- **Codebase Scale**: **52 pages · 70 API route handlers · 100 Prisma models · 22/22 unit tests**
- **Framework**: Next.js 15 (App Router, TypeScript) + Framer Motion
- **Styling**: Tailwind CSS (Quantum Cyber dark tokens + Warm Paper & High Contrast Reader+ modes)
- **Database**: **Prisma ORM** with local **`data/SQLite.db`** for development — designed to switch cleanly to **PostgreSQL** in production (see [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md))
- **Validation & Security**: Zod, `bcryptjs`, `jose` (HTTP-only JWT cookies), RBAC (`STUDENT`, `TUTOR`, `ADMIN`), TOTP MFA helper, SHA-256 anti-enumeration guardian linkage, fail-closed DBS/WWCC tutor gate, **zero biometric emotion recognition** (statically asserted in CI)
- **Content Rendering**: Markdown (`react-markdown` + `remark-gfm` + `remark-math` + `rehype-katex`)

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env

# 3. Create local SQLite.db, push schema, and seed data
npm run db:setup

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Local Demo Accounts

All seeded accounts share the local development password **`Quantum@2026!`** (rotate/remove before production deployment):

| Role | Email | Notes |
|---|---|---|
| Admin | `admin@quantumcyberacademy.example` | `/admin`, `/admin/editor`, `/admin/international`, `/admin/v3` |
| Mentor / Tutor | `vijay@quantumcyberacademy.example` | Vijay Paliwal profile & availability |
| Mentor / Tutor | `ajay@quantumcyberacademy.example` | Ajay Paliwal profile & availability |
| Student | `student@quantumcyberacademy.example` | Pre-enrolled in AI Engineer programme, demo entitlements & VC |

Demo tokens seeded locally: **Gift Card** `QCA-GIFT-DEMO50` · **Verifiable Credential** `/credentials/verify/QCA-VC-DEMO-2026`

## Key Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm test` | Run core + v3.0 unit test suites (`tests/core.test.ts` + `tests/v3.test.ts`) |
| `npm run db:setup` | Generate Prisma client, push schema to `SQLite.db`, and seed |
| `npm run db:seed` | Re-run idempotent seed script |
| `npm run db:reset` | Wipe local `SQLite.db`, recreate schema, and re-seed |

## Release Milestones

- [x] **v1.0 FINAL (`90363cc`)**: Brand website, 3 divisions, catalogue, LMS, labs, Socratic AI, booking, safeguarding, Admin CMS/CRM (35 pages · 38 APIs · 47 models)
- [x] **v2.0 INTL (`6c5ef4a`)**: i18n dictionary, tax/UK VAT opinion gates, fail-closed DBS/WWCC, SM-2 spaced review, mock exams, virtual classroom, Quantum Lab (`QC01`), DSAR/consent, `/admin/international`, `/status` (45 pages · 54 APIs · 75 models)
- [x] **v3.0 MASTER**: Learning engine (Skill Graph DAG + BKT + multi-type adaptive practice), `/today` cockpit, W3C VC / Open Badges 3.0 signing & public verifier, SHA-256 guardian linkage, GB/US/AU/IN crisis hotline & grooming/contact redaction, unified entitlements & 14-day cooling-off evaluator, `/accommodations` & WCAG 2.2 AA `/accessibility`, `/tutor/apply`, `/admin/v3` governance console (EU AI Act register & hard emotion-recognition ban, golden-set AI evals, safe arithmetic verifier, ASA/CAP/FTC ad-claims linter, DLQ job replay) (**52 pages · 70 APIs · 100 models · 22/22 unit tests**)

> **Honest Production Notice:** Passing local builds and tests does **not** certify commercial production readiness. See [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) for `[LIVE LOCAL]`, `[ADAPTER READY]`, `[LEGAL GATE]`, and `[DEFERRED §3.4]` status tags.

## Documentation

- [`docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md) — **Unified v1.0 + v2.0 + v3.0 System Spec & Feature Matrix** (52 pages, 70 APIs, 100 models, QA playbook)
- [`docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md) — **Master PRD v3.0** (enterprise architecture, Build/Buy/Defer triggers, counsel gates & §13 open questions)
- [`docs/SYSTEM_SPEC_AND_FEATURES_V1_V2_2026-12-20.md`](./docs/SYSTEM_SPEC_AND_FEATURES_V1_V2_2026-12-20.md) — Historical v1.0 + v2.0 specification
- [`docs/PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md) — International Edition PRD v2.0
- [`docs/PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md`](./docs/PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md) — Final PRD v1.0
- [`docs/PRD_SUMMARY.md`](./docs/PRD_SUMMARY.md) — Core product direction, divisions, integrity & safeguarding rules
- [`docs/UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md`](./docs/UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md) — UI/UX & extended feature roadmap spec
- [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md) — Switching local `SQLite.db` to production PostgreSQL
- [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) — Pre-production keys, video CDN, safeguarding & legal checklist
