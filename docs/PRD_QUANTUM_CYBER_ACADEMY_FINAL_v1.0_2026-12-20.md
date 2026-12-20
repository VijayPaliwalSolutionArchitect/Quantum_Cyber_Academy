# Quantum Cyber Academy — Final Product Requirements Document (PRD)

| Field | Value |
|---|---|
| **Document ID** | `QCA-PRD-FINAL-v1.0-2026-12-20` |
| **Taxonomy** | `Product / Engineering / QA Specification` |
| **Date** | `2026-12-20` |
| **Status** | `Implemented MVP + Extended Platform Upgrade (Ready for Full Review & QA)` |
| **Repository** | `https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy` (`main`) |
| **Latest Code Commit** | `90363cc` |
| **Brand Name** | **Quantum Cyber Academy** |
| **Tagline** | *Think Deeper. Learn Smarter. Build the Future.* |
| **Operator Relationship** | Independent academy, operated by **SHIVAM ITCS** |
| **Companion Docs** | [PRD_SUMMARY.md](./PRD_SUMMARY.md) · [UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md](./UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md) · [DATABASE_MIGRATION.md](./DATABASE_MIGRATION.md) · [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) |

---

## 1. Executive Summary & Locked Product Direction

**Quantum Cyber Academy** is an international, multi-disciplinary digital learning platform unifying **self-paced recorded courses** and **live tuition** (1-on-1 mentoring and small-group cohorts) under a single learner account.

### 1.1 Approved Strategic Decisions (Locked)
- **Brand:** Quantum Cyber Academy (independent education brand, transparently operated by **SHIVAM ITCS**).
- **Delivery Model:** Hybrid — **Recorded Courses** + **Live Tuition** (1-on-1 & small-group cohorts).
- **Target Audiences:** Distinct discovery and onboarding paths for **School Students (Ages 10–17)**, **University Students**, and **Working Professionals**.
- **Primary Markets:** United Kingdom (`GBP £`, `Europe/London`), United States (`USD $`, `ET/CT/PT`), Australia (`AUD A$`, `AEST/AEDT/AWST`), plus indicative **`INR ₹`** switcher support.
- **Core Mentors:**
  - **Vijay Paliwal** — Principal AI & IT Architect *(20+ years experience verified in PRD)*.
  - **Ajay Paliwal** — CTO & Software Engineering Mentor *(unverified years/certifications intentionally omitted until confirmed)*.
- **Three Learning Divisions:**
  1. **Intelligence & Technology** — AI, Generative AI, LLMs, RAG, AI Agents, Python, Full-Stack Web, C#/.NET, SQL, Cloud/DevOps, Cybersecurity, Digital Literacy.
  2. **Science & Mathematics** — Mathematics, Physics, Chemistry, Biology & General Science (School Classes 5–10 + UK KS2/KS3/GCSE/A-Level, US Middle/High/AP, AU Years 5–10/HSC/VCE/ATAR).
  3. **Consciousness & Philosophy** — Logic, Critical Thinking, Philosophy of Mind, Scientific Method & Rational Self-Inquiry.

### 1.2 Non-Negotiable Integrity & Safeguarding Rules
1. **Zero Fabricated Social Proof:** No fake reviews, stock testimonials, inflated enrolment counts, or fabricated ratings. Public testimonials require `consentRecorded = true`, `isVerified = true`, and `status = APPROVED`.
2. **Honest Curriculum & Brand Claims:** No claimed exam-board accreditation unless formally established. Draft pricing is clearly labelled as draft.
3. **Science vs. Philosophy Boundary:** *Consciousness & Philosophy* explicitly distinguishes empirical scientific findings, testable hypotheses, and open philosophical arguments (enforced both in copy and inside the Socratic AI companion).
4. **Under-18 Safeguarding:** Learners in `AGE_10_13` or `AGE_14_17` cannot register without parent/guardian name, email, and recorded consent. Under-13 Q&A posts enter a pre-moderated `PENDING` queue. Sensitive safety terms entered into the Socratic AI auto-log a restricted `SafeguardingIncident`.

---

## 2. Technology Stack & Architecture

| Layer | Implementation |
|---|---|
| **Framework** | Next.js `15.5.x` (App Router, TypeScript strict mode, React 19) |
| **Styling & Motion** | Tailwind CSS `3.4`, Framer Motion, custom Quantum Cyber dark design tokens, CSS Reader Modes (`dark` / `paper` / `contrast`) |
| **Content Rendering** | `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex` |
| **Database & ORM** | Prisma ORM `6.19.x` — local **`data/SQLite.db`** (gitignored) → **PostgreSQL-ready** (`provider` + `DATABASE_URL` swap) |
| **Auth & Security** | `jose` HTTP-only JWT cookie (`qca_session`), `bcryptjs` hashing, RBAC (`STUDENT`, `TUTOR`, `ADMIN`), Zod validation, sliding-window rate limiter (`src/lib/rateLimit.ts`), pure Node crypto RFC 6238 TOTP MFA helper (`src/lib/totp.ts`) |
| **CI/CD & Testing** | Node built-in test runner (`tsx --test tests/core.test.ts`), ESLint, `tsc --noEmit`, GitHub Actions (`.github/workflows/ci.yml`) |
| **Counts (Verified)** | **35 page routes** · **38 API route handlers** · **47 Prisma models** · **78 total build routes** (incl. SSG markets, metadata & assets) |

---

## 3. Roles & Permissions (RBAC Matrix)

| Capability | Public | Student (18+) | Minor (<18) | Parent / Guardian | Tutor | Admin |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Browse site, catalogue, markets, resources, labs, diagnostic | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Global `Cmd+K` search & programme compare | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Register w/ mandatory guardian consent | — | — | ✅ | — | — | — |
| Enrol (checkout), book live tuition, buy credit packs | Login req. | ✅ | ✅* | — | ✅ | ✅ |
| Access `/dashboard`, `/learn/[slug]`, notes, quizzes, AI tutor | — | ✅ | ✅ | Read-only `/parent` | ✅ | ✅ |
| Post course Q&A | — | Immediate | Pre-mod (<13) | — | Immediate | Immediate |
| Export personal data JSON (GDPR) | — | ✅ | ✅ | — | ✅ | ✅ |
| Toggle `recordingAllowed` / `showcaseAllowed` | — | — | — | ✅ (`/parent`) | — | — |
| Report safeguarding concern (`/api/safeguarding/report`) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Manage availability, meeting URLs, session feedback (`/tutor`) | — | — | — | — | ✅ | ✅ |
| Course builder, Readiness gate, Split-pane editor (`/admin/editor`) | — | — | — | — | Editor only | ✅ |
| CRM Kanban, orders, testimonials, safeguarding log, banner CMS | — | — | — | — | — | ✅ |

*\*Under-18 accounts require recorded guardian consent; production launch also enforces double opt-in confirmation token (`/safeguarding/confirm`).*

---

## 4. Design System, Accessibility & Reader Modes

- **Core Tokens (`tailwind.config.ts`, `src/app/globals.css`):** Deep navy `#07111F`, Surface `#101E30`, Quantum Blue `#007FFF`, Cyan `#32D6FF`, Violet `#8B7CFF`, Amber `#FFBD59`, Green `#42D6AA`, Rose `#FF6B8A`, Text `#F5F8FC`, Muted `#9CABC0`.
- **Division Signature Visual Motifs (`src/lib/divisions.ts`):**
  - *Intelligence & Technology:* Electric cyan neural-grid motif (`#32D6FF`, `.qca-motif-neural`)
  - *Science & Mathematics:* Cobalt geometric-formula motif (`#4C9AFF`, `.qca-motif-geometric`)
  - *Consciousness & Philosophy:* Violet contemplative-ring motif (`#9D8CFF`, `.qca-motif-contemplative`)
- **Reader Display Modes (`ReaderThemeToggle.tsx`):** Live toggle between **Dark**, **Soft Paper Light** (`#f6f3eb`), and **WCAG 2.2 AA High Contrast** (`#000000` / `#ffffff` / `#00ffff`) inside `/learn/[slug]` and `/resources/[slug]`.
- **Motion Choreography & Low-Power Fallback:** `ScrollProgressBar`, `Reveal`, `StaggerGroup/StaggerItem`, `SpotlightCard` (cursor-tracking radial glow), `QuantumPulseBadge`, and `QuantumHeroCanvas` with automatic **`prefers-reduced-motion`**, **`document.visibilitychange`** pause, and mobile low-power particle scaling.
- **Global Instant Search (`CommandPalette.tsx`):** `Cmd+K` / `Ctrl+K` (or header search button) searches Courses, Divisions, Mentors, Resources, Labs, Diagnostic, Parent Portal, and B2B Licensing.
- **Unified Currency + Timezone Pill:** Header dropdown supports `GBP £`, `USD $`, `AUD A$`, and indicative `INR ₹`, persisted in `localStorage` via `PreferencesProvider` with tooltip displaying active currency and detected IANA timezone.
- **Resilience Routes:** Branded `src/app/loading.tsx`, `src/app/error.tsx`, and `src/app/not-found.tsx`.

---

## 5. Complete Functional Inventory — All 35 Page Routes

### 5.1 Public Brand & Trust Experience
| Route | Key Features & Functionality |
|---|---|
| `/` | 14-section Framer Motion homepage: Announcement strip (DB-driven, dismissible), sticky glass nav, Hero w/ interactive `QuantumHeroCanvas`, Trust strip, 3-Division Subject Universe, animated Audience Pathways (School/University/Professional), Flagship Programmes, Learn Your Way, Mentor Showcase w/ intro video script modal, 4-stage Methodology, Verified-Only Integrity section, Learning Resources, Knowledge FAQ accordion, Final CTA & multi-column Footer (`SHIVAM ITCS` disclosure). Includes `EducationalOrganization` + `FAQPage` JSON-LD. |
| `/about` | Teaching philosophy (First Principles, Evidence & Reasoning, Learning by Building), mentor quote, SHIVAM ITCS relationship, Integrity Pledge. |
| `/mentors` | Side-by-side profiles for Vijay Paliwal & Ajay Paliwal, verified experience badges (none invented for Ajay), specialisations, intro script modals. |
| `/mentors/[slug]` | Full biography, philosophy quote, specialisations, sample weekly availability windows, intro video script, courses led, `Person` JSON-LD. |
| `/pricing` | Multi-currency switcher across Pricing Models matrix, Flagship Programme draft fees, Featured Live Tuition table, **Tuition Credit Packs** (5-pack & 10-pack from DB), corporate B2B CTA. |
| `/student-projects` | Honest launch-state showcase displaying only verified, consented projects and testimonials (`isVerified = true`, `status = PUBLISHED/APPROVED`). |
| `/contact` | Zod-validated Enquiry CRM form (country, subject, format, level, intended start, message, consent) persisted directly to `Enquiry` (`stage = NEW`). |
| `/safeguarding` | Draft minor safeguarding policy covering ages 10–13, 14–17, recording permissions, communication boundaries & showcase consent. |
| `/safeguarding/confirm` | Double opt-in guardian email confirmation endpoint (`/safeguarding/confirm?token=...`) updating `GuardianConsent.doubleOptInStatus = CONFIRMED`. |
| `/privacy` | Draft UK GDPR / COPPA / AU Privacy Act overview. |
| `/terms` | Draft personal learning licence & academic non-affiliation disclosure. |

### 5.2 Discovery, Courses, Regional Markets, Resources & Interactive Labs
| Route | Key Features & Functionality |
|---|---|
| `/subjects` | Directory of all 3 learning divisions & 9 subjects linking to filtered catalogue views. |
| `/subjects/[slug]` | Bespoke division landing page with **signature visual motif**, subject chips, division courses grid & matching live tuition offerings. |
| `/courses` | Multi-facet catalogue: live search, division tabs, subject, audience, level, status (`PUBLISHED`/`UPCOMING`), UK/US/AU curriculum, currency-aware sort, and floating **Programme Comparison Tray & Side-by-Side Modal (up to 3 courses)**. |
| `/courses/[slug]` | Breadcrumbs, flagship/status badges, curriculum tags, preview video slot, **Curriculum Accordion with unlocked Free Preview lesson modal (KaTeX + code)**, practical projects, prerequisites, verified reviews (honest empty state), FAQs, sticky regional fee box → `/checkout/[slug]`, or **Waitlist Signup form** (`UPCOMING` courses). Includes `Course` + `BreadcrumbList` JSON-LD. |
| `/markets/[slug]` | Pre-rendered SSG regional pages: `uk-gcse-mathematics`, `uk-alevel-physics`, `us-ap-mathematics`, `au-hsc-mathematics`. Localized terminology, local currency override, timezone info, non-affiliation note, matching courses & FAQs. |
| `/resources` | Learning Resources hub filterable by content pillar (`LEARN`, `UNDERSTAND`, `BUILD`, `EXPLORE`). |
| `/resources/[slug]` | Full article view inside **`ArticleReaderShell` (Dark / Soft Paper / High Contrast toggle)** with KaTeX math, authorship/review metadata & `Article` JSON-LD. |
| `/diagnostic` | Free 5-track interactive readiness quiz (`AI`, `PROGRAMMING`, `MATHEMATICS`, `PHYSICS`, `CHEMISTRY`) — no forced email gate! Produces **Visual Learning Path Roadmap** (track, weekly hours, weak areas, recommended courses, Discovery Call & Lab links) + optional email save. |
| `/labs` | **Interactive In-Browser STEM & AI Labs** (4 tabs): (1) SVG **Maths & Physics Kinematics Grapher** (`quadratic`, `sine`, `kinematics` w/ live sliders), (2) Read-only **SQL Academy Sandbox** (instant offline `SELECT`/`WHERE`/`ORDER BY`), (3) Sandboxed **HTML/JS Live Runner** (`iframe sandbox="allow-scripts"`), (4) **Python WASM Lab** (Pyodide loader hook + offline snippet fallback). |
| `/b2b` | Schools, Universities & Corporate multi-seat licensing overview + request form saving to `B2BOrganisation`. |

### 5.3 Auth, Commerce & Live Tuition Booking
| Route | Key Features & Functionality |
|---|---|
| `/login` | Sign in form + local dev quick-fill demo pills (Student, Mentor Vijay, Admin). Smart role-based redirect (`/dashboard`, `/tutor`, `/admin`). |
| `/register` | Dual pathway: **Adult/University (18+)** vs. **School Learner (<18)** enforcing mandatory guardian name, email, and safeguarding consent checkbox. |
| `/forgot-password` | Generates DB `resetToken` + expiry (`1h`) via console/Resend email adapter stub. |
| `/checkout/[slug]` | Server-priced sandbox checkout (`PaymentProvider` adapter) creating `Order`, `OrderItem`, `PaymentTransaction`, activating `Enrolment` & sending `Notification`. |
| `/orders/[id]` | Printable/PDF order receipt with transaction ref, direct link to `/learn/[slug]` or `.ics` download for bookings. |
| `/live-tuition` | Browse all 8 live tuition offerings & 3 small-group cohort batches with regional draft pricing. |
| `/live-tuition/book` | 3-step Framer Motion booking wizard: (1) Offering, Mentor & Format (`1:1`/`GROUP`) → (2) **Dual-Timezone Calendar & DST-aware slot cues** (live DB availability & conflict filtering) → (3) Learning Objective & Sandbox Checkout → Confirmation + `.ics` download. |

### 5.4 Authenticated Portals (Student, LMS, Parent, Tutor, Admin)
| Route | Auth Guard | Key Features & Functionality |
|---|---|---|
| `/dashboard` | `STUDENT+` | Sidebar tabs: **Overview** (progress ring, Continue Learning, Next Live Session w/ `.ics` & meeting link, Notifications), **My Courses**, **Live Sessions** (w/ mentor feedback), **Certificates**, **Receipts**, **Settings** (profile, currency, timezone, recorded guardian badge, **GDPR JSON Data Export**). |
| `/learn/[slug]` | Enrolled / `TUTOR` / `ADMIN` | Distraction-free LMS workspace: collapsible syllabus sidebar, **Focus Mode** (`F`), keyboard shortcuts (`J`/`K` next/prev, `M` mark complete), **Reader Mode Toggle**, signed-CDN-ready video player slot + transcript toggle, Markdown + Code + KaTeX lessons, auto-graded **Quiz Runner**, automatic **Certificate issuance at 100%**, plus 4-tab Study Drawer: **Notes & Bookmarks** (`.md` export), **Socratic AI Study Companion**, **Moderated Course Q&A**, **Assignments & Submissions**. |
| `/certificates/[code]` | Public lookup | Printable credential card displaying recipient, course, lead mentor, issued date, verification ID, and **deterministic inline SVG QR verification fingerprint**. |
| `/parent` | Public/Linked User | Calm read-only progress & session overview, live **`recordingAllowed`** & **`showcaseAllowed`** consent toggles (for minor accounts), and immutable **Safeguarding Concern Reporter**. |
| `/tutor` | `TUTOR` / `ADMIN` | Live session queue, meeting link updater, attendance marking, **Post-Session Feedback publisher** (notifies student immediately), and **Recurring Weekly Availability Manager** (add/delete windows). |
| `/admin` | `ADMIN` only | Multi-tab ops portal: **Overview** (KPIs, sandbox revenue by currency, recent audit logs), **Courses & PRD §9.1 Weighted 100% Launch Readiness Score** (draft creator, expandable 8-criterion rubric, publish blockers enforced!), **Enquiry CRM Kanban & List toggle** (6 pipeline stages), **Orders**, **Testimonial Moderation** (blocks approval without consent), **Safeguarding Case Log**, **B2B Requests**, **Live Banner CMS**, and **Audit Log**. |
| `/admin/editor` | `ADMIN` / `TUTOR` | **Split-Pane Live Markdown + KaTeX Lesson Studio** with `LessonVersion` snapshots, load-snapshot rollback, and **human-reviewed AI Draft Quiz Generator**. |

### 5.5 SEO & Metadata Routes
- `/sitemap.xml` (`src/app/sitemap.ts`) — Dynamic XML sitemap covering static routes, `/labs`, `/b2b`, `/parent`, 4 SSG market pages, all divisions, published/upcoming courses, mentors, and articles.
- `/robots.txt` (`src/app/robots.ts`) — Allows crawling of public content; disallows `/api/`, `/admin/`, `/dashboard/`, `/tutor/`, `/learn/`.

---

## 6. Complete API Contract Inventory — All 38 Endpoints

| Method(s) | Route | Auth / Guard | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | Public | DB connectivity health check (`SELECT 1`) |
| `GET` | `/api/search?q=` | Public | Global instant search across courses, divisions, mentors, articles & tools |
| `POST` | `/api/enquiries` | Public | Zod-validated contact form → `Enquiry` (`NEW`) + `AuditLog` |
| `POST` | `/api/waitlist` | Public | Upsert course waitlist entry (`WaitlistEntry`) |
| `POST` | `/api/diagnostic` | Public | Save diagnostic readiness attempt (`DiagnosticSubmission`) |
| `POST` | `/api/b2b` | Public (RL) | Create school/corporate multi-seat request (`B2BOrganisation`) |
| `POST` | `/api/safeguarding/report` | Public (RL) | Log immutable safeguarding concern (`SafeguardingIncident`) |
| `POST` | `/api/webhooks/stripe` | Sig check | Idempotent Stripe webhook receiver (`WebhookEvent`) |
| `POST` | `/api/auth/register` | Public | Create user (+ mandatory `GuardianConsent` if `<18`) |
| `POST` | `/api/auth/login` | Public | Verify password & set `qca_session` HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clear session cookie |
| `GET` | `/api/auth/me` | Session | Return current authenticated user profile |
| `POST` | `/api/auth/forgot` | Public | Generate DB password reset token (console/Resend stub) |
| `PATCH` | `/api/account/profile` | Auth (`401`) | Update name, country, timezone, currency |
| `GET` | `/api/account/export` | Auth (`401`) | Self-service UK GDPR / Privacy Act JSON export download |
| `POST` | `/api/notifications/read` | Auth (`401`) | Mark single or all notifications read |
| `POST` | `/api/orders/checkout` | Auth (`401`) | Server-priced course purchase via `PaymentProvider` + `Enrolment` |
| `POST` | `/api/credits/purchase` | Auth (`401`) | Purchase 5-pack / 10-pack tuition credits (`CreditTransaction`) |
| `GET` | `/api/tuition/slots` | Public | Compute conflict-free UTC open slots for mentor/date/duration |
| `POST` | `/api/bookings` | Auth (`401`) | Conflict-checked live booking + sandbox payment + notifications |
| `GET` | `/api/bookings/[id]/ics` | Owner/Admin | Download RFC 5545 `.ics` calendar invite |
| `PATCH` | `/api/parent/consent` | Auth (`401`) | Toggle `recordingAllowed` & `showcaseAllowed` |
| `POST` | `/api/learn/progress` | Auth (`401`) | Mark lesson complete, track resume, auto-issue `Certificate` at 100% |
| `POST` | `/api/learn/quiz` | Auth (`401`) | Server-side auto-grade quiz + save `QuizAttempt` |
| `GET/POST/DELETE` | `/api/learn/notes` | Auth (`401`) | Personal lesson notes & bookmarks CRUD |
| `POST` | `/api/learn/tutor-ai` | Auth (`401`, RL) | Course-grounded Socratic AI hints + safety flagging |
| `POST` | `/api/learn/assignments/submit` | Auth (`401`) | Upsert assignment brief/repo URL (`Submission`) |
| `GET/POST` | `/api/learn/qa` | Public/Auth | Moderated course Q&A (under-13 posts queued `PENDING`) |
| `POST/DELETE` | `/api/tutor/availability` | `TUTOR`/`ADMIN` | Add/delete recurring weekly mentor availability rules |
| `PATCH` | `/api/tutor/bookings/[id]` | Owner/`ADMIN` | Update meeting URL, attendance, status & publish `SessionFeedback` |
| `POST` | `/api/admin/courses` | `ADMIN` (`403`) | Create new draft course |
| `PATCH` | `/api/admin/courses/[id]` | `ADMIN` (`403`) | Update course metadata/status (enforces Readiness blockers on publish!) |
| `GET/PATCH` | `/api/admin/lessons/[id]` | `ADMIN`/`TUTOR` | Fetch/update lesson Markdown + create `LessonVersion` snapshot |
| `POST` | `/api/admin/ai-quiz-draft` | `ADMIN`/`TUTOR` | Draft MCQ questions from lesson Markdown (human review required) |
| `PATCH` | `/api/admin/enquiries/[id]` | `ADMIN` (`403`) | Move CRM Kanban stage & save notes |
| `PATCH` | `/api/admin/testimonials/[id]` | `ADMIN` (`403`) | Approve/reject testimonial (blocks approve w/o consent!) |
| `PATCH` | `/api/admin/safeguarding/[id]` | `ADMIN` (`403`) | Update safeguarding case status & admin notes |
| `PATCH` | `/api/admin/settings` | `ADMIN` (`403`) | Update live announcement strip settings |

---

## 7. Data Model Inventory — All 47 Prisma Models

Local DB: `data/SQLite.db` (`file:../data/SQLite.db`, gitignored). Portable to PostgreSQL with zero raw SQLite queries.

- **Identity, Auth & Safeguarding (5):** `User`, `RefreshSession`, `GuardianConsent`, `SafeguardingIncident`, `Notification`
- **Academic Taxonomy & Mentors (5):** `Division`, `Subject`, `MentorProfile`, `TutorAvailabilityRule`, `TutorAvailabilityOverride`
- **Courses, LMS & Assessment (13):** `Course`, `Module`, `Lesson`, `LessonVersion`, `Quiz`, `QuizQuestion`, `QuizAttempt`, `CourseResource`, `Enrolment`, `LessonProgress`, `Certificate`, `StudyNote`, `Assignment`, `Submission`, `CourseQuestion`, `CourseAnswer` *(16 models total)*
- **Live Tuition & Cohorts (4):** `TuitionOffering`, `CohortBatch`, `Booking`, `SessionFeedback`
- **Commerce & Credits (6):** `Order`, `OrderItem`, `PaymentTransaction`, `TuitionCreditPack`, `CreditTransaction`, `WebhookEvent`
- **Marketing, CRM, B2B & Ops (11):** `Testimonial`, `StudentProject`, `Article`, `DiagnosticSubmission`, `WaitlistEntry`, `Enquiry`, `CmsSetting`, `SeoMetadata`, `NewsletterSubscriber`, `B2BOrganisation`, `AuditLog`

---

## 8. Local vs. Production Cloud Integration Status

| Capability | Current Local Status | Production Activation |
|---|---|---|
| **Database** | Live local `data/SQLite.db` (seeded) | Change `provider = "postgresql"` + `DATABASE_URL` ([DATABASE_MIGRATION.md](./DATABASE_MIGRATION.md)) |
| **Payments** | Live `MockPaymentProvider` sandbox + idempotent `/api/webhooks/stripe` | Set `PAYMENT_PROVIDER=stripe`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| **Video Streaming** | Access-controlled player shell + transcript slot | Wire Mux / Cloudflare Stream / BunnyCDN signed playback tokens |
| **Email** | Console email adapter (`src/lib/email.ts`) | Set `EMAIL_PROVIDER=resend` + `RESEND_API_KEY` |
| **AI Study Companion** | Local deterministic lesson-grounded Socratic engine (zero external keys) | Optionally back with server-side LLM API + vector RAG corpus |
| **Python WASM Lab** | Graceful offline demo + Pyodide loader hook | Include Pyodide CDN script or self-hosted WASM assets |
| **TOTP MFA & Refresh Tokens** | `totp.ts` helper + `RefreshSession` model implemented & unit-tested | Wire mandatory MFA enrollment screen & token rotation middleware before live minor launch |
| **Rate Limiting** | Sliding-window in-memory limiter | Swap backend map to Redis (Upstash / ioredis) for multi-instance hosting |
| **Calendar Sync** | `.ics` invite download + DST-aware slot engine | Connect Google / Outlook OAuth for two-way busy blocking |

---

## 9. End-to-End QA & Review Testing Playbook

Run the app locally:
```bash
npm run dev
# Visit http://localhost:3000
```

**Local Demo Accounts** (password for all: **`Quantum@2026!`** — one-click quick-fill buttons on `/login`):
- Admin: `admin@quantumcyberacademy.example`
- Mentor (Vijay): `vijay@quantumcyberacademy.example`
- Mentor (Ajay): `ajay@quantumcyberacademy.example`
- Student: `student@quantumcyberacademy.example`

### Test Checklist
1. **Public Brand & Motion (`/`):**
   - [ ] Dismiss the top announcement banner; verify reload works cleanly.
   - [ ] Move mouse over `QuantumHeroCanvas` and spotlight cards; verify smooth animations and zero layout jitter.
   - [ ] Switch **Audience Pathways** tabs (`School` / `University` / `Professional`).
   - [ ] Click **Intro Script** on Vijay or Ajay's mentor card; verify modal opens cleanly.
   - [ ] Switch header currency `GBP` → `USD` → `AUD` → `INR` and verify prices update on `/pricing`, `/courses`, and `/courses/ai-engineer-programme`.
   - [ ] Press **`Ctrl+K` / `Cmd+K`**, search `python` and `labs`, verify instant navigation.
2. **Catalogue, Compare & Course Detail (`/courses`):**
   - [ ] Filter by Division, Level, Curriculum (`UK · GCSE`), and Status (`Upcoming`).
   - [ ] Click **`+ Compare`** on 2–3 courses → open floating **Compare Side-by-Side** modal.
   - [ ] Open `/courses/ai-engineer-programme` → expand Curriculum Accordion → click **Free Preview** → confirm KaTeX formula & code block render properly.
   - [ ] Open an `UPCOMING` course (e.g., `/courses/prompt-engineering-productivity`) → submit email in **Waitlist Form** → verify confirmation.
3. **Interactive Discovery & Labs:**
   - [ ] Complete `/diagnostic` (any track) without entering an email → confirm **Learning Path Roadmap**, score breakdown & explanations appear immediately.
   - [ ] Visit `/labs`: move sliders on **Maths & Physics Grapher** (`quadratic`, `sine`, `kinematics`), run a `SELECT` query in **SQL Lab**, click **Run Code** in **HTML/JS Sandbox**, check **Python WASM Lab**.
   - [ ] Open `/resources/ai-vs-generative-ai-explained` → toggle **Dark / Paper / High Contrast** reader mode.
   - [ ] Open `/markets/uk-gcse-mathematics` and `/markets/au-hsc-mathematics` → verify localized copy and currency.
4. **Enquiry CRM & B2B:**
   - [ ] Submit `/contact` enquiry → confirm success screen.
   - [ ] Submit `/b2b` multi-seat request → confirm success screen.
5. **Registration & Safeguarding (`/register`, `/parent`, `/safeguarding/confirm`):**
   - [ ] Attempt registering as **School Learner (<18)** without guardian consent → confirm server rejects (`400`).
   - [ ] Register a test `<18` account with guardian details → confirm success & open `/parent` → toggle `recordingAllowed` & `showcaseAllowed`.
   - [ ] Submit a concern in **Report a Safeguarding Concern** on `/parent`.
6. **Checkout, Receipt & Live Booking:**
   - [ ] Sign in as Student → visit `/checkout/python-programming` → complete sandbox order → verify printable `/orders/[id]` receipt.
   - [ ] Visit `/live-tuition/book` → pick offering & mentor → pick an open day (Vijay: Tue/Thu/Sat; Ajay: Mon/Wed/Fri) → switch timezone (`Europe/London` → `America/New_York` → `Australia/Sydney`) → confirm **Dual-Timezone & DST cues** update slot times → book → download **`.ics` invite**.
7. **Student LMS, Socratic AI & Certificates (`/dashboard`, `/learn/ai-engineer-programme`):**
   - [ ] Open `/dashboard` → inspect Overview, My Courses, Live Sessions, Receipts, and Settings → click **Export My Data (JSON)** and verify JSON downloads.
   - [ ] Open `/learn/ai-engineer-programme`: toggle **Focus Mode** (`F`), test **`J`/`K`/`M`** shortcuts, toggle **Dark / Paper / High Contrast** Reader Mode.
   - [ ] Open **Study Notes** drawer → save a bookmarked note → click **Export .md**.
   - [ ] Open **Socratic AI Tutor** → ask `"give me the quiz answer"` (verify refusal!) → ask about embeddings/RAG (verify cited snippet + guiding question!).
   - [ ] Open **Assignments** → submit a brief → open **Course Q&A** → post a question.
   - [ ] Take Module 1 Quiz → confirm auto-grading & explanations.
   - [ ] Mark all lessons complete → open earned `/certificates/QCA-CERT-...` → verify inline **SVG QR verification matrix** & print view.
8. **Tutor Workspace (`/tutor`):**
   - [ ] Sign in as `vijay@quantumcyberacademy.example` → open `/tutor` → add/delete a weekly availability rule → add a meeting URL to the student's booking → click **Complete & Post Feedback** → sign back in as Student and verify feedback appears on `/dashboard`.
9. **Admin Portal & Split-Pane Studio (`/admin`, `/admin/editor`):**
   - [ ] Sign in as `admin@quantumcyberacademy.example` → `/admin`.
   - [ ] Check **Overview** KPIs & revenue by currency.
   - [ ] Open **Courses** → click **Checklist** on a course to inspect PRD §9.1 weighted **100% Launch Readiness Score** → create a new draft course → try setting it straight to `PUBLISHED` (verify blocker rejects it!).
   - [ ] Open **Enquiry CRM** → switch **Kanban / List** → move your test enquiry from `NEW` → `DISCOVERY_BOOKED`.
   - [ ] Check **Safeguarding** tab (verify report from `/parent` appears!) & **B2B** tab (verify `/b2b` submission appears!).
   - [ ] Update **Banner & CMS** text → refresh `/` to verify live announcement update.
   - [ ] Click **Split-Pane Lesson Studio (`/admin/editor`)** → edit Markdown with KaTeX math → verify live preview → click **Draft Quiz (Human Review)** → **Save New Version** → verify new entry appears under **Version History**.

---

## 10. Automated Verification Snapshot (`2026-12-20`)

| Check | Result |
|---|---|
| `npm run typecheck` | **Passed — 0 errors** |
| `npm run lint` | **Passed — 0 errors, 0 warnings** |
| `npm test` (`tests/core.test.ts`) | **8/8 passed** (Readiness rubric, TOTP MFA, rate limiter, Socratic AI guardrails, draft quiz generator, `.ics` escaping, 4-currency helper) |
| `npx next build` | **Passed — 78/78 routes compiled cleanly** |
| Live HTTP Smoke (Pass #2) | **15/15 public/SEO/search routes `200 OK`** |
| RBAC Protection | `/admin` streams `NEXT_REDIRECT` with **zero data leak**; `/api/admin/ai-quiz-draft` → `403`, `/api/learn/tutor-ai` → `401`, `/api/account/export` → `401` |
| Stripe Webhook Idempotency | 1st call `{"received":true,"duplicate":false}` · 2nd identical call `{"received":true,"duplicate":true}` |

---

## 11. Next Steps Before Commercial Production Launch

Refer to [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) for the exact pre-launch sign-off list: PostgreSQL migration, live Stripe + tax keys, Mux/Cloudflare signed video CDN, Resend transactional email, real mentor portraits/videos, Ajay's verified bio/years, DBS/background checks, and legal counsel review of minor safeguarding across UK, US, and Australian jurisdictions.
