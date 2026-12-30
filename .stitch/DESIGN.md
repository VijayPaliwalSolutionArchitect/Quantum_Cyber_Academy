# Quantum Cyber Academy — Unified Dual-Theme Design System (`Azure` & `Amber`)

> Canonical source of truth for **Tier 1 (Homepage)**, **Tier 2 (Major Pages)**, and **Tier 3 (Internal Sub-Pages)**. Both themes share **identical geometry, spacing (4pt grid), typography (`Manrope` / `Inter` / mono), component structure, and WCAG 2.2 AA contrast targets**.

## 1. Visual Theme Comparison (Color Tokens Only)

| Semantic Token | **Azure** (`data-theme="azure"` · Default) | **Amber** (`data-theme="amber"`) | Role |
|---|---|---|---|
| `--qca-navy-950` | `#040914` (`4 9 20`) | `#080604` (`8 6 4`) | Deepest backdrop / drawer rail |
| `--qca-navy-900` | `#07111F` (`7 17 31`) | `#0E0A06` (`14 10 6`) | Primary page canvas |
| `--qca-navy-850` | `#0B1628` (`11 22 40`) | `#17110B` (`23 17 11`) | Cards / inputs / elevated panels |
| `--qca-navy-800` | `#101E30` (`16 30 48`) | `#21180F` (`33 24 15`) | Hover / table headers / surfaces |
| `--qca-navy-750` | `#142139` (`20 33 57`) | `#2B2014` (`43 32 20`) | Secondary buttons / badges |
| `--qca-navy-700` | `#1B2C47` (`27 44 71`) | `#382A1A` (`56 42 26`) | Pressed / selected surfaces |
| `--qca-line` | `#263750` (`38 55 80`) | `#453420` (`69 52 32`) | Standard hairline border |
| `--qca-line-subtle` | `#1C2B41` (`28 43 65`) | `#302416` (`48 36 22`) | Section divider |
| `--qca-line-strong` | `#35506B` (`53 80 107`) | `#6B4F2C` (`107 79 44`) | Emphasized card border |
| `--qca-cyan` (Primary Accent) | `#32D6FF` (`50 214 255`) | `#FBBF24` (`251 191 36`) | Primary CTAs, active tabs, focus rings |
| `--qca-blue` (Secondary Accent) | `#007FFF` (`0 127 255`) | `#F97316` (`249 115 22`) | Secondary gradients, depth |
| `--qca-violet` (Tertiary Accent) | `#8B7CFF` (`139 124 255`) | `#FDE68A` (`253 230 138`) | Shimmer end, tertiary highlights |
| `--qca-green` (Success) | `#42D6AA` (`66 214 170`) | `#34D399` (`52 211 153`) | Verified / Passing |
| `--qca-amber` (Warning) | `#FFBD59` (`255 189 89`) | `#FCD34D` (`252 211 77`) | Pending / Opinion Gate |
| `--qca-rose` (Danger) | `#FF6B8A` (`255 107 138`) | `#FB7185` (`251 113 133`) | Error / Revoked / Prohibited |
| `--qca-ink` | `#F5F8FC` (`245 248 252`) | `#FAF6EF` (`250 246 239`) | Primary headings & ink |
| `--qca-ink-secondary` | `#C4D1E2` (`196 209 226`) | `#E3D9C9` (`227 217 201`) | Body text |
| `--qca-ink-muted` | `#9CABC0` (`156 171 192`) | `#B9AB96` (`185 171 150`) | Subtitles & metadata |
| `--qca-ink-faint` | `#6D7E96` (`109 126 150`) | `#8A7C68` (`138 124 104`) | Timestamps & minor labels |

## 2. Three-Tier Symmetrical Page Architecture

| Tier | Component | Container & Rhythm | Applies To |
|---|---|---|---|
| **Tier 1 — Homepage** | Direct editorial bands in `src/app/page.tsx` | Full-bleed hero + Three.js 3D orb + trust strip + marquee + alternating `qca-shell py-16 lg:py-24` sections | `/` |
| **Tier 2 — Major Pages** | `MajorPageShell` (`src/components/layout/PageShells.tsx`) | `qca-shell py-12 lg:py-16` · eyebrow + `<h1>` (`text-3xl sm:text-4xl lg:text-[42px]`) + lead + optional badges/actions + unified bottom border | `/courses`, `/subjects`, `/live-tuition`, `/mentors`, `/resources`, `/labs`, `/quantum-lab`, `/pricing`, `/plans`, `/about`, `/contact`, `/diagnostic`, `/mock-exams`, `/b2b`, `/outcomes`, `/status`, `/today`, `/practice`, `/review`, `/parent`, `/dashboard`, `/tutor`, `/student-projects`, `/gift-cards` |
| **Tier 3 — Internal Sub-Pages** | `SubPageShell` (`src/components/layout/PageShells.tsx`) | `qca-shell py-10 lg:py-14` (`narrow` prose `max-w-4xl` or `wide` detail view) · `← Back` breadcrumb + eyebrow/badges + `<h1>` (`text-2xl sm:text-3xl`) + lead + divider | `/courses/[slug]`, `/subjects/[slug]`, `/mentors/[slug]`, `/resources/[slug]`, `/markets/[slug]`, `/credentials/verify/[id]`, `/accommodations`, `/accessibility`, `/safeguarding`, `/safeguarding/confirm`, `/privacy`, `/privacy/vendors`, `/terms`, `/tutor/apply`, `/login`, `/register`, `/forgot-password`, `/checkout/[slug]`, `/orders/[id]`, `/certificates/[code]`, `/admin/*` |

## 3. Non-Negotiable Symmetry Rules
- Zero hardcoded Tailwind `slate-*`, `surface-*`, `brand-*`, or raw `#0d192c` navy hexes inside page bodies.
- Always use semantic tokens (`bg-navy-900`, `bg-navy-850`, `border-line`, `text-quantum-cyan`, `text-ink`, `text-ink-secondary`, `text-ink-muted`).
- Every badge uses `<Badge tone="...">`; every primary button uses `<Button variant="primary">` or `buttonClasses("primary", ...)`.
- `prefers-reduced-motion: reduce` respected everywhere via global `<MotionConfig reducedMotion="user">`.
- `QCA` Admin pages share `AdminDrawerShell` + uniform `max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8`.

## 4. Typography & Shape
- **Display Font:** `Manrope`, tight tracking (`-0.025em`), bold/extrabold headings.
- **Body Font:** `Inter`, readable `60–75ch` prose width.
- **Mono Font:** System monospace, `tabular-nums` for counters, prices, and readiness scores.
- **Radius:** Cards `rounded-2xl` (16px), Feature banners `rounded-3xl` (24px), Inputs/Buttons `rounded-xl` (12px), Pills `rounded-full`.

## 5. Motion Contract
- Compositor-only (`transform`, `opacity`) — `QCA_EASE = [0.22, 1, 0.36, 1]`.
- Page enter: `240ms`, Micro-interactions: `180–220ms`, Modal/Drawer transitions: `220–260ms`.

## 6. Design System Notes for Stitch Generation
- **Themes:** Support both **Azure** (deep navy `#07111F`, cyan `#32D6FF`, cobalt `#007FFF`, violet `#8B7CFF`) and **Amber** (warm obsidian `#0E0A06`, amber gold `#FBBF24`, copper `#F97316`, champagne `#FDE68A`).
- **Structure:** Consistent 3-tier symmetry (Tier 1 Homepage, Tier 2 Major Hubs, Tier 3 Internal Sub-Pages) with unified header, footer, typography, card borders, badges, and button hierarchy.
