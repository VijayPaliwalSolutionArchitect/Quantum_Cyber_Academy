# Production Launch Checklist — Quantum Cyber Academy

Before opening the platform to paying international learners, complete each item below:

## 1. Infrastructure & Database
- [ ] Switch `prisma/schema.prisma` `provider` from `"sqlite"` to `"postgresql"` (see `docs/DATABASE_MIGRATION.md`)
- [ ] Provision managed PostgreSQL (Supabase, Neon, Railway, Azure or AWS RDS) and run `npx prisma migrate deploy`
- [ ] Set a strong random 64-char `JWT_SECRET` in production environment variables
- [ ] Rotate or remove all local demo accounts (`Quantum@2026!`)
- [ ] Configure final custom domain & update `APP_URL`

## 2. External Service Adapters
- [ ] **Payments**: Set `PAYMENT_PROVIDER="stripe"`, `STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET` (wire webhook verification in `src/lib/payments.ts`)
- [ ] **Video CDN**: Plug in Mux / Cloudflare Stream / BunnyCDN signed playback URLs inside LMS lessons
- [ ] **Transactional Email**: Set `EMAIL_PROVIDER="resend"` (or SMTP) and wire `RESEND_API_KEY` for verification, password recovery, receipts & booking reminders

## 3. Content, Brand & Integrity
- [ ] Confirm final GBP, USD & AUD pricing and regional tax rules (replace `draft` pricing labels)
- [ ] Upload real mentor portraits & recorded 60–75s intro videos for Vijay Paliwal & Ajay Paliwal
- [ ] Confirm & add verified qualifications / years for Ajay Paliwal's profile
- [ ] Replace placeholder mentor availability windows (`isSample: true`) with real teaching schedules
- [ ] Record authentic course videos, transcripts and worksheets before promoting courses from `DRAFT` / `UPCOMING` to `PUBLISHED`

## 4. Legal & Minor Safeguarding
- [ ] Have qualified legal counsel review `/safeguarding`, `/privacy`, and `/terms` for UK GDPR, US COPPA and Australian Privacy Act compliance before accepting live bookings from under-18 learners
- [ ] Verify DBS / background checks and safeguarding escalation contacts for tutors teaching school students
