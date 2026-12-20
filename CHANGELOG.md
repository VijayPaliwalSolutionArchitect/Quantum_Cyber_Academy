# Changelog

All notable changes to **Quantum Cyber Academy** (operated by **SHIVAM ITCS**) are documented in this file.

## [v3.0.0] — 2026-12-20 — Enterprise Master Edition
**Scale:** `52 pages` · `70 API route handlers` · `100 Prisma models` · `22/22 unit tests` · `17/17 live HTTP smoke checks`

### Added
- **Adaptive Learning Engine (`LRN-01..04`, `ASM-01`, `ASM-04`):** Skill Graph DAG with cycle detection (`hasSkillGraphCycle`), Bayesian Knowledge Tracing (`updateBktMastery`), forgetting-curve decay, server-graded multi-type question bank (`MCQ`, `MULTI_SELECT`, `NUMERIC` w/ tolerance, `FILL_BLANK`), hint ladders, and worked steps.
- **New Learner & Public Pages:**
  - `/today` — calm daily cockpit (`UX-02`) with forgiving streak, review queue count, next live booking, BKT snapshot, and quick launch cards.
  - `/practice` — interactive adaptive practice runner & Bayesian Mastery Map.
  - `/credentials/verify/[id]` — public **W3C Verifiable Credential / Open Badges 3.0** verifier (`QCA-VC-DEMO-2026`).
  - `/accommodations` — consent-gated SEN/IEP/504/JCQ-aligned extra time (`0/25/50%`), rest breaks, Reader+ modes, and dyslexia-friendly font toggle.
  - `/accessibility` — public **WCAG 2.2 AA** / EAA / Section 508 statement with honest conformance notes.
  - `/tutor/apply` — safer-recruitment mentor application pipeline.
- **Enterprise Governance Console (`/admin/v3`):**
  - EU AI Act Annex III register & hard **emotion-recognition prohibition** (`AiActRiskRecord`).
  - Deterministic golden-set AI evaluation runner (`/api/v3/admin/ai/evals/run`) & `PromptVersion` registry.
  - Safe zero-`eval()` recursive-descent arithmetic verifier (`/api/v3/ai/verify-step`).
  - Crisis hotline (`GB`/`US`/`AU`/`IN`) & off-platform contact/grooming scanner (`/api/v3/moderation/check`).
  - Unified entitlements precedence engine (`SCHOOL_SEAT > MEMBERSHIP > PURCHASE > CREDIT > SCHOLARSHIP > TRIAL`).
  - UK/EU 14-day cooling-off refund calculator (`/api/v3/admin/cooling-off`).
  - ASA/CAP/FTC advertising-claims linter (`/api/v3/admin/ad-claims/lint`).
  - Durable job queue / outbox / idempotency tracking & DLQ replay (`/api/v3/admin/jobs/replay`).
  - W3C VC revocation registry (`/api/v3/admin/credentials/revoke`).
- **Guardian Linkage & Age Progression (`AGE-01..04`):** SHA-256 hashed anti-enumeration invite/verify tokens (`/api/v3/guardian/invite`, `/api/v3/guardian/verify`) and `AgeTransitionEvent` schema.
- **Verification & Tests:** `tests/v3.test.ts` covering entitlements, cooling-off math, DAG/BKT, crisis hotlines & grooming redaction, ad-claims linting, zero-`eval()` math verifier, VC signature tamper checks, static emotion-recognition ban guard, and IST `+05:30` / Kathmandu `+05:45` timezone conversions.

### Fixed
- Resolved a JavaScript global regex `lastIndex` state bug and broadened off-platform handle phrasing (`"whatsapp me @handle"`) in `src/lib/crisis.ts`.

### Documentation
- Added `docs/PRD_QUANTUM_CYBER_ACADEMY_MASTER_v3.0_2026-12-20.md` and unified `docs/SYSTEM_SPEC_AND_FEATURES_V3_2026-12-20.md`.
- Added 8 live application screenshots under `docs/screenshots/`, plus `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and `.github/PULL_REQUEST_TEMPLATE.md`.

---

## [v2.0.0] — 2026-12-20 — International Edition (`6c5ef4a`)
**Scale:** `45 pages` · `54 API route handlers` · `75 Prisma models` · `13/13 unit tests`

- Added ICU-ready i18n dictionary (`en-GB`, `en-US`, `en-AU`, `en-IN`, `hi-IN`) with brand glossary lock.
- Added country-aware tax/VAT calculation with UK live-tuition VAT opinion gate, fail-closed DBS/WWCC tutor gate, SM-2 spaced repetition (`/review`), mock exams (`/mock-exams`), virtual classroom whiteboard (`/classroom/[bookingId]`), Quantum Qubit Simulator (`/quantum-lab`), consent banner, DSAR 30-day workflow, gift cards (`QCA-GIFT-DEMO50`), `/outcomes`, `/plans`, `/status`, `/admin/international`, and `/llms.txt`.

---

## [v1.0.0] — 2026-12-20 — UK Launch Baseline (`90363cc`)
**Scale:** `35 pages` · `38 API route handlers` · `47 Prisma models` · `8/8 unit tests`

- Built Quantum Cyber Academy public website (14-section Framer Motion homepage, 3 divisions, mentors, pricing, contact CRM), course catalogue & previews, diagnostic readiness quiz, interactive `/labs`, distraction-free LMS with Markdown/KaTeX/Quiz Runner/Notes/Q&A/Assignments/Socratic AI, JWT auth & RBAC, minor safeguarding & `/parent` portal, live tuition booking w/ dual-timezone DST cues & `.ics` invites, `/tutor` workspace, `/b2b`, `/admin` (Launch Readiness Score, CRM Kanban, Split-Pane Lesson Studio), QR certificates, TOTP MFA helper, rate limiter, and GitHub Actions CI.
