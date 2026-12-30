# Changelog

All notable changes to **Quantum Cyber Academy** (operated by **SHIVAM ITCS**) are documented in this file.

## [v5.0.0] — 2026-12-31 — Azure & Amber Dual-Theme, Stitch Canvas V2 & 3-Tier Symmetry Revamp
**Scale:** `52 pages` · `75 API route handlers` · `100 Prisma models` · `2 themes (Azure + Amber)` · `3-tier symmetrical PageShells` · `22/22 unit tests`

### Added & Changed
- **Stitch Canvas V2 Design System (`.stitch/` & `projects/256608698036010110`):** Published `DESIGN.md` on the Stitch 2D canvas (`node_16721291201234387712`) and added iterative `.stitch/` loop specs (`DESIGN.md`, `SITE.md`, `next-prompt.md`, `metadata.json`).
- **Official `Azure` & `Amber` Dual-Theme System:** Replaced `Prism RGB` tokens with warm obsidian/amber/copper/champagne `[data-theme="amber"]` (`#0E0A06` / `#17110B` / `#FBBF24` / `#F97316` / `#FDE68A`), added `.qca-band`, `.qca-accent-ring`, `.qca-banner-bar`, updated `ThemeSwitcher.tsx` to **Azure | Amber**, and migrated legacy `"prism"` localStorage values cleanly to `"amber"`.
- **Live-Synced Three.js 3D Orb (`QuantumThreeHero.tsx`):** Switched secondary WebGL palette to molten **Amber Gold / Copper / Champagne** and added a `MutationObserver` on `document.documentElement[data-theme]` for instant frame-0 theme sync.
- **3-Tier Symmetrical Page Shells (`src/components/layout/PageShells.tsx`):** Added `MajorPageShell`, `SubPageShell`, and `AdminSectionShell` and migrated `/courses`, `/today`, `/practice`, `/accommodations`, `/accessibility`, `/tutor/apply`, `/credentials/verify/[id]`, `/admin/v3`, `/admin/international`, and `/admin/editor`.
- **Semantic Token Sweep:** Replaced hardcoded dark hex surfaces and off-theme Tailwind color classes across 22 pages/components with semantic `quantum-*` / surface variables and verified fresh 1440×900 WebGL screenshots.

---

## [v4.0.0] — 2026-12-30 — Prism RGB Dual-Theme, Three.js 3D & QCA Studio Edition
**Scale:** `52 pages` · `75 API route handlers` · `100 Prisma models` · `2 themes (Azure + Prism RGB)` · `6 custom 16:9 3D renders` · `22/22 unit tests`

### Added
- **Dual-Theme Design System (`Azure` + `Prism RGB`):** Full CSS custom-property tokens (`src/app/globals.css`, `tailwind.config.ts`, `docs/DESIGN_THEMES.md`), `PreferencesProvider` theme state persisted in `localStorage`, zero-flash bootstrap script, and animated `ThemeSwitcher` pill (`layoutId`).
- **Interactive Three.js 3D Quantum Hero (`src/components/motion/QuantumThreeHero.tsx`):** WebGL icosahedron core, wireframe lattice, torus-knot braid, 3 tilted orbital rings, 260-particle additive field, cursor parallax, click-to-pulse spring, live Azure/Prism palette switching, and reduced-motion/non-WebGL fallback.
- **Bespoke Futuristic Artwork (`public/images/`):** 6 watermark-free 16:9 renders (`division-ai-tech.jpg`, `division-science-maths.jpg`, `division-philosophy.jpg`, `course-quantum.jpg`, `course-fullstack.jpg`, `method-live-tuition.jpg`) wired via `src/lib/courseImages.ts` across Homepage, `/subjects`, `/courses`, and `/live-tuition`.
- **QCA Studio Admin Drawer & Full CRUD:** YouTube Studio–style collapsible left rail + mobile slide-over drawer (`AdminDrawerShell.tsx`, `src/app/admin/layout.tsx`), metrics dashboard (`AdminStudioClient.tsx`), and full Create/Edit/Delete APIs for Courses, Live Tuition Offerings, Articles & SEO, Enquiry CRM, and Testimonials.
- **Header & Revenue Polish:** Tightened navbar spacing with `whitespace-nowrap` to keep all links single-line at desktop widths, and formatted zero-value revenue cards as `£0.00` / `$0.00` / `A$0.00`.

---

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
