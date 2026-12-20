# Contributing to Quantum Cyber Academy

Thank you for helping improve **Quantum Cyber Academy** (*Think Deeper. Learn Smarter. Build the Future.*).

## Local Development Setup

```bash
git clone https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy.git
cd Quantum_Cyber_Academy
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

## Non-Negotiable Contribution Rules

1. **PostgreSQL Portability:** Keep `prisma/schema.prisma` free of SQLite-specific raw SQL. Use `cuid()` string primary keys and integer minor units for money (never floats).
2. **Honest Status Labeling:** Never describe local sandbox stubs or pending legal opinions as production-ready capabilities. Tag features accurately: `[LIVE LOCAL]`, `[ADAPTER READY]`, `[LEGAL GATE]`, or `[DEFERRED §3.4]`.
3. **Zero Fabricated Proof:** Do not seed fake testimonials, ratings, enrolment totals, or guaranteed-grade marketing claims (lint copy with `lintMarketingCopy()`).
4. **Science vs. Philosophy Boundary:** Keep empirical science distinct from open philosophical hypotheses in Consciousness & Philosophy lessons and AI responses.
5. **Under-18 Safeguarding & Emotion Ban:** Never introduce marketing to minors, biometric emotion/attention scoring, or client-side graded quiz answer exposure.
6. **Never Commit Sensitive Files:** Keep `.env`, `data/*.db*`, `node_modules/`, `.next/`, and raw third-party HTML exports out of Git.

## Required Checks Before Opening a PR

```bash
npm run typecheck   # 0 TypeScript errors
npm run lint        # 0 ESLint warnings/errors
npm test            # 22/22 unit tests (core + v3.0)
npx next build      # Clean production build
```

For UI changes, verify dark, warm paper, and high-contrast Reader+ modes plus keyboard focus rings (`2.4.11`).
