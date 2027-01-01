# Quantum Cyber Academy — Enterprise Hardening Work Orders (`2027-01-01`)

**Source:** Personal Projects — Enterprise-Grade Gap Report (`2027-01-01`)  
**Status:** Active Execution (LMS Shell → Safe for Money & Minors)  
**Priority:** Close all P0 exploitable financial, auth, secret, and minor-safeguarding gaps before any live pilot.

---

## P0 — Exploitable Security, Money & Minor-Safeguarding Gaps
- [ ] **WO-QCA-01 — Fail-Closed Secrets & Demo Password Removal**:
  - Remove hardcoded fallback JWT secrets across auth/session libraries; require `JWT_SECRET` / `AUTH_SECRET` from env in production.
  - Remove published demo admin password from login UI and docs; require env-seeded passwords or rotate immediately.
- [ ] **WO-QCA-02 — Block Unauthenticated Free Gift Cards & Repeatable Free Credits/Subscriptions**:
  - Require authenticated session + verified payment capture (or `ADMIN` role) on gift-card creation, credit top-ups, and subscription activation.
  - Reject mock payment bypass (`fail-closed`) outside explicit non-production `ALLOW_MOCK_PAYMENTS=true`.
- [ ] **WO-QCA-03 — Verify Webhook Signatures**:
  - Enforce cryptographic HMAC/signature verification on Stripe, Razorpay, and PayPal webhooks (reject unsigned requests with `400`/`401` and fail closed if webhook secret is unset).
- [ ] **WO-QCA-04 — Enforce Guardian Consent & Tutor Safeguarding Gate**:
  - Prevent minors from self-asserting or editing their own guardian consent record; require guardian-verified token + separate guardian identity/role.
  - Enforce tutor safeguarding verification inside the live-tuition booking route before confirming any booking for minors.
- [ ] **WO-QCA-05 — Cryptographically Random Tokens**:
  - Replace any predictable tokens (`Math.random()`, `Date.now()`) with `crypto.randomBytes()` / `crypto.randomUUID()`.

## P1 — Content Depth, Auth & Postgres Production
- [ ] Build one flagship course to full video/assignment depth before scaling the remaining catalog.
- [ ] Wire transactional email, MFA + session revocation, strict RBAC separation, and DPDP compliance (analytics off for minors).
- [ ] Migrate cleanly to PostgreSQL with Prisma migrations and CI integration tests.

## P2 — Enterprise & Legal
- [ ] Tenant isolation / SSO, automated backups & DR drills, third-party pen test, and legal counsel sign-off for minors.
