# Quantum Cyber Academy — Backend Audit & Production Hardening (`2027-01-02`)

**Scope:** `src/lib/**`, `src/app/api/**`, `prisma/schema.prisma`  
**Status:** 10 New Issues Identified (Beyond Commit `84f55d8`) · 5 Fixed + 3 Partial · 2 Open  
**Taxonomy:** `docs/BACKEND_AUDIT_AND_HARDENING_2027-01-02.md` (companion to `ENTERPRISE_HARDENING_WORK_ORDERS_2027-01-01.md` & `DATABASE_MIGRATION.md`)

---

## Executive Summary

| ID | Severity | Category | Status | Location |
| --- | --- | --- | --- | --- |
| `QCA-01` | P0 | Free Subscription / Credits Bypass | **Fixed** | `src/app/api/plans/subscribe/route.ts:11-47` |
| `QCA-02` | P0 | Stripe PaymentIntent Lifecycle | Open (Urgent) | `src/lib/payments.ts`, `orders/checkout`, `webhooks/stripe` |
| `QCA-03` | P0 | Minor Safeguarding Gate Bypass | Open (Urgent) | `src/app/api/bookings/route.ts:33-79`, `src/lib/slots.ts:38` |
| `QCA-04` | P0 | Unverified Razorpay/PayPal Webhooks | **Razorpay Fixed** / PayPal Open | `src/app/api/webhooks/razorpay/route.ts`, `paypal/route.ts` |
| `QCA-05` | P1 | Auth MFA, Rate Limits & CSPRNG | **`generateCode` Fixed** / MFA Open | `src/lib/utils.ts:62`, `src/app/api/auth/*` |
| `QCA-06` | P1 | Hardcoded VC Signing Key Fallback | **Fixed** | `src/lib/credentials.ts:8` |
| `QCA-07` | P1 | Quiz Answer Leak & Cert Bypass | **Partial (Quiz Leak Fixed)** | `src/app/api/learn/quiz/route.ts`, `progress/route.ts` |
| `QCA-08` | P1 | Course Q&A Privacy & Safety | **Fixed** | `src/app/api/learn/qa/route.ts:9-62` |
| `QCA-09` | P1 | Lesson Edit & Consent IDOR | **Partial (Lesson Edit Scoped)** | `src/app/api/admin/lessons/[id]/route.ts`, `parent/consent/route.ts` |
| `QCA-10` | P1 | DSAR Gaps & Missing User FKs | Open | `src/app/api/account/dsar/route.ts`, `export/route.ts`, `schema.prisma` |

---

## Detailed Findings & Remediation

### `QCA-01` · P0 · Free Active Subscriptions & Live Credits Minting
- **Fixed:** `POST /api/plans/subscribe` now charges via `getPaymentProvider().charge(...)`, returns `402` if payment is not confirmed, and wraps `order`, `userSubscription`, and `creditTransaction` creation inside `prisma.$transaction`.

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
- **Quiz Leak Fixed:** `POST /api/learn/quiz` now requires an active `Enrolment` (or `ADMIN`/course mentor) and omits `correctIdx` and `explanation` on failed attempts.
- **Remaining:** Gate `Certificate` issuance in `POST /api/learn/progress` on passed module quizzes and verify `lesson.module.courseId === courseId`.

### `QCA-08` · P1 · Public Course Q&A Leak & Missing Safety Moderation
- **Fixed:** Added `canAccessCourse` auth/enrolment checks on `GET`/`POST`, ran `scanForUnsafeContact()` and `detectCrisis()`, redacted unsafe body text, held flagged/crisis posts in `PENDING`, logged `safeguardingIncident`, and returned `supportHotlines` on crisis signals.

### `QCA-09` · P1 · Cross-Tutor Lesson Edit & Guardian Consent IDOR
- **Lesson Edit Fixed:** `admin/lessons/[id]` now scopes `TUTOR` `GET`/`PATCH` to `lesson.module.course.mentorId === mentor.id`.
- **Remaining:** Fix role checks and verify `GuardianLink` ownership in `parent/consent`.

### `QCA-10` · P1 · DSAR Auth/Export Gaps & Missing Prisma User Foreign Keys
- `POST /api/account/dsar` lacks auth/rate-limiting; `export` omits 11 user-owned tables; v2/v3 models lack `@relation(..., onDelete: Cascade)` FKs to `User`.
