# Quantum Cyber Academy — UI/UX Updates & Extended Feature Roadmap

**Date:** 2026-12-20  
**Project:** `Quantum Cyber Academy` (International Multi-Disciplinary Courses & Live Tuition Platform)  
**Operator:** SHIVAM ITCS  
**Baseline Status:** 6-Step full-stack MVP built on Next.js 15 App Router, Tailwind CSS, Prisma (`data/SQLite.db` local / PostgreSQL production-ready), Framer Motion, Markdown/LaTeX (`remark-math` + `rehype-katex`), RBAC (`STUDENT`, `TUTOR`, `ADMIN`), minor guardian consent, LMS, live tuition booking, Admin CMS with Launch Readiness Score, and SEO/GEO.

> **Guiding Principle:** Uphold the academy's core integrity and safeguarding rules — never fabricate reviews, ratings, enrolment numbers, or mentor credentials; clearly separate empirical science from hypotheses/philosophical inquiry; and keep under-18 safeguarding non-negotiable across UK, US, and Australian markets.

---

## 1. Current Baseline Snapshot (Already Built)

- **Public Website:** 14-section Framer Motion homepage with `QuantumHeroCanvas`, 3 learning divisions (*Intelligence & Technology*, *Science & Mathematics*, *Consciousness & Philosophy*), `/subjects` + detail, `/courses` + detail, `/mentors` + detail (`Vijay Paliwal`, `Ajay Paliwal`), `/markets/[slug]` (UK/US/AU), `/pricing`, `/resources` + detail, `/diagnostic` quiz, `/student-projects`, `/about`, `/contact`, and legal/safeguarding pages (`/privacy`, `/terms`, `/safeguarding`).
- **Auth & Safeguarding:** JWT HTTP-only cookie auth (`jose` + `bcryptjs`), RBAC (`STUDENT`, `TUTOR`, `ADMIN`), age-group segmentation (`AGE_10_13`, `AGE_14_17`, `ADULT_18_PLUS`), and `GuardianConsent` capture.
- **Commerce & Live Tuition:** Checkout (`/checkout/[slug]`) with `src/lib/payments.ts` adapter, `/orders/[id]`, timezone-aware slot generator (`date-fns-tz`), `/live-tuition` + `/live-tuition/book`, and `.ics` calendar export (`/api/bookings/[id]/ics`).
- **Learning & Workspaces:** `/dashboard` (student unified hub), `/learn/[slug]` (LMS workspace with Markdown, code & KaTeX LaTeX rendering, quizzes, progress tracking), `/certificates/[code]` verification page, and `/tutor` availability & booking workspace.
- **Admin CMS & CRM:** `/admin` dashboard with weighted 100% Launch Readiness Score, course builder, enquiry CRM pipeline, testimonial moderation, settings, and SEO (`sitemap.xml`, `robots.txt`, JSON-LD).

---

## 2. Priority Legend

| Tier | Meaning |
|---|---|
| **P0** | Must-have before accepting live international enrolments or minor learners |
| **P1** | High-impact UI/UX craft, learning engagement & conversion upgrades |
| **P2** | Extended LMS, live-classroom, billing & institutional add-ons |
| **P3** | Differentiating AI-native, interactive lab & global-scale features |

---

## 3. Part A — UI/UX Updates & Design System Enhancements

### 3.1 Theme, Typography & Motion Polish (`globals.css`, `QuantumHeroCanvas.tsx`, `MotionPrimitives.tsx`)
- **[P1] Optional Light / High-Contrast Reading Mode:** Keep the signature Quantum Cyber dark aesthetic (`#07111F`, `#101E30`, `#007FFF`, `#32D6FF`, `#8B7CFF`) for marketing and hero surfaces, while adding a **Reader Mode Toggle (Dark / Soft Paper Light / High Contrast)** inside `/learn/[slug]` and `/resources/[slug]` for long-form maths, science, and philosophy study sessions.
- **[P1] Reduced-Motion & Low-Power Canvas Fallback:** Pause/simplify `QuantumHeroCanvas` particles on `prefers-reduced-motion`, mobile low-power devices, or hidden browser tabs (`document.visibilitychange`) to protect battery and INP.
- **[P1] Distinct Visual Identity per Division:** Subtle signature accents & iconography so students immediately feel the domain shift:
  - *Intelligence & Technology:* Electric cyan / neural-grid micro-motif (`#32D6FF`)
  - *Science & Mathematics:* Cobalt / geometric-formula motif (`#4C9AFF`)
  - *Consciousness & Philosophy:* Violet / contemplative-ring motif (`#9D8CFF`)
- **[P1] Real Mentor Media & Trust Presentation:** Upgrade mentor cards & `/mentors/[slug]` with real portrait framing, 60–75s intro video modal, verifiable credential badges, and clear *"Years / Bio pending verification"* empty-state grace for Ajay Paliwal until confirmed.

### 3.2 Discovery, Catalogue & Regional Conversion UX (`/courses`, `/markets/[slug]`, `/diagnostic`)
- **[P1] Faceted Course Discovery & Quick Compare:** Add multi-filter chips (Division, Level, Audience: School/University/Pro, Format: Recorded / Live Cohort / 1-on-1, Curriculum: UK GCSE / A-Level / US AP / AU ATAR) with URL-synced query params and a side-by-side **Compare Programmes** drawer.
- **[P1] Interactive Syllabus Preview & Free Sample Lesson:** Allow prospective learners to open 1–2 unlocked sample lessons (real Markdown/LaTeX/video preview) directly from `/courses/[slug]` without registering.
- **[P1] Adaptive Diagnostic Result Experience:** Upgrade `/diagnostic` output into a visual **Learning Path Roadmap** showing recommended starting division, foundation vs accelerated track, estimated weekly hours, and one-click *"Book Free Discovery Call"* pre-filled with diagnostic summary.
- **[P1] Unified Currency + Timezone Pill:** Make the header currency (`GBP` / `USD` / `AUD` + future `INR`) and IANA timezone selector persistent across Pricing, Course Detail, Checkout, and Live Tuition with a subtle *"Prices shown in GBP · Sessions in Europe/London"* helper tooltip.
- **[P2] Global Instant Search (`Cmd+K` / `Ctrl+K`):** Search across Courses, Subjects, Lessons (public outlines), Resources, Mentors, and FAQs from anywhere.

### 3.3 Student LMS Workspace UX (`/learn/[slug]`, `/dashboard`)
- **[P1] Distraction-Free Focus Layout:** Collapsible syllabus sidebar, keyboard shortcuts (`J`/`K` next/prev lesson, `M` mark complete, `F` fullscreen), persistent reading progress bar, and automatic scroll-position resume.
- **[P1] Enhanced Code & Formula Experience:** Add syntax highlighting + copy-code button + inline *"Run in Browser"* sandbox preview (Python via Pyodide or JS/HTML playground) for coding lessons, plus interactive zoomable SVG diagrams and KaTeX equation copy.
- **[P1] Personal Study Notes & Bookmarks Drawer:** Side panel inside each lesson allowing students to save timestamped/markdown notes, bookmark key theorems or code snippets, and export study notes as PDF/Markdown.
- **[P1] Visual Learning Streak & Weekly Goal Ring:** Honest, calm progress visualisations on `/dashboard` (*hours studied, lessons completed, upcoming live session countdown, quiz mastery by topic*) — zero dark-pattern gamification.
- **[P1] Branded Certificate Gallery & Share View:** Printable high-res PDF + LinkedIn-ready Open Graph preview for `/certificates/[code]` with tamper-evident verification QR code.

### 3.4 Live Tuition Booking & Classroom UX (`/live-tuition/book`, `/tutor`)
- **[P1] Dual-Timezone Calendar Grid:** Show **Student Local Time** prominently alongside **Mentor Time** side-by-side in a weekly grid, highlighting daylight-saving transitions (UK BST/GMT, US EDT/EST, AU AEST/AEDT) so nobody misses a session.
- **[P1] Pre-Session Prep Card:** Let learners upload their current homework topic, school year/board, or coding repo link before the session so the mentor arrives prepared.
- **[P1] Tutor Command Centre Polish (`/tutor`):** Today's schedule timeline, one-click *"Start Classroom"*, session notes & next-action editor, recurring weekly availability drag-grid, blackout/holiday date picker, and student mastery overview.

### 3.5 Admin CMS & Operations UX (`/admin`)
- **[P1] Modular Multi-Route Admin Layout:** Split `AdminDashboardClient.tsx` into dedicated sidebar routes (`/admin`, `/admin/courses`, `/admin/courses/[id]/editor`, `/admin/enquiries`, `/admin/bookings`, `/admin/users`, `/admin/testimonials`, `/admin/settings`, `/admin/audit`, `/admin/analytics`).
- **[P1] Visual Split-Pane Lesson & Quiz Editor:** Live side-by-side Markdown + KaTeX + code preview with drag-and-drop module/lesson reordering, version diff/rollback viewer (leveraging existing `LessonVersion` model!), and inline Launch Readiness checklist highlighting exactly what blocks `PUBLISHED`.
- **[P1] Enquiry CRM Kanban Board:** Switchable Table / Kanban view (`NEW → CONTACTED → DISCOVERY_BOOKED → PROPOSAL → ENROLLED → LOST`) with SLA ageing indicators, follow-up reminders, and internal notes.
- **[P2] Parent / Guardian Read-Only Portal View:** Calm, safeguarding-first summary showing a minor's attendance, upcoming lessons, teacher session notes, completed modules, and consent toggles (`recordingAllowed`, `showcaseAllowed`).

### 3.6 Accessibility, Error Resilience & Responsive Polish
- **[P1] Route-Level `loading.tsx`, `error.tsx`, `not-found.tsx`:** Branded Quantum Cyber loading skeletons (especially for LMS, Admin, and Booking slot queries) and helpful recovery states.
- **[P1] WCAG 2.2 AA Audit:** Verify contrast on translucent cyan/violet pills, focus visibility over dark cards, ARIA live regions on quiz grading/slot booking, keyboard accessibility on calendar pickers, and captions/transcripts on every video lesson.
- **[P2] Dynamic Open Graph Cards (`opengraph-image.tsx`):** Custom share cards per Course, Resource article, Mentor, and Verified Certificate.

---

## 4. Part B — Extended Features & Functionalities (Add-Ons)

### 4.1 Real Production Service Integrations
- **[P0] Live Stripe Payments, Subscriptions & Webhooks:** Implement full Stripe Checkout + Billing Portal + signature-verified webhooks (`checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`, `charge.refunded`) with idempotency table, multi-currency (`GBP`, `USD`, `AUD`, optional `INR`), VAT/GST tax handling (Stripe Tax), and invoice PDFs.
- **[P0] Signed Video CDN & Transcripts:** Integrate Mux / Cloudflare Stream / BunnyCDN with short-lived signed playback URLs (preventing link sharing), adaptive HLS bitrate, playback speed control (`0.75x–2x`), picture-in-picture, timestamped resume position, WebVTT closed captions, and searchable transcripts.
- **[P0] Transactional Email & Reminders:** Wire Resend / Postmark / AWS SES for email verification, password reset, minor guardian consent **double opt-in confirmation link**, enrolment receipts, 24h & 1h live-tuition reminders (with `.ics` attachment), and weekly parent/student progress digests.
- **[P0] Two-Way Calendar Sync (Google / Outlook):** Connect mentor calendars to block busy times automatically and push confirmed 1:1 / cohort bookings directly with auto-generated video meeting links (Zoom / Google Meet / Jitsi / LiveKit).

### 4.2 Auth, Security & International Safeguarding
- **[P0] Rotating Refresh Tokens & Reuse Detection:** Upgrade `src/lib/auth.ts` from a single JWT cookie to short-lived access token + hashed rotating refresh-token table with family reuse detection, device/session management, and *"Log out all devices"*.
- **[P0] Admin & Tutor MFA (TOTP / Passkeys):** Mandatory 2FA for `ADMIN` and `TUTOR` roles who can access minor learner data or course publishing controls.
- **[P0] Full Minor Safeguarding Workflow (UK GDPR, US COPPA, AU Privacy Act):**
  - Verifiable parent email confirmation token before activating under-18 bookings or live rooms.
  - Hard-enforced recording policy: if `recordingAllowed === false`, disable cloud recording flag automatically in meeting room creation.
  - Safeguarding incident reporting button & escalated admin case log (restricted visibility, immutable audit trail).
  - Automated tutor credential/DBS verification expiry reminders inside `/admin`.
- **[P0] Redis-Backed Rate Limiting & Security Audit:** Protect `/api/auth/*`, `/api/enquiries`, `/api/diagnostic`, `/api/bookings`, and `/api/waitlist` with distributed rate limits, Turnstile/honeypot spam protection on public forms, strict CSP headers, and CI `npm audit` + secret scanning.
- **[P1] Data Export & Right-to-Erasure Tooling:** Self-service GDPR/Privacy Act data download and safe anonymised account deletion workflow.

### 4.3 Extended LMS & Assessment Engine
- **[P1] Assignments, Code Submissions & Rubric Grading:** Add `Assignment` and `Submission` models supporting file uploads (PDF/code/notebooks via S3/R2 signed URLs), tutor rubric scoring, inline annotated feedback, and resubmission cycles.
- **[P1] Question Bank & Adaptive Quizzes:** Support multiple question types (MCQ, multi-select, numeric tolerance for maths/physics, short-answer, code output), randomised pools, timed exam simulations (GCSE/AP/ATAR practice mode), detailed worked solutions, and spaced-repetition revision queues.
- **[P1] Prerequisites, Drip Scheduling & Cohort Pacing:** Unlock modules sequentially on mastery or release weekly by cohort start date.
- **[P1] Interactive In-Browser STEM & AI Labs:**
  - Embedded **Python / Data Science runner** (Pyodide WASM — zero server compute cost!) for AI, Python, and Maths courses.
  - Embedded **interactive SQL sandbox** (sql.js/SQLite WASM) for database lessons.
  - Embedded **Desmos/JSXGraph-style graphing widgets** for Algebra, Calculus, and Physics intuition.
- **[P1] Student Project Portfolio & Showcase Moderation:** Full submission workflow for learners to showcase AI/web/science projects; minors strictly gated by `GuardianConsent.showcaseAllowed` and admin moderation before appearing on `/student-projects`.
- **[P2] Verified Digital Badges & Open Badges 3.0:** Cryptographically verifiable shareable credentials linked to completed projects + mastery scores.

### 4.4 Live Classroom & Cohort Operations
- **[P1] Small-Group Cohort Management:** Track cohort seats (live remaining capacity), recurring multi-week schedules, attendance logs, shared cohort whiteboard/resources, and automated makeup-session vouchers.
- **[P1] Credits, Tuition Packs & Cancellation Policy Engine:** Sell 5-pack / 10-pack / monthly tuition credits with server-side ledger, self-service rescheduling windows (e.g., free reschedule ≥24h prior), late-cancel rules, and coupon/scholarship codes (with financial-aid request workflow).
- **[P1] Embedded Classroom / Whiteboard Integration:** Optional embedded LiveKit / Daily.co room with screen share, collaborative Excalidraw/maths whiteboard, code editor, and chat moderation logs (required for safeguarding).
- **[P2] Automated Session Recording Library:** Securely attach approved session recordings + auto-generated summaries directly to the student's and parent's booking history (only when `recordingAllowed === true`).

### 4.5 AI-Native Learning Features (Aligned to Academy Integrity Rules)
- **[P1] Socratic AI Study Companion (Course-Grounded RAG):** Context-aware tutor inside `/learn/[slug]` indexed ONLY on the academy's approved lessons, transcripts, and worked examples:
  - Uses Socratic hints instead of giving away graded quiz answers.
  - Strictly flags empirical science vs philosophical hypotheses (*Consciousness & Philosophy* integrity rule!).
  - Strict safety guardrails for minor learners (age-appropriate tone, no personal data collection, logs flagged topics for safeguarding review).
  - Never exposes LLM API keys to the browser; enforces per-student token quotas.
- **[P1] AI Quiz & Worksheet Draft Generator (Admin/Tutor):** Inside `/admin`, draft practice questions, worked solutions, and lesson summaries from approved lesson Markdown — **always human-reviewed** before publishing.
- **[P2] Personalised Revision Planner:** Generates a realistic weekly study schedule ahead of GCSE / A-Level / AP / ATAR exam dates based on completed progress and quiz weak spots.

### 4.6 Growth, Community, B2B & Institutional Add-Ons
- **[P1] Moderated Discussion & Office Hours Q&A:** Per-course threaded Q&A with tutor-verified answers, LaTeX/code support, reporting tools, and strict moderation (disabled or pre-moderated for under-13 cohorts).
- **[P1] Newsletter, Resource Lead Magnets & Drip Sequences:** Connect `/api/waitlist` and `/resources` downloads (formula sheets, AI prompt engineering checklists, critical-thinking guides) to segmented email nurture tracks.
- **[P2] Schools / Corporate Team Licensing (B2B):** Multi-seat organisation accounts, purchase-order invoicing, assigned cohort dashboards, HR/school-lead progress reports, and SSO (SAML/OIDC / Google Workspace).
- **[P2] Affiliate / Referral & Ambassador Programme:** Trackable referral links with delayed payout/credit controls after refund window closes.
- **[P2] Multi-Mentor Marketplace Scaling:** Mentor onboarding workflow, revenue-share ledger, payout reports, automated student-to-mentor matching, and tutor performance KPIs.

### 4.7 Analytics, Observability, Database & DevOps
- **[P1] Executive Analytics Dashboard:** Conversion funnel (Visit → Diagnostic → Resource/Sample → Enquiry/Checkout → Enrolment → Completion), cohort retention, MRR/ARPU by market (`UK`/`US`/`AU`), live-tuition utilisation per mentor, and course completion drop-off heatmap.
- **[P1] Automated Testing & CI/CD:** GitHub Actions pipeline running `typecheck`, `lint`, `build`, unit tests (timezone/DST slot generation, readiness score calculation, guardian consent gating, payment webhooks), Playwright E2E flows across desktop + mobile, and PostgreSQL migration verification.
- **[P1] Observability & Error Tracking:** Structured logs with correlation IDs, Sentry, OpenTelemetry tracing, uptime monitors against `/api/health`, and automated alert routing for webhook failures or failed reminder emails.
- **[P2] Full-Text Search Engine & Object Storage:** Move file uploads (project assets, worksheets, homework, mentor portraits) to S3 / Cloudflare R2 / Azure Blob with antivirus scanning on user uploads; use PostgreSQL FTS / `pgvector` or Meilisearch for sub-50ms search.

---

## 5. Recommended Phased Roadmap

| Phase | Focus | Key Deliverables | Est. Effort | Gate / Dependency |
|---|---|---|---|---|
| **Phase 1 — Live Launch Hardening** | P0 payments, video, email & safeguarding | Stripe live + webhooks + tax, Mux/Cloudflare signed video, Resend transactional email, double opt-in guardian consent, rotating refresh tokens, Admin/Tutor MFA, Redis rate limit, Playwright CI | 3–4 weeks | Legal review (UK GDPR/COPPA/AU), Stripe account, video CDN keys |
| **Phase 2 — Learning Craft & Conversion** | P1 LMS & booking UX | Reader theme toggle, collapsible LMS + notes/bookmarks, Python/SQL WASM labs, dual-timezone calendar, Google/Outlook sync, free sample lessons, real mentor videos & portraits, assignments/rubrics | 3–4 weeks | Recorded pilot lessons, confirmed mentor schedules & bios |
| **Phase 3 — Cohort, Parent & Ops Scale** | P1–P2 operations | Split `/admin` sidebar + split-pane versioned editor, CRM Kanban, tuition credit packs & rescheduling rules, Parent read-only portal, cohort attendance, verified reviews, certificate QR PDF | 3–4 weeks | First paying student & school cohorts |
| **Phase 4 — AI Tutor & Institutional B2B** | P2–P3 differentiation | Course-grounded Socratic AI study companion, AI draft quiz generator, schools/corporate multi-seat licensing & SSO, Open Badges 3.0, live classroom whiteboard integration | 4–6 weeks | Content corpus & safety evaluation suite |

---

## 6. Measurable Success Criteria

- **Conversion & Revenue:** Diagnostic → Enquiry/Trial conversion, Course detail → Sample lesson → Enrolment rate, Tuition renewal/pack re-purchase rate by market (`UK`/`US`/`AU`).
- **Learning Outcomes:** Course completion rate, quiz mastery progression, assignment turnaround SLA, and live session attendance rate (`>90%`).
- **Safeguarding & Trust:** 100% verified guardian consent prior to any under-18 live booking or showcase post; zero unmoderated reviews or placeholder claims live in production; 100% webhook idempotency.
- **Technical Quality:** Core Web Vitals green (LCP ≤ 2.5s, CLS < 0.1, INP < 200ms), WCAG 2.2 AA compliance across Reader & Dark modes, and zero critical/high CI security findings.

---

*Companion docs: see [PRD_SUMMARY.md](./PRD_SUMMARY.md), [DATABASE_MIGRATION.md](./DATABASE_MIGRATION.md), and [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md).*
