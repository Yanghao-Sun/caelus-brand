# Asset Spec — Technical Instructional Line Art

**Origin:** Proven across the Caelus Hub Quick Start Manual (`hub_quick_start_manual_alpha.html`, `vi_b1..b4`).
**Purpose:** Communicate physical hardware anatomy, mounting, pairing gestures, room topology, and troubleshooting with zero ambiguity — and **100% shared artwork across English and Chinese editions**.

## 1. Line & Color Specification
- **Primary Stroke:** Caelus Dusk (`#1F3056`), uniform monoline weight (`1.5px`–`1.75px` at 1× preview; `>= 0.6pt` in print), rounded stroke caps (`stroke-linecap="round"`) and rounded joins (`stroke-linejoin="round"`).
- **Secondary / Structural Construction Lines:** Muted Dusk (`#596682`) or `45%` opacity Dusk for background walls, distant furniture, or dashed motion paths.
- **Interactive / Action Accent:** Caelus Slate (`#3E629C`) ONLY for the specific thing the user touches, hears, or scans (side button press arc, Wi-Fi waves, active checkmark badge, callout leader dot).
- **Warm Highlight Fill (Sparingly):** Subtle `--caelus-dawn` (`#FFE3CC`) fill for warm lamp glow, human account silhouette, or spotlighted active room.
- **Negative / Warning Cue (Sparingly):** `--caelus-data-signal` (`#A1462A`) for "don't do this" crosses or chaotic flashing comparisons.

## 2. Canonical Vector Hardware Assets (Choose the Right Asset for the Surface)
1. **Hero / Cover / Editorial Tactility — `assets/hub-hero-elevation.svg` (`viewBox="0 0 800 360"`, responsive — no fixed width/height):**
   - Tactile front-facing architectural elevation of the 2-piece Launch Kit **without** the rear QR code: soft-matte Chalk Ivory pure-gateway Hub (subtle ceramic gradient + Dusk ambient contact shadow, zero mic/speaker) alongside the flush wall-mounted Gen-1 Voice Module (recessed `#101824` OLED with subtle `#3FB5B2` ready pulse & telemetry wave, micro-perforation grille, warm Dawn-accented side mic mute toggle).
   - **Use on:** Public website heroes, keynote cover/product slides, booklet front covers, and editorial storytelling surfaces.
2. **Technical Specs & Unboxing / Setup Port Views — `assets/hub-two-piece-anatomy.svg` (`viewBox="0 0 760 320"`, responsive — no fixed width/height):**
   - Pure orthographic hairline drafting (`1.1 / 0.6 / 0.45px` Dusk `#1F3056` & muted `#596682`, transparent ground, `mix-blend-mode: multiply`-friendly) showing front + rear recovery QR/USB-C/reset pinhole of the Hub and front + wall-mount magnetic section of the Gen-1 Voice Module, with light-outlined index rings `01`–`04`.
   - **Canonical `01`–`04` Legend (always match 1-to-1 in live HTML when showing callouts):**
     - `01` Pure-gateway Caelus Hub (no mic or speaker)
     - `02` Rear recovery QR plate, USB-C power port & reset pinhole
     - `03` Wall-mounted Gen-1 Voice Module with physical side mic mute toggle
     - `04` Magnetic flush wall plate & 90° USB-C power channel

## 3. Honest Materiality Boundary, Composition & Bilingual Sharing Rules
1. **Honest Materiality Boundary (No Vector Mockups on Physical Print Inserts or Letters):**
   - **NEVER** stamp shaded/vector hardware mockups (`hub-hero-elevation.svg`) onto **physical print box inserts** (where the real physical Hub & Voice Module sit centimeters away in the buyer's hands) or **personal founder letters / stationery** (where refined ink-on-stock typography belongs).
   - Use crisp `0.5pt–1pt` orthographic line art (`hub-two-piece-anatomy.svg`) for technical specs and setup/unboxing port diagrams.
   - Reserve shaded tactile hero artwork (`hub-hero-elevation.svg`) strictly for **digital previews** (websites, keynote covers, digital briefs) until real CMF studio photography lands.
2. **Zero Baked-In Words & Zero Dangling Unlabelled Dots:** Never bake English or Chinese prose inside a diagram. Every callout leader line MUST terminate cleanly on a **circled index numeral (`01`, `02`, `03`, `04`)** that matches the live HTML legend 1-to-1 — **never leave floating unlabelled blue dots sticking into empty space!**
3. **True Transparent Vector First (Canonical Assets Included):** Prefer native inline SVGs (`assets/hub-hero-elevation.svg` or `assets/hub-two-piece-anatomy.svg`) with `background: transparent` so artwork sits cleanly on Ivory, Pure Surface, Dawn, or Night with **zero raster box seam**. If using legacy raster line art on off-white backgrounds, never apply `filter: brightness()` hacks on Dawn covers — use a true alpha-cutout or native SVG instead.
4. **Physical Truth Check:** Always verify hardware accuracy against `00-core-identity.md` before approving art — Hub has **NO integrated mic, NO integrated speaker**, QR + reset pinhole on back/underside *(do NOT assert "NO Ethernet port" on external specs until Frank reconciles `workshop-02` vs. QSG Alpha)*; Gen-1 Voice Module has magnetic wall plate, flush USB-C cable, and its button/mic depiction MUST match the accompanying copy 1-to-1.
