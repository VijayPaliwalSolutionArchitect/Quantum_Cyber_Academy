# Database Guide: Local `SQLite.db` → Production PostgreSQL

Quantum Cyber Academy uses **Prisma ORM** with a portable schema designed for **zero-rewrite migration** from local SQLite (`data/SQLite.db`) to production PostgreSQL.

## Local Development (`SQLite.db`)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Ensure `DATABASE_URL` points to the local SQLite file (relative to `prisma/schema.prisma`):
   ```env
   DATABASE_URL="file:../data/SQLite.db"
   ```
3. Generate the client, push the schema, and seed data:
   ```bash
   npm run db:setup
   ```

> **Note:** `data/SQLite.db` is intentionally listed in `.gitignore`. Always commit `prisma/schema.prisma` and `prisma/seed.ts` instead of live database binaries.

## Switching to PostgreSQL (Production)

When moving to production (e.g., Supabase, Neon, Railway, Azure Database for PostgreSQL, or AWS RDS):

1. **Update `prisma/schema.prisma`**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. **Set your production `DATABASE_URL`** in your hosting provider's environment variables:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/quantum_cyber_academy?schema=public&sslmode=require"
   ```
3. **Create and apply your first PostgreSQL migration**:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init_postgres
   ```
   (For CI/CD production deployments, run `npx prisma migrate deploy`.)
4. **Seed initial reference data** (divisions, subjects, mentors, courses, CMS settings):
   ```bash
   npm run db:seed
   ```
   **Important:** Rotate or remove demo passwords before opening the production site to the public.

## Portability Rules Maintained in Schema
- String `cuid()` primary keys (no SQLite autoincrement quirks)
- No raw SQLite-specific SQL statements in application code
- Explicit foreign keys and composite indexes
- JSON payloads stored safely via `safeJsonParse` helpers
