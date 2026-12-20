## Summary
<!-- Briefly describe what this PR adds, fixes, or refactors -->

## Scope / Status Tag
- [ ] `[LIVE LOCAL]` — Works end-to-end against local `data/SQLite.db`
- [ ] `[ADAPTER READY]` — Clean interface ready for production provider keys / Postgres
- [ ] `[LEGAL GATE]` — Requires counsel / CA / safeguarding sign-off before commercial activation
- [ ] Docs / Tests / Visual assets only

## Quality & Integrity Checklist
- [ ] `npm run typecheck` passes (0 errors)
- [ ] `npm run lint` passes (0 warnings/errors)
- [ ] `npm test` passes (`tests/core.test.ts` + `tests/v3.test.ts`)
- [ ] `npx next build` passes cleanly
- [ ] No `.env`, `data/*.db*`, or real learner PII committed
- [ ] No fabricated testimonials, guaranteed-grade claims, or unverified accreditation statements
- [ ] No biometric emotion recognition / attention scoring introduced (EU AI Act Art 5)
- [ ] Safeguarding & minor-marketing suppression preserved
- [ ] Updated relevant docs (`README.md`, `CHANGELOG.md`, `docs/`) if user-facing behavior changed
