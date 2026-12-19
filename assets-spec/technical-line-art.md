# Asset Spec — Technical Instructional Line Art

**Origin:** Proven across the Caelus Hub Quick Start Manual (`hub_quick_start_manual_alpha.html`, `vi_b1..b4`).
**Purpose:** Communicate physical hardware anatomy, mounting, pairing gestures, room topology, and troubleshooting with zero ambiguity — and **100% shared artwork across English and Chinese editions**.

## 1. Line & Color Specification
- **Primary Stroke:** Caelus Dusk (`#1F3056`), uniform monoline weight (`1.5px`–`1.75px` at 1× preview; `>= 0.6pt` in print), rounded stroke caps (`stroke-linecap="round"`) and rounded joins (`stroke-linejoin="round"`).
- **Secondary / Structural Construction Lines:** Muted Dusk (`#596682`) or `45%` opacity Dusk for background walls, distant furniture, or dashed motion paths.
- **Interactive / Action Accent:** Caelus Slate (`#315288`) ONLY for the specific thing the user touches, hears, or scans (side button press arc, Wi-Fi waves, active checkmark badge, callout leader dot).
- **Warm Highlight Fill (Sparingly):** Subtle `--caelus-dawn` (`#FFE3CC`) fill for warm lamp glow, human account silhouette, or spotlighted active room.
- **Negative / Warning Cue (Sparingly):** `--caelus-data-signal` (`#A1462A`) for "don't do this" crosses or chaotic flashing comparisons.

## 2. Canonical Vector Hardware Asset
1. **Orthographic Hardware Elevation — `assets/hub-two-piece-anatomy.svg` (`viewBox="0 0 760 320"`, responsive — no fixed width/height):**
   - Pure orthographic hairline drafting (`1.1 / 0.6 / 0.45px` Dusk `#1F3056` & muted `#596682`, transparent ground, `mix-blend-mode: multiply`-friendly) showing front + rear QR/USB-C/reset pinhole of the pure-gateway Home `Agent Hub` alongside the dockless magnetic/handheld **`Personal BLE Badge`**, with light-outlined index rings `01`–`04`.
   - **Canonical `01`–`04` Legend (always match 1-to-1 in live HTML when showing callouts):**
     - `01` Pure-gateway Caelus Home `Agent Hub` (no mic, no speaker; local 24/7 Agent System, slimmed embedded HA Core Apache 2.0 & Crypto-Erase memory; Entry / Upgrade RK / Offline configurations)
     - `02` Rear `Caelus App` pairing/recovery QR plate, USB-C power port & reset pinhole
     - `03` Dockless portable/magnetic `Personal BLE Badge` (BLE-only to paired phone, Match-on-Chip fail-closed fingerprint PTT, discreet near-field audio, recessed pairing/reset pinhole)
     - `04` Magnetic attachment surface & USB-C charging port (zero charging dock, zero `Wall Voice Module`)

## 3. Honest Materiality Boundary, Composition & Bilingual Sharing Rules
1. **Honest Materiality Boundary (No Fake-3D Vector Mockups):**
   - **NEVER** fabricate shaded/pseudo-3D vector hardware mockups on websites, keynotes, physical print box inserts, or founder stationery — blind outsider reviews proved fake-shaded SVGs degrade perceived industrial craft.
   - Use crisp `0.5pt–1pt` orthographic line art (`assets/hub-two-piece-anatomy.svg`) for technical specs, architecture diagrams, and setup/unboxing port views, pure typographic poise on stationery/inserts until real CMF studio photography lands, and static `nano-banana` stand-in renders (`assets-spec/photography.md` §3) for pre-CMF / pre-motion UI baselines and prototypes.
2. **Zero Baked-In Words & Zero Dangling Unlabelled Dots:** Never bake English or Chinese prose inside a diagram. Every callout leader line MUST terminate cleanly on a **circled index numeral (`01`, `02`, `03`, `04`)** that matches the live HTML legend 1-to-1 — **never leave floating unlabelled blue dots sticking into empty space!**
3. **True Transparent Vector First:** Prefer native inline SVG (`assets/hub-two-piece-anatomy.svg`) with `background: transparent` so artwork sits cleanly on Ivory, Pure Surface, Dawn, or Night with **zero raster box seam**. If using legacy raster line art on off-white backgrounds, never apply `filter: brightness()` hacks on Dawn covers — use a true alpha-cutout or native SVG instead.
4. **Physical Truth Check:** Always verify hardware accuracy against `00-core-identity.md` before approving art — `Agent Hub` has **NO integrated mic, NO integrated speaker**, QR + reset pinhole on back/underside; `Badge` is a dockless handheld / magnetically attachable Fingerprint PTT private voice module (zero charging dock, zero public loudspeaker broadcast), and its button/fingerprint PTT depiction MUST match the accompanying copy 1-to-1.
