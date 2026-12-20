# Security & Safeguarding Policy

**Quantum Cyber Academy** (operated by **SHIVAM ITCS**) serves learners that may include under-18 minors across international jurisdictions. Security and child safeguarding are non-negotiable launch gates.

## Hard Architectural Policies

- **Zero Biometric Emotion Recognition (EU AI Act Art 5):** Emotion inference and biometric attention scoring are strictly prohibited across all classrooms, assessments, and AI features. This policy is statically asserted in `tests/v3.test.ts` on every CI run.
- **Minor Privacy & Marketing Suppression:** Under-18 accounts receive transactional messages only — never marketing. Consent defaults remain off until explicit opt-in (`src/components/legal/ConsentBanner.tsx`, `/api/consent`).
- **Fail-Closed Tutor Compliance:** Missing or expired background checks (`DBS` / `WWCC` / US state / police verification) block live booking eligibility (`src/lib/safeguarding.ts`).
- **Anti-Enumeration Guardian Linkage:** Guardian invite tokens are stored solely as SHA-256 hashes; learners cannot self-approve as their own guardian.
- **Safe Math Verification:** Arithmetic verification (`src/lib/mathVerify.ts`) uses a restricted recursive-descent parser — never `eval()` or `Function()`.
- **No Unverified Client Secrets:** Local demo credentials (`Quantum@2026!`) and `.env` values are strictly for development. Never commit `.env`, `data/*.db`, or production signing keys.

## Reporting a Vulnerability or Safeguarding Concern

If you discover a security vulnerability, data-exposure risk, or safeguarding defect:

1. **Do NOT open a public GitHub issue** containing exploit details, credentials, or personal data.
2. Report privately to the repository maintainer / **SHIVAM ITCS Security Lead** with:
   - Affected route, API endpoint, or file path
   - Minimal reproduction steps (no real learner data)
   - Potential impact assessment
3. For urgent **real-world child safety concerns**, use the local emergency/crisis lines listed in `src/lib/crisis.ts` (UK Childline `0800 1111`, US `988`, AU Kids Helpline `1800 55 1800`, IN Tele-MANAS `14416` / Childline `1098`).

## Pre-Production Security Checklist

Before switching from local `data/SQLite.db` to live international traffic:
- Rotate `JWT_SECRET` and `CREDENTIAL_SIGNING_SECRET` (migrate credential signing to Ed25519 DID keys).
- Switch Prisma datasource to PostgreSQL and apply DB-level exclusion constraint on `(mentorId, tstzrange)` for booking race immunity.
- Enforce MFA on all `ADMIN` and `TUTOR` accounts.
- Complete external penetration testing and independent counsel review for UK Children's Code, UK OSA, GDPR Art 8/22, EU AI Act Annex III, COPPA/FERPA, and AU/IN privacy rules.
