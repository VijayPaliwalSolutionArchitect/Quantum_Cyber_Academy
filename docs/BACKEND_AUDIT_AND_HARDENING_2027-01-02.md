# Quantum Cyber Academy — Backend Audit & Production Hardening (`2027-01-02`)

**Scope:** `src/lib/**`, `src/app/api/**`, `prisma/schema.prisma`  
**Status:** 10 New Issues Identified (Beyond Commit `84f55d8`) · 3 Resolved in This Pass · 7 Queued  
**Taxonomy:** `docs/BACKEND_AUDIT_AND_HARDENING_2027-01-02.md` (companion to `ENTERPRISE_HARDENING_WORK_ORDERS_2027-01-01.md` & `DATABASE_MIGRATION.md`)

---

## Executive Summary

| ID | Severity | Category | Status | Location |
| --- | --- | --- | --- | --- |
| `QCA-01` | P0 | Free Subscription / Credits Bypass | Open (Urgent) | `src/app/api/plans/subscribe/route.ts:11-47` |
| `QCA-02` | P0 | Stripe PaymentIntent Lifecycle | Open (Urgent) | `src/lib/payments.ts`, `orders/checkout`, `webhooks/stripe` |
| `QCA-03` | P0 | Minor Safeguarding Gate Bypass | Open (Urgent) | `src/app/api/bookings/route.ts:33-79`, `src/lib/slots.ts:38` |
| `QCA-04` | P0 | Unverified Razorpay/PayPal Webhooks | **Razorpay Fixed** / PayPal Open | `src/app/api/webhooks/razorpay/route.ts`, `paypal/route.ts` |
| `QCA-05` | P1 | Auth MFA, Rate Limits & CSPRNG | **`generateCode` Fixed** / MFA Open | `src/lib/utils.ts:62`, `src/app/api/auth/*` |
| `QCA-06` | P1 | Hardcoded VC Signing Key Fallback | **Fixed** | `src/lib/credentials.ts:8` |
| `QCA-07` | P1 | Quiz Answer Leak & Cert Bypass | Open | `src/app/api/learn/quiz/route.ts`, `progress/route.ts` |
| `QCA-08` | P1 | Course Q&A Privacy & Safety | Open | `src/app/api/learn/qa/route.ts:9-62` |
| `QCA-09` | P1 | Lesson Edit & Consent IDOR | Open | `src/app/api/admin/lessons/[id]/route.ts`, `parent/consent/route.ts` |
| `QCA-10` | P1 | DSAR Gaps & Missing User FKs | Open | `src/app/api/account/dsar/route.ts`, `export/route.ts`, `schema.prisma` |

---

## Detailed Findings & Remediation

### `QCA-01` · P0 · Free Active Subscriptions & Live Credits Minting
- `POST /api/plans/subscribe` activates `UserSubscription` and credits `plan.liveCredits` without charging or verifying payment.
- **Fix Plan:** Charge via `getPaymentProvider()`, create `PENDING` Order/Subscription in `$transaction`, and grant credits only on confirmed capture.

### `QCA-02` · P0 · Stripe PaymentIntent Async Fulfillment Incomplete
- `StripePaymentProvider.charge()` creates an unconfirmed PaymentIntent (`requires_payment_method`), causing `orders/checkout` and `bookings` to return `402` instead of returning `clientSecret`. `/api/webhooks/stripe` logs the event without updating `Order`, `Enrolment`, or `Booking`.
- **Fix Plan:** Return `clientSecret` for `PENDING` orders/bookings, short-circuit `amountMinor === 0`, and fulfill `payment_intent.succeeded` atomically in `/api/webhooks/stripe`.

### `QCA-03` · P0 · Minor Safeguarding Gate Bypass When `guardianLink` Is Missing
- `bookings/route.ts` only checks guardian verification and tutor `SAFEGUARDING` training inside `if (guardianLink)`. Minors registered via `/api/auth/register` only have `GuardianConsent`, so they bypass the gate. `src/lib/slots.ts` also ignores partial-day `isBlocked` overrides.
- **Fix Plan:** Check `isMinor = user.ageGroup === "AGE_10_13" || user.ageGroup === "AGE_14_17"` directly and fail closed unless both `VERIFIED` `GuardianLink` and active tutor `SAFEGUARDING` training exist.

### `QCA-04` · P0 · Razorpay & PayPal Webhook Forgery
- **Razorpay Fixed:** Added fail-closed HMAC-SHA256 verification (`crypto.timingSafeEqual`) using `RAZORPAY_WEBHOOK_SECRET` / vault `RAZORPAY_KEY_SECRET`, SHA-256 fallback eventId, and `P2002` idempotency guard.
- **Remaining:** Implement PayPal transmission signature verification in `src/app/api/webhooks/paypal/route.ts` and order fulfillment.

### `QCA-05` · P1 · `Math.random()` Token Generation & Missing Login MFA/Rate Limit
- **Fixed:** Replaced `Math.random()` in `generateCode()` (`src/lib/utils.ts`) with `crypto.randomBytes(6).toString("hex").toUpperCase()`.
- **Remaining:** Enforce `verifyTotpCode()` in `auth/login`, add `checkRateLimit()` on auth routes, add `/api/auth/reset`, and revoke `RefreshSession` on logout.

### `QCA-06` · P1 · Hardcoded `VerifiableCredential` Signing Key Fallback
- **Fixed:** `getSigningKey()` in `src/lib/credentials.ts` now throws in `production` if `CREDENTIAL_SIGNING_SECRET` (or `JWT_SECRET`) is under 32 chars, and uses an ephemeral `crypto.randomBytes(32)` key in dev.

### `QCA-07` · P1 · Quiz Answer Leak & Certificate-by-Checkbox
- `POST /api/learn/quiz` leaks `correctIdx`/`explanation` without verifying enrolment; `POST /api/learn/progress` issues `Certificate` at 100% lessons without checking passed module quizzes or `lesson.module.courseId === courseId`.

### `QCA-08` · P1 · Public Course Q&A Leak & Missing Safety Moderation
- `GET /api/learn/qa` exposes learner names without auth; `POST` skips enrolment checks and never invokes `scanForUnsafeContact()` / `detectCrisis()`.

### `QCA-09` · P1 · Cross-Tutor Lesson Edit & Guardian Consent IDOR
- `admin/lessons/[id]` lets any `TUTOR` edit any course's lessons; `parent/consent` checks non-existent role names and accepts arbitrary `studentUserId` without verifying `GuardianLink`.

### `QCA-10` · P1 · DSAR Auth/Export Gaps & Missing Prisma User Foreign Keys
- `POST /api/account/dsar` lacks auth/rate-limiting; `export` omits 11 user-owned tables; v2/v3 models lack `@relation(..., onDelete: Cascade)` FKs to `User`.
