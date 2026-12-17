# Asset Spec — Photography & Hardware Renders

## 1. Domestic Lifestyle Photography (Hub Web, Hero, Editorial)
- **Light & Color Grade:** Warm late-morning or golden afternoon directional natural daylight (`3800K–4800K`). Natural warm shadows — never clinical blue-white fluorescent lighting or heavy HDR contrast.
- **Interior Material Palette:** Warm oatmeal/linen walls, natural oak or walnut timber, terracotta or olive-sage textile accents, tactile woven rugs, real lived-in clutter kept calm (a few real books, a ceramic mug, a plant). Never empty sterile showroom CGI boxes.
- **Hardware Presence & Colorway Continuity:** Caelus hardware should feel *settled in the home* yet unmistakably visible at human scale — **never** ask readers to squint at a 12px speck across a wide room, and **never** show a dark navy Hub in the Hero and a white Hub in Section 2 without explicitly naming/showing the colorway options (`Pebble Ivory` / `Dusk Navy`)! Avoid toy-like glowing cartoon faces on Hub consumer marketing photography (keep Hub Sonos-calm; expressive robot eyes belong strictly to Caelus Lamp).
- **Minimum Resolution Floor:** Full-bleed desktop hero images MUST be `>= 1600px` wide (`>= 800px` only for framed split-column cards).
- **Framing & Integration Law:**
  - **Web heroes:** Full-bleed edge-to-edge with clean directional Dusk scrims behind typography (`>= 7:1` contrast).
  - **Web Editorial & Folded Warm Booklets (`135×178mm`):** Clean rectangular crops with `--caelus-radius-md` (`12px–16px`) corners + optional `1px` `--caelus-border-subtle` hairline, OR edge-to-edge bleed bands.
  - **Swiss A4 Spec / Fact Sheets:** Crisp hairline architectural crops (`0–4px` sharp corners aligned strictly to the Swiss grid, matching `06-surface-collaterals-print.md` §1).
  - **HARD BAN:** Never apply fuzzy radial-gradient vignette masks (`radial-gradient(... transparent)`) to photos on print or web cards — cloudy faded edges cheapen editorial craft and clash violently next to crisp technical line art.

## 2. Hardware Studio Shots (Product Cards, Covers, Packaging)
- **Studio Sweep Backdrop:** Warm matte oat/sand paper (`#EFECE6` to `#F4F1EA`) matching `--caelus-stone` / `--caelus-ivory`, soft diffused overhead key light + gentle grounded contact shadow underneath each unit.
- **Transparent Cutout Rule for Colored / Dawn Grounds:**
  - Whenever hardware sits on a **Dawn gradient** (QSG cover, packaging lid, campaign banner), the image MUST be a **true alpha-channel cutout (PNG/WebP with soft grounded shadow)** so the warm `#FFE3CC` gradient flows uninterrupted behind it.
  - **HARD BAN:** Never place a flat rectangular studio photo with a cool-grey or mismatched beige background box onto a Dawn peach surface!
- **Hardware LED / Screen Authenticity:**
  - Hub top ring and Voice Module pixel expression glow softly in `--caelus-hw-aqua` (`#3BE5DC`) with subtle warm `--caelus-dawn` cheek/accent pixels where appropriate. Never paint fake neon lens flares.

## 3. Pre-CMF & Pre-Motion Static Stand-Ins (`nano-banana` Preview Policy)
When a UI baseline, prototype, or layout review requires **hardware renders, spatial room showcases, in-chat pairing photos, or character/motion hero surfaces** before final CAD/CMF photography or dedicated motion assets (e.g., Dots-level Avatar, C02 room showcase) exist:
- **Prefer Static AI Stand-Ins Over Blank Boxes or Fake-3D SVGs:** Generate studio-grade static PNG/WebP previews (via `nano-banana` / `image-generator`) so Light Glass, Dark Velvet, and Android Matte surfaces can be evaluated honestly by the 4-Seat Evaluator Panel instead of staring at empty boxes or fake-shaded vector mockups.
- **Strict Stand-In Provenance (`internal_preview` only):** Store generated previews under a dedicated `assets/standins/` directory and tag every usage in code with `// STAND-IN(nano-banana): replace with final <asset> before shipping`. Never publish unverified AI stand-ins as final retail CMF photography or print QSG without explicit human sign-off (`00-core-identity.md`).
- **Hardware & Copy Truth in Prompts:** Prompt strictly to `00-core-identity.md` (pure-gateway 3-tier `Agent Hub` with no mic/speaker grilles and subtle `#3BE5DC` glow; dockless handheld / magnetically attachable portable Fingerprint PTT `Badge` — never a charging dock or public loudspeaker stand; warm `3800K–4800K` domestic light; **zero baked-in text**).
- **Theme-Safe Framing (Zero Mismatched-Box Seams):** Framed instruction, pairing, and room scenes must fill a clean clipped card (`16px`/`22px` radius + `1px` hairline); floating elements (`CaelusAvatar`, hardware thumbnails) must use true transparent alpha cutouts or matched Light Ivory (`#F4EFE9`) and Dark Velvet (`#101824`) variants — never a harsh white or grey rectangle floating on Dark mode or Dawn gradients.
- **Minimal Reusable Set:** Generate only the core visual anchors needed across screens (reusing Hub/Badge/Avatar renders consistently) and keep every component prop interface directly swappable for final CAD, photography, or motion engines with zero layout rewrite.
