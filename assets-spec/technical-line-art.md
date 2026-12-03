# Asset Spec — Technical Instructional Line Art

**Origin:** Proven across the Caelus Hub Quick Start Manual (`hub_quick_start_manual_alpha.html`, `vi_b1..b4`).
**Purpose:** Communicate physical hardware anatomy, mounting, pairing gestures, room topology, and troubleshooting with zero ambiguity — and **100% shared artwork across English and Chinese editions**.

## 1. Line & Color Specification
- **Primary Stroke:** Caelus Dusk (`#1F3056`), uniform monoline weight (`1.5px`–`1.75px` at 1× preview; `>= 0.6pt` in print), rounded stroke caps (`stroke-linecap="round"`) and rounded joins (`stroke-linejoin="round"`).
- **Secondary / Structural Construction Lines:** Muted Dusk (`#596682`) or `45%` opacity Dusk for background walls, distant furniture, or dashed motion paths.
- **Interactive / Action Accent:** Caelus Slate (`#3E629C`) ONLY for the specific thing the user touches, hears, or scans (side button press arc, Wi-Fi waves, active checkmark badge, callout leader dot).
- **Warm Highlight Fill (Sparingly):** Subtle `--caelus-dawn` (`#FFE3CC`) fill for warm lamp glow, human account silhouette, or spotlighted active room.
- **Negative / Warning Cue (Sparingly):** `--caelus-data-signal` (`#A1462A`) for "don't do this" crosses or chaotic flashing comparisons.

## 2. Composition, Indexed Callouts & Bilingual Sharing Rules
1. **Zero Baked-In Words & Zero Dangling Unlabelled Dots:** Never bake English or Chinese prose inside a diagram. Every callout leader line MUST terminate cleanly on a **circled index numeral (`01`, `02`, `03`, `04`)** that matches the live HTML legend 1-to-1 — **never leave floating unlabelled blue dots sticking into empty space!**
2. **True Transparent Vector First (Canonical Asset Included):** Prefer native inline SVG (`assets/hub-two-piece-anatomy.svg`) with `background: transparent` so it sits cleanly on Ivory, Pure Surface, or Dawn with **zero raster box seam**. If using legacy raster line art on off-white backgrounds, never apply `filter: brightness()` hacks on Dawn covers — use a true alpha-cutout or native SVG instead.
3. **Physical Truth Check:** Always verify hardware accuracy against `00-core-identity.md` before approving art — Hub has **NO Ethernet port, NO mic, NO speaker**, QR + reset pinhole on back/underside; Gen-1 Voice Module has magnetic wall plate, flush USB-C cable, and its button/mic depiction MUST match the accompanying copy 1-to-1.
