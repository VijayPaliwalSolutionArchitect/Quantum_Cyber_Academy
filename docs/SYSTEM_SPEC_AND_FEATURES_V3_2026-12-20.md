# Quantum Cyber Academy — Unified System Specification & Feature Matrix (v1.0 + v2.0 + v3.0)

**Document ID:** `QCA-SYS-SPEC-v3.0-2026-12-20`
**Date:** 2026-12-20
**Operator:** SHIVAM ITCS
**Database (Local Dev):** `data/SQLite.db` via Prisma ORM (`v6.19.3`), PostgreSQL-portable schema (zero SQLite-specific raw SQL; `cuid()` string primary keys).

## 1. Verified Codebase Metrics

| Metric | v1.0 (`90363cc`) | v2.0 (`6c5ef4a`) | v3.0 (Current) |
|---|---:|---:|---:|
| Next.js Pages (`src/app/**/page.tsx`) | 35 | 45 | **52** |
| API Route Handlers (`src/app/api/**/route.ts`) | 38 | 54 | **70** |
| Prisma Data Models (`^model `) | 47 | 75 | **100** |
| Automated Unit Tests (`npm test`) | 8/8 | 13/13 | **22/22** |
| Production Build (`npx next build`) | Pass | Pass | **Pass (0 errors)** |
| TypeScript & ESLint (`typecheck` + `lint`) | Pass | Pass | **Pass (0 warnings/errors)** |

---

## 2. Status Legend (Honest Labeling)

- **`[LIVE LOCAL]`** — Implemented end-to-end against local `data/SQLite.db` and verified via build/unit/HTTP smoke tests.
- **`[ADAPTER READY]`** — Clean provider interface/webhook/config present locally; production keys, CDN, or PostgreSQL migration required before live traffic.
- **`[LEGAL GATE]`** — Requires qualified external counsel, CA/tax advisor, safeguarding lead, or independent auditor sign-off before commercial activation.
- **`[DEFERRED §3.4]`** — Deliberately deferred per Build/Buy/Defer triggers to avoid premature operational complexity.

---

## 3. Complete Feature Inventory (v1.0 + v2.0 + v3.0)

### A. Public Brand, Marketing & SEO (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** 14-section Framer Motion homepage with reduced-motion `QuantumHeroCanvas`, 3 divisions (`Intelligence & Technology`, `Science & Mathematics`, `Consciousness & Philosophy`), mentors (`/mentors`, `/mentors/[slug]`), `/about`, `/pricing`, `/student-projects`, `/contact` + CRM, `/resources`, `/markets/[slug]` (UK GCSE, UK A-Level, US AP, AU HSC).
- **`[LIVE LOCAL]`** Reader Modes (`dark` / `paper` / `contrast`), `Cmd+K` instant search (`/api/search`), `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `public/manifest.json`.
- **`[LIVE LOCAL]`** `/outcomes` (honest empty-state policy), `/plans`, `/gift-cards` (`QCA-GIFT-DEMO50`), `/status`, `/privacy/vendors`, `/safeguarding`, `/privacy`, `/terms`, **`/accessibility` (WCAG 2.2 AA statement)**.

### B. Courses, LMS, Labs & Adaptive Learning Engine (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** `/courses`, `/courses/[slug]` (Free Preview modal, KaTeX, compare tray), `/diagnostic`, `/learn/[slug]` (distraction-free LMS, Markdown/Code/KaTeX, `J`/`K`/`M`/`F` shortcuts, Notes/Bookmarks, Q&A, Assignments, deterministic Socratic AI), `/certificates/[code]` (SVG QR).
- **`[LIVE LOCAL]`** `/labs` (SVG Grapher, offline SQL, HTML/JS sandbox, Pyodide hook), `/quantum-lab` (`QC01` single-qubit Bloch/statevector simulator), `/review` (SM-2 spaced repetition), `/mock-exams` (indicative bands labelled honestly).
- **`[LIVE LOCAL]`** **v3.0:** `/today` (calm daily cockpit), `/practice` + `/api/v3/skill-graph` + `/api/v3/adaptive/next` + `/api/v3/practice/submit` (DAG cycle check, multi-type `MCQ`/`MULTI_SELECT`/`NUMERIC`/`FILL_BLANK`, hint ladder, worked steps, server-side BKT updates).
- **`[LIVE LOCAL]`** **v3.0:** `/accommodations` + `/api/v3/accommodations` (extra time `0/25/50%`, rest breaks, Reader+ mode, dyslexia font toggle, consent timestamp).
- **`[DEFERRED §3.4]`** Isolated Judge0/Piston code execution containers, JupyterLite persistent workspaces, Cyber Range CTF, Agent Lab LangGraph runner.

### C. Auth, Safeguarding, Guardian Linkage & Crisis Ops (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** JWT HTTP-only cookie auth (`jose` + `bcryptjs`), RBAC (`STUDENT`/`TUTOR`/`ADMIN`), TOTP MFA helper (`src/lib/totp.ts`), sliding-window rate limiter (`src/lib/rateLimit.ts`), minor forced `marketing=false` consent.
- **`[LIVE LOCAL]`** `/parent`, `/safeguarding/confirm`, fail-closed DBS/WWCC tutor gate (`src/lib/safeguarding.ts`), minor-safe classroom recording gate (`/classroom/[bookingId]`).
- **`[LIVE LOCAL]`** **v3.0:** SHA-256 hashed anti-enumeration guardian linkage (`/api/v3/guardian/invite`, `/api/v3/guardian/verify`), `AgeTransitionEvent` age-18 queue, **GB/US/AU/IN crisis hotline & off-platform contact/grooming scanner** (`src/lib/crisis.ts`, `/api/v3/moderation/check`).
- **`[LEGAL GATE]`** Live DBS/WWCC/US background check providers, 24/7 on-call safeguarding rota, EU GDPR Art 8 / UK Children's Code / OSA / US COPPA-FERPA / AU Children's Code / India DPDP legal sign-off.

### D. Commerce, Entitlements, Tax & Finance (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** Sandbox checkout (`/checkout/[slug]`, `/orders/[id]`), multi-currency display (`GBP`/`USD`/`AUD`/`INR`), tax/VAT calculation API (`/api/tax/calculate` with UK live-tuition opinion gate), tuition credit packs.
- **`[LIVE LOCAL]`** **v3.0:** Unified Entitlements Precedence Engine (`SCHOOL_SEAT > MEMBERSHIP > PURCHASE > CREDIT > SCHOLARSHIP > TRIAL`, `/api/v3/entitlements/check`), UK/EU 14-day cooling-off refund calculator (`/api/v3/admin/cooling-off`), `DeferredRevenueSchedule` schema model.
- **`[ADAPTER READY]`** Stripe, Razorpay, PayPal webhook endpoints (`/api/webhooks/stripe`, `/razorpay`, `/paypal`).
- **`[LEGAL GATE]`** UK VAT opinion (company tuition vs individual teacher exemption), EU OSS, US state sales tax, DAC7/UK DPI reporting, IR35/worker status.

### E. Live Tuition, Tutor Supply & Verifiable Credentials (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** Dual-timezone booking (`/live-tuition/book`), `.ics` export, reschedule API, `/tutor` workspace, `/classroom/[bookingId]` (whiteboard + shared code pad).
- **`[LIVE LOCAL]`** **v3.0:** `/tutor/apply` + `/api/v3/tutor/apply` safer-recruitment pipeline (`TutorApplication`, `TutorTrainingRecord`).
- **`[LIVE LOCAL]`** **v3.0:** W3C Verifiable Credentials / Open Badges 3.0 signing (`src/lib/credentials.ts`), public verifier (`/credentials/verify/[id]`, `/api/v3/credentials/verify/[code]`), demo credential `QCA-VC-DEMO-2026`, revocation registry (`/api/v3/admin/credentials/revoke`).
- **`[ADAPTER READY]`** Swap HMAC-SHA256 signing secret to asymmetric Ed25519 DID key in production; migrate Postgres exclusion constraint on `(mentorId, tstzrange)` for DB-level double-book immunity.

### F. Governance, AI Safety & Operations (`v1.0` + `v2.0` + `v3.0`)
- **`[LIVE LOCAL]`** `/admin` (Launch Readiness Score, CRM Kanban, Banner CMS, Audit Log), `/admin/editor` (split-pane versioned studio), `/admin/international` (P0→P4 gates, FX margin simulator, feature flags, DSAR 30-day SLA).
- **`[LIVE LOCAL]`** **v3.0:** **`/admin/v3`** console covering:
  - EU AI Act Annex III register & hard emotion-recognition ban (`AiActRiskRecord`)
  - Deterministic golden-set AI eval runner (`/api/v3/admin/ai/evals/run`) & `PromptVersion` registry
  - Zero-`eval()` arithmetic step verifier (`/api/v3/ai/verify-step`)
  - ASA/CAP/FTC ad-claims linter (`/api/v3/admin/ad-claims/lint`)
  - Durable job queue / outbox / idempotency counts & DLQ replay (`/api/v3/admin/jobs/replay`)
  - Crisis & contact-sharing tester, entitlements & age-18 queue, cooling-off calculator, tutor apps, VC revocation
- **`[LEGAL GATE]`** External counsel confirmation for EU AI Act Annex III conformity pack, formal ACR/VPAT assistive-tech certification, exam-board past-paper copyright licenses.

---

## 4. Verification Summary (2026-12-20)

| Check | Result |
|---|---|
| `npm run typecheck` (`tsc --noEmit`) | **0 errors** |
| `npm run lint` (`next lint`) | **0 warnings / 0 errors** |
| `npm test` (`tests/core.test.ts` + `tests/v3.test.ts`) | **22/22 passed** (including bugfix in `src/lib/crisis.ts` global regex `lastIndex` + phrasing) |
| `npx next build` | **Passed** (52 pages, 70 APIs, static/SSG/dynamic routes clean) |
| Live HTTP Smoke (port `3192`) | **17/17 passed**: public v3.0 pages & APIs `200`, `MATH_VERIFY` `VERIFIED_TRUE`, `MOD_CHECK` caught `SOCIAL_HANDLE` + `GROOMING_SIGNAL`, `VC_VALID=True`, unauth `/api/v3/entitlements/check` `401`, unauth admin v3 APIs `403`, `/admin/v3` redirects (`NEXT_REDIRECT`) |

---

## 5. Manual QA Playbook (Demo Password: `Quantum@2026!`)

1. **Today Cockpit & Adaptive Practice:** Visit `/today` → `/practice`, answer an `MCQ`, `NUMERIC`, and `FILL_BLANK` item, reveal hints, verify BKT mastery bar updates when signed in as `student@quantumcyberacademy.example`.
2. **Verifiable Credential:** Open `/credentials/verify/QCA-VC-DEMO-2026` — verify green valid badge and JSON-LD payload; check `/api/v3/credentials/verify/QCA-VC-DEMO-2026`.
3. **Accommodations & Accessibility:** Visit `/accommodations` (sign in to save `+25%` extra time + `contrast` reader mode) and review `/accessibility`.
4. **Tutor Safer Recruitment:** Submit a test application at `/tutor/apply`.
5. **Enterprise v3.0 Console:** Sign in as `admin@quantumcyberacademy.example` → open `/admin` → click **`v3.0 Governance ↗`** (`/admin/v3`). Run the Golden Eval Suite, test the Crisis/Grooming scanner, test `3 * 5 + 5 = 20`, lint `"Guaranteed Grade A*"`, calculate a 14-day cooling-off refund, and inspect the EU AI Act & Emotion-Ban register.
