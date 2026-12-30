# Quantum Cyber Academy — Site Architecture & Sitemap

- **Brand:** Quantum Cyber Academy — *Think Deeper. Learn Smarter. Build the Future.*
- **Operator:** SHIVAM ITCS
- **Themes:** `Azure` (default) & `Amber` (symmetrical dual-theme tokens)
- **Framework:** Next.js 15 App Router · Tailwind CSS · Framer Motion · Three.js · Prisma ORM

## 1. Sitemap (52 Pages Across 3 Symmetrical Tiers)

### Tier 1 — Homepage
- [x] `/` — Interactive 3D Three.js hero, dual-theme switcher, divisions, audience pathways, flagships, methods, mentors, trust, FAQ.

### Tier 2 — Major Pages (`MajorPageShell`)
- [x] `/courses`, `/subjects`, `/live-tuition`, `/mentors`, `/resources`, `/labs`, `/quantum-lab`, `/pricing`, `/plans`, `/about`, `/contact`, `/diagnostic`, `/mock-exams`, `/b2b`, `/outcomes`, `/status`, `/today`, `/practice`, `/review`, `/parent`, `/dashboard`, `/tutor`, `/student-projects`, `/gift-cards`

### Tier 3 — Internal Sub-Pages (`SubPageShell` & `AdminDrawerShell`)
- [x] `/courses/[slug]`, `/subjects/[slug]`, `/mentors/[slug]`, `/resources/[slug]`, `/markets/[slug]`, `/learn/[slug]`, `/classroom/[bookingId]`, `/checkout/[slug]`, `/orders/[id]`, `/certificates/[code]`, `/credentials/verify/[id]`, `/accommodations`, `/accessibility`, `/safeguarding`, `/safeguarding/confirm`, `/privacy`, `/privacy/vendors`, `/terms`, `/tutor/apply`, `/login`, `/register`, `/forgot-password`, `/admin`, `/admin/editor`, `/admin/international`, `/admin/v3`

## 2. Roadmap
- [x] Full 3-tier symmetry audit & token unification across Azure & Amber
- [x] Eliminate all hardcoded `slate-*`, `surface-*`, `brand-*`, and raw navy hex drift
- [ ] Optional future: Sync live Stitch screenshots back from Canvas project
