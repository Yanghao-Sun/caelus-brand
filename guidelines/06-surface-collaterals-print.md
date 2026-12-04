# 06 — Surface D: Marketing Collaterals, Manuals & Print Sheets

**Anchor:** Evolved from `hub_quick_start_manual_alpha.html` (`135 × 178mm` pocket booklet, single-page digital reader + press-ready saddle-stitch imposition).
**Scope:** Quick Start Manuals, trade-show handouts (e.g., ISE Barcelona one-pagers), press/creator seeding cards, retail spec sheets, and in-box printed inserts.

## 1. Locked Physical Geometry (Zero Height Drift!)
- **Pocket Manual (`135 × 178mm`, aspect `0.7584`):**
  - Every `.page` MUST enforce an exact locked physical aspect ratio (`aspect-ratio: 135 / 178` or fixed `height` on desktop/print — **never** elastic `min-height` that allows text-heavy steps to overflow and misalign saddle-stitch spreads!).
  - Bleed: `3mm` on full-bleed Dawn washes; Safe margin: `>= 10mm` interior (`32–36px` digital preview).
  - Saddle-stitch 12-page imposition pairs on A4 landscape short-edge duplex: `12|01`, `02|11`, `10|03`, `04|09`, `08|05`, `06|07` with crisp dashed center-fold and trim marks.
- **A4 / US Letter One-Pagers & Trade-Show Fact Sheets (Swiss Editorial Print Law — ZERO Web Cards on Paper!):**
  - **Medium-Native Rule:** Uncoated print paper is NOT a browser window. **BAN rounded SaaS UI cards (`border-radius: 16px`), drop-shadow boxes, 4-sided bordered headline boxes, clickable-looking pill buttons (`Apple HomeKit`), and `justify-content: space-between` floating gaps on A4 print sheets!** Let Page 1's display headline sit bare on uncoated Ivory paper between crisp horizontal Swiss rules.
  - Build A4 sheets on a **calm Swiss typographic grid** (Muji / Vitsoe / Braun specification discipline): strict `>= 14mm` safe margins on all 4 sides, **max 2 columns**, crisp `0.5pt` Dusk hairlines (`--caelus-border`), structured tabular spec grids directly on warm uncoated Ivory paper (strictly **`<= 220` visible words per side**, zero single-word paragraph widows, `>= 30%` composed open space), and natural paper ground on both sides.
  - **A4 Spec Typography Discipline:** Keep descriptive specification copy, feature notes, and compatibility prose inside A4 tables in **`Plus Jakarta Sans`** (`13px–14px` regular). Reserve **`IBM Plex Mono`** (`11px–12px`, `tabular-nums`) strictly for compact numeric dimensions, electrical/radio units (`100–240V · USB-C`), model codes, and running folios — never wrap multi-word prose sentences in monospace.
  - **Screen Legibility & `>= 1400px` Spread Rule:** Default desktop viewer to **1-Up A4** so live body text renders at `>= 13px` (`>= 9pt` in print) and metadata `>= 11px` (`>= 8.5pt` in print). Only enable and show the `"Side-by-Side Spread"` button at **`>= 1400px` viewport width** (hide it on `<= 1399px` laptops and mobile so locked-aspect A4 pages NEVER shrink below `13px` or clip vertically!). On mobile (`< 720px`), label explicitly `"Mobile Reading View"` instead of `"210 × 297 MM (A4)"`.
  - **Real Trade-Show Spec Content & Honest Pre-Launch Placeholders:** Any sheet titled a "Spec Brief" or "Fact Sheet" must include structured hardware/radio/power/mounting rows (marking unfinalized dimensions cleanly in external language as **`TBD — Finalized ahead of launch`** — NEVER leak internal jargon like `ID Freeze`, `Pre-freeze`, or print stock `170gsm` into customer-facing copy!). Never print a fake non-scannable decorative QR pattern — until the official URL locks (`DD-02`), render an honest hairline `[QR TBD — Pre-Launch]` frame so nobody scans a dead matrix on paper!
- **Medium-Native Variety & Honest Materiality Law (Break Monotonous Template Stamping):**
  - Never stamp the identical `"eyebrow -> headline -> full-width rule -> 01/02/03 rows -> rounded callout"` template across every collateral format. Let each physical object obey its real medium:
    - **Founder letters & welcome notes** read like calm personal correspondence on warm uncoated stock — restrained ink typography, natural salutation/sign-off, zero web gradients, zero numbered marketing rows, and zero shaded vector hardware mockups.
    - **Physical print cards & in-box inserts** breathe with crisp ink-on-stock typography and `0.5pt` Dusk hairlines — NEVER stamp shaded vector mockups (`hub-hero-elevation.svg`) onto box inserts where the physical hardware sits centimeters away, and never use screen gradients on plain cardstock interiors.
    - **Technical spec sheets & setup steps** pair clear human specs with crisp `0.5pt–1pt` orthographic line art (`hub-two-piece-anatomy.svg`) rather than decorative web widgets.

## 2. Cover vs. Interior Visual Grammar
- **Front & Back Covers:** Use `--caelus-grad-cover` (`Dawn #FFE3CC → Dawn Soft #F6E8DE → Ivory #F9F7F4`), carrying seamlessly across the center fold on saddle-stitch Sheet 1 Front (`12 | 01`). Top bar carries `B01` SVG wordmark (never typed text!) + quiet muted tag (`Quick Start` / `Spec Sheet`).
- **Interior Pages:** Pure glare-free `--caelus-ivory` (`#F9F7F4`), hairline `--caelus-border-subtle` dividers, sentence-case `--caelus-accent` step kickers (`12px` semibold), Dusk `22px` titles, `14.5px` body with bolded physical action anchors, and `IBM Plex Mono` folios (`01 / 12`, `02`).
- **Dual Mode Pattern (Recommended for Digital Review + Print Production):**
  - Provide a quiet `--caelus-desk` (`#E6E2D9`) tabletop viewer with `Single Page` reader + `Print Ready` (saddle-stitch + sequential) + `EN / 中文` switcher + clean `@media print` rules that strip UI chrome completely.

## 3. Artwork Integration Rules (Strict!)
- **Hardware on Dawn Covers:** Must be a **true transparent alpha cutout with soft grounded contact shadow** resting directly on the Dawn gradient, OR framed inside an intentional rounded container (`border-radius: 16px`, zero mismatched grey studio seam). **NEVER paste a hard-edged cool-grey rectangle onto warm peach Dawn!**
- **Interior Editorial Photos vs. Technical Line Art:**
  - **Technical steps:** Use Caelus's crisp Dusk Navy technical line art (`assets-spec/technical-line-art.md`) with `mix-blend-mode: multiply` — zero text baked into images so EN/ZH share 100% identical art.
  - **Lifestyle moments:** Frame inside clean `12px–16px` rounded rectangles with subtle hairlines (`--caelus-border-subtle`) or full-bleed top strips. **BAN fuzzy radial-feathered vignette halos** — they look soft/dated in print and clash beside sharp technical line art.
- **QR Blocks:** Rounded-square Dusk (`#1F3056`) QR modules inside a `--caelus-surface` box with `1.5px` `--caelus-border`, accompanied by bold 1-line title + 1-line plain destination description.
