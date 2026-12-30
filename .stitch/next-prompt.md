---
page: symmetry-audit
---
Symmetrical verification pass across Tier 1 Homepage, Tier 2 Major Hubs, and Tier 3 Internal Sub-Pages in both Azure and Amber themes.

**DESIGN SYSTEM (REQUIRED):**
- Themes: Azure (navy #07111F, cyan #32D6FF, cobalt #007FFF, violet #8B7CFF) and Amber (obsidian #0E0A06, amber #FBBF24, copper #F97316, champagne #FDE68A).
- Unified Shells: Tier 1 editorial bands, Tier 2 MajorPageShell (`qca-shell py-12 lg:py-16`), Tier 3 SubPageShell (`qca-shell py-10 lg:py-14` with back breadcrumb).

**Page Structure:**
1. Sticky glassmorphic header with Azure / Amber theme switcher pill and single-line nav.
2. Symmetrical hero/title header block with eyebrow, Manrope headline, lead description, optional badges & CTA slot.
3. Tokenized content grid (`qca-card`, `SpotlightCard`, `Badge`, `Button`) with zero hardcoded color drift.
4. Unified footer with SHIVAM ITCS disclosure.
