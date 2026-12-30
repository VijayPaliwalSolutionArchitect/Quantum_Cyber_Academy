# Quantum Cyber Academy — Dual-Theme Design System (`Azure` + `Prism RGB`)

**Status:** Official Design Token Specification (local reference — note: Stitch MCP is not connected in this environment; tokens are authored directly in CSS custom properties & Tailwind config using the same semantic contract).

Both themes share **identical layout, spacing (4pt grid), typography (`Manrope` / `Inter` / mono), component geometry, and WCAG 2.2 AA contrast targets**. Switching themes changes color tokens, ambient lighting, shimmer gradients, and live **Three.js 3D** orbital shaders instantaneously.

| Token (CSS Variable) | **Azure** (Default) | **Prism RGB** (`data-theme="prism"`) | Semantic Role |
|---|---|---|---|
| `--qca-navy-950` | `#040914` (`4 9 20`) | `#04040A` (`4 4 10`) | Deepest viewport / modal base |
| `--qca-navy-900` | `#07111F` (`7 17 31`) | `#070712` (`7 7 18`) | Main page background |
| `--qca-navy-850` | `#0B1628` (`11 22 40`) | `#0E0E22` (`14 14 34`) | Elevated rail / input / drawer |
| `--qca-navy-800` | `#101E30` (`16 30 48`) | `#151530` (`21 21 48`) | Panel / table header / hover |
| `--qca-navy-750` | `#142139` (`20 33 57`) | `#1B1B3E` (`27 27 62`) | Secondary button / surface |
| `--qca-navy-700` | `#1B2C47` (`27 44 71`) | `#242450` (`36 36 80`) | Active row / pressed state |
| `--qca-line` | `#263750` (`38 55 80`) | `#322B59` (`50 43 89`) | Default card / input border |
| `--qca-line-subtle` | `#1C2B41` (`28 43 65`) | `#221D40` (`34 29 64`) | Hairline divider |
| `--qca-line-strong` | `#35506B` (`53 80 107`) | `#4B3F85` (`75 63 133`) | Emphasized card border |
| `--qca-cyan` | `#32D6FF` (`50 214 255`) | `#00F5D4` (`0 245 212`) | Primary accent / focus ring / CTA |
| `--qca-blue` | `#007FFF` (`0 127 255`) | `#3B82F6` (`59 130 246`) | Secondary spectral accent (B) |
| `--qca-violet` | `#8B7CFF` (`139 124 255`) | `#FF2E93` (`255 46 147`) | Tertiary spectral accent (R/Magenta) |
| `--qca-green` | `#42D6AA` (`66 214 170`) | `#00E676` (`0 230 118`) | Success / Emerald channel (G) |
| `--qca-amber` | `#FFBD59` (`255 189 89`) | `#FFB800` (`255 184 0`) | Warning / Solar highlight |
| `--qca-rose` | `#FF6B8A` (`255 107 138`) | `#FF4D6D` (`255 77 109`) | Danger / Alert |
| `--qca-ink` | `#F5F8FC` (`245 248 252`) | `#F8F9FF` (`248 249 255`) | Primary body/heading ink |
| `--qca-ink-secondary` | `#C4D1E2` (`196 209 226`) | `#CFD4EE` (`207 212 238`) | Secondary text |
| `--qca-ink-muted` | `#9CABC0` (`156 171 192`) | `#A3A9CC` (`163 169 204`) | Supporting captions |
| `--qca-ink-faint` | `#6D7E96` (`109 126 150`) | `#737BA3` (`115 123 163`) | Meta labels |

## Accessibility & Reduced Motion
- Both themes preserve **≥ 4.5:1** contrast for body text and **≥ 3:1** for large headings and UI controls.
- `prefers-reduced-motion: reduce` disables animated RGB border shimmer, particle rotation, scroll marquee, and 3D tilt smoothly.
- Status indicators always pair color with icon + text label.
