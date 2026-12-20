# Quantum Cyber Academy

**Think Deeper. Learn Smarter. Build the Future.**

An international, multi-disciplinary digital academy connecting Artificial Intelligence, Software Engineering, Science, Mathematics, and Rational Inquiry — combining structured **recorded courses** with personalised **live tuition** (1-on-1 & small-group cohorts) under one unified platform.

> *Independent academy, operated by **SHIVAM ITCS**.*

## Architecture & Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS (Quantum Cyber dark theme tokens: `#07111F`, `#101E30`, `#007FFF`, `#32D6FF`, `#8B7CFF`)
- **Database**: **Prisma ORM** with local **`data/SQLite.db`** for development — designed to switch cleanly to **PostgreSQL** in production (see [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md))
- **Validation & Security**: Zod, `bcryptjs`, `jose` (HTTP-only JWT cookies), RBAC (`STUDENT`, `TUTOR`, `ADMIN`), minor guardian consent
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
| Admin | `admin@quantumcyberacademy.example` | Full Admin CMS, CRM & Readiness Score |
| Mentor / Tutor | `vijay@quantumcyberacademy.example` | Vijay Paliwal profile & availability |
| Mentor / Tutor | `ajay@quantumcyberacademy.example` | Ajay Paliwal profile & availability |
| Student | `student@quantumcyberacademy.example` | Pre-enrolled in AI Engineer programme |

## Key Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run typecheck` | Run TypeScript type check |
| `npm run lint` | Run ESLint |
| `npm run db:setup` | Generate Prisma client, push schema to `SQLite.db`, and seed |
| `npm run db:seed` | Re-run idempotent seed script |
| `npm run db:reset` | Wipe local `SQLite.db`, recreate schema, and re-seed |

## Build Progress (6-Step Roadmap)

- [x] **Step 1**: Repo setup, Next.js + Tailwind design system, Prisma `SQLite.db` schema (PostgreSQL-ready), seed data
- [x] **Step 2**: Public brand website (Framer Motion 14-section homepage, interactive quantum canvas, 3 divisions, mentors, pricing, contact CRM, legal)
- [x] **Step 3**: Course catalogue, course detail pages, regional UK/US/AU pages, resources, diagnostic quiz, SEO/GEO (`sitemap.xml`, `robots.txt`, JSON-LD)
- [x] **Step 4**: Auth & RBAC (with minor guardian consent), payment adapter, timezone-aware live tuition booking
- [x] **Step 5**: Student learning portal (LMS, quizzes, progress, certificates) & tutor workspace
- [x] **Step 6**: Admin CMS (weighted Launch Readiness Score), Enquiry CRM, security/QA pass, final ship

## Documentation

- [`docs/PRD_SUMMARY.md`](./docs/PRD_SUMMARY.md) — Approved product direction, divisions, integrity & safeguarding rules
- [`docs/DATABASE_MIGRATION.md`](./docs/DATABASE_MIGRATION.md) — Switching local `SQLite.db` to production PostgreSQL
- [`docs/LAUNCH_CHECKLIST.md`](./docs/LAUNCH_CHECKLIST.md) — Pre-production keys, video CDN, safeguarding & legal checklist
