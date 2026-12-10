# `caelus-brand` TRAIN Loop Log (`v0.1.0` → `v0.2.0` → `v1.0.0` → `v1.1.0`)

**Date:** 2026-12-03 (`BJT (UTC+8)`)
**Owner:** Frank (`Yanghao-Sun/caelus-brand`)
**Method:** Iterative clean-room building & 3-seat adversarial evaluation across real random design works spanning **Website / Local Preview (Work A)**, **Executive Decision Brief (Work B)**, **Swiss Print Collateral A4 (Work C)**, **Live VI Guide (Work D · `docs/index.html`)**, **Desktop Agent Hub Web Console in React + Tailwind (Work E)**, and **Phone-First Mobile Companion App in React + Tailwind (Work F)**. Every systemic defect surfaced by the evaluators was fed back into `tokens/`, `react/`, `assets/`, `guidelines/`, `patterns/`, and Layer-0 `mcp/audit.mjs`.

---

## 1. Evaluator Panel Configuration

| Layer / Seat | Role | Actual Model Run | Scope & Clean-Room Boundary |
| :--- | :--- | :--- | :--- |
| **Layer 0** | `brand_audit` | Deterministic Node 24 + native headless Chrome CDP | Static CSS/HTML/copy rules + live 1440/1280/375 render, contrast, font, B01 geometry, `@media print`, screenshots |
| **Seat 1** | `evaluator-brand` | `Gemini 4 Neon (XHigh)` | Clean-room VI fidelity, tokens, medium-native craft, asset seams |
| **Seat 2** | `evaluator-writer` | `Gemini 4 Neon (High)` | Plain-first clarity, voice (`Brand != Frank`), word budgets, Caelus Studio `L3`/`J1` product truth |
| **Seat 3** | `evaluator-outsider` | `Gemini 4 Carbon (High)` *(preferred `claude-opus-5-5-high` returned upstream Anthropic `429 RESOURCE_EXHAUSTED` in both R1 and R2; switched via `swarm.model` to distinct model branch `Carbon`)* | Strictly blind PNG-only critique (`fork=None`, zero access to `caelus-brand` guidelines/tokens or Studio vault) judged against Sonos / Muji / Braun / Stripe Press studio bar |

---

## 2. Empirical Progression Across Rounds

| Deliverable | Round 1 (`v0.1.0`) 3-Seat Verdicts | Round 2 (`v0.2.0`) 3-Seat Verdicts | Final `v1.0.0` Hardened Layer-0 (`audit.mjs --render`) |
| :--- | :--- | :--- | :--- |
| **Work A · Website** (`work-a-web-v2.html`) | Brand `NEEDS_FIX (78)` · Writer `NEEDS_FIX (78)` · Outsider `REVISE (6.8/10)` | Brand `PASS_WITH_POLISH (91)` · Writer `PASS_WITH_POLISH (88)` · Outsider `REVISE (7.4/10)` | **`PASS (0 FAIL, 0 WARN)`** — active Dusk slider fill, orthographic anatomy SVG, filled Pebble Ivory swatch, plain consumer copy |
| **Work B · Exec Brief** (`work-b-report-v2.html`) | Brand `NEEDS_FIX (72)` · Writer `NEEDS_FIX (82)` · Outsider `REVISE (7.0/10)` | Brand `NEEDS_FIX (84)` · Writer `NEEDS_FIX (76)` · Outsider `SHIP_WITH_MINOR_POLISH (8.2/10)` | **`PASS (0 FAIL, 0 WARN)`** — exact 6.19:1 footer B01, zero threshold dead zones (`>=25u`/`10–24u`/`<10u`), shared `0–30u` slider scale, strict 3-tone bar, upper Gantt label lane (0 ghost collisions), warm readiness strip |
| **Work C · A4 Print Sheet** (`work-c-collateral-v2.html`) | Brand `NEEDS_FIX (61)` · Writer `REJECT (68)` · Outsider `RETHINK (5.2/10)` | Brand `NEEDS_FIX (83)` · Writer `NEEDS_FIX (78)` · Outsider `SHIP_WITH_MINOR_POLISH (8.0/10; Page 2 = 8.6)` | **`PASS (0 FAIL, 0 WARN)`** — bare Swiss Page 1 headline, Braun orthographic SVG, honest `[QR TBD]` frame, spread restricted `>=1400px` (`0px` clip at 1280px & `@media print`), `207w` / `194w` (`<=220w` cap) |
| **Work D · Live VI Guide** (`docs/index.html`) | *(Created in Round 2)* | Brand `PASS_WITH_POLISH (88)` · Writer `PASS_WITH_POLISH (90)` · Outsider `SHIP_WITH_MINOR_POLISH (7.9/10)` | **`PASS (0 FAIL, 0 WARN)`** — upgraded to `v1.1.0` with React Primitives tab & SPA audit docs |
| **Work E · Hub Web Console (React)** (`work-e-hub-console.html`) | *(Built in Round 3)* | **R3 Initial:** Brand `NEEDS_FIX (81)` · Writer `NEEDS_FIX (76)` · Outsider `REVISE (6.8/10)` | **`PASS (0 FAIL, 0 WARN)`** — killed B2B 4-KPI bloat & triple echo, quarantined preview harness, volumetric tactile scrubbers, 768px-clean Bridges table, accessible `CaelusDrawer` + `CaelusModal` |
| **Work F · Mobile App / PWA (React)** (`work-f-mobile-app.html`) | *(Built in Round 3)* | **R3 Initial:** Brand `NEEDS_FIX (78)` · Writer `NEEDS_FIX (72)` · Outsider `REVISE (7.6/10)` | **`PASS (0 FAIL, 0 WARN)`** — safe-area + opaque frosted bars, tab scroll reset, contained desktop bottom sheet, Apple-Home tile affordance, volumetric dimmer + Kelvin swatches, `Terrace Accent` cloud-log fix |

---

## 3. Systemic Breakthroughs Baked Permanently into `caelus-brand v1.1.0`

1. **Medium-Native Craft Law (R1 → R2):** Sharing tokens across surfaces is insufficient. A4 print enforces a strict Swiss editorial hairline grid (`patterns/a4-swiss-spec-sheet.html`, zero rounded web cards/pills/boxed headlines on uncoated paper, spread mode gated `>= 1400px`); websites enforce an anti-card-stacking rhythm + transparent-to-frosted Dawn header; briefs enforce composed `100svh` framing, shared proportional slider scales, strict 3-tone data viz (`Dusk`, `Slate`, `Sandbar #EAE6DF`; `Launch Brick #A1462A` strictly for milestones/overruns), and collision-free Gantt label lanes.
2. **True Orthographic Industrial Line Art (`assets/hub-two-piece-anatomy.svg`):** Redrafted from R1's mixed-projection primitives into Braun/Vitsoe dual-weight (`1.5px` silhouette / `0.75px` interior seams) orthographic front + rear-auxiliary + wall-section elevation with zero overlapping sticker boxes and matched `01–04` orthogonal leaders.
3. **Production Software UI/UX & Zero-Build React Primitives (`R3 → v1.1.0`):**
   - Shipped 7 zero-build ESM `.js` + TypeScript `.d.ts` + `"use client"` primitives in `@caelus/brand/react` (`CaelusWordmark`, `CaelusSwitch`, `CaelusSlider` with `variant="scrubber"` volumetric tactile bar, `CaelusStatusPill` separating `hardware_live` aqua from `cloud` Slate, `CaelusDrawer` with focus trap/restoration/scroll-lock/`contained` mode, `CaelusModal` strictly for irreversible confirmations, and `CaelusToast`).
   - Hardened `tokens/tailwind.preset.js` to override Tailwind Preflight defaults (`borderColor`, `ringColor`, Dusk-tinted default `boxShadow` scale, `ink.*`, `status.*`, `--caelus-scrim`), fixed `.caelus-wordmark` flex-centering, and tinted Tailwind's empty ring-shadow slots in `tokens.css`.
   - Codified 6 Software UI/UX laws in `guidelines/04-surface-product-ui.md`: Software Voice != Marketing Pitch, Strict Prototype-Harness Separation, Single Connectivity Pill per viewport, Hardware Aqua Scope, Consumer Plain-Language Software Glossary, and Mobile Safe-Area + Tab Scroll Reset.
4. **Hardened SPA-Native Layer-0 Auditor (`mcp/audit.mjs v1.1.0` — `7/7` unit tests passing):**
   - **Post-hydration React SPA auditing:** runs truth, sandbox pricing, domain, Global EN remit, emoji, consumer jargon, and `product_ui` demo-leak checks on hydrated `document.body.innerText` and live DOM (closing the `<div id="root"></div>` static blind spot).
   - `1×1` browser canvas sRGB normalizer (`oklch()` + linear-gradient contrast), `captureBeyondViewport` up to `12,000px`, rendered `B01` ratio + `>= 88px` width (desktop & mobile), `Plus Jakarta Sans` + `IBM Plex Mono` `<code>` checks, `768px` tablet check, duplicate `.status-live` pills, missing mobile `<h1>`, sticky-header heading occlusion, out-of-range sliders, `44×44px` mobile hit width & height, `1280px` Spread + `@media print` clipping, and A4 `<= 220w/side` word cap.

---

## 4. Round 4 (`v1.2.0` — First-Principles Software UI/UX, Hallmark Cross-Review & Unified One-Button Light/Dark Theme Combo)
- **Trigger:** Frank requested a first-principles review against mature consumer hardware apps (Apple Home iOS 26, Sonos, Braun/Vitsoe, Bang & Olufsen, Philips Hue), a live cross-check against Hallmark v2.0 `sloplint.mjs --scope app`, and 3 distinct mobile app design trials (`01 · Circadian Liquid Glass`, `02 · Tactile Ceramic Instrument`, `03 · Nocturnal Velvet & Living Light`).
- **Decision Locked by Frank:** Adopt **`01 (Circadian Liquid Glass)` + `03 (Nocturnal Velvet & Living Light)`** as Caelus's official **one-button exchange-ready Light ↔ Dark theme combo**, built from one single React codebase with zero remount and automatic `@media (prefers-reduced-transparency: reduce)` matte porcelain fallback.
- **Concrete Upgrades Shipped in `v1.2.0`:**
  1. **Unified CSS Token Contract (`tokens/tokens.css`, `tokens/tokens.json`, `tokens/tailwind.preset.js`):** Added `:root[data-caelus-theme="dark"], [data-caelus-theme="dark"], .caelus-dark` (ordered cleanly *after* `@supports (color: oklch(...))` so root-level theme toggling never loses CSS cascade), `[data-caelus-atmosphere="morning|focus"]`, optical glass & Kelvin light-physics tokens, semantic switch/toast/status tokens, WCAG 1.4.11 `>= 3:1` `--caelus-input-border`, and zero raw `rgba()` literals outside token blocks.
  2. **New Zero-Build React Primitives (`@caelus/brand/react`):** Added `CaelusThemeToggle` (`icon | pill | segmented`), `useCaelusTheme` (`light | dark | auto` + `<1ms` attribute swap), and `CaelusRotaryDial` (interactive 270° luminance/curtain dial with calibrated Kelvin halo + `±10%` buttons + synced range input). Updated `CaelusSwitch`, `CaelusSlider`, `CaelusDrawer`, `CaelusModal`, and `CaelusToast` for automatic dark-theme fidelity.
  3. **Hallmark Engineering Catches Folded into `mcp/audit.mjs`:** Added `RENDER-15` (WCAG 1.4.11 `>= 3:1` input border contrast) and `VI-14` (`:active` tactile press state on `product_ui`), while teaching `VI-07` to recognize official `[data-caelus-theme]` / `[data-caelus-atmosphere]` token blocks.
  4. **Verified `0 FAIL, 0 WARN`:** Upgraded Work F (Mobile Companion), Work E (Desktop Hub Console), `patterns/react-*.jsx`, `docs/index.html`, and `npm test` (`7/7` passing).

---

## 5. Round 5 (`v1.3.0` — Formal Multi-Surface Design System Spec + Drop-In `components.css` + Spec-Drift Guardrails)
- **Trigger:** Frank articulated the first-principles production formula: **`Design System Spec (规范) + Starter Template (模板) + Aesthetics-Based Micro-Tuning (审美微调) → Evaluator Loop`** — ensuring brand alignment through exact atomic & per-surface specifications rather than eyeballing templates, while explicitly protecting non-dogmatic aesthetic tuning.
- **Concrete Upgrades Shipped in `v1.3.0`:**
  1. **Machine-Readable Design System Specs (`specs/foundations.json`, `specs/surfaces.json`) + 8th MCP Tool (`brand_get_spec`):** Locks exact per-surface typography scales, 4px grid, concentric radius formula, 6-tier Light/Dark glass opacity & blur hierarchy, z-index strata, iconography sizes, 8 interaction states, locked `invariants`, and permitted `aesthetic_levers` across all 8 surface slices (`app_mobile`, `app_desktop`, `website`, `brief_report`, `collateral_pocket`, `collateral_a4`, `packaging`, `lamp_maker`).
  2. **Drop-In Surface Component Stylesheet (`@caelus/brand/components.css` + `brand_get_tokens(format="components_css")`):** Extracted `.caelus-top-bar`, `.caelus-glass-card`, `.caelus-tile`, `.caelus-icon-orb`, `.caelus-inline-rail`, `.caelus-pill`, `.caelus-scene-chip`, `.caelus-floating-nav`, `.caelus-btn-*`, `.caelus-hairline-table`, and `.caelus-oled-strip` directly into the brand package. Refactored Work F's local `index.css` from ~270 lines down to 31 lines with 100% pixel parity (`0 FAIL, 0 WARN`).
  3. **Spec-Drift Checks (`SPEC-01`, `SPEC-02`) in `mcp/audit.mjs`:** Verifies mobile `product_ui` `<h1>` stays within `20–32px` and card radii align to Caelus's canonical radius ladder.

---

## 6. 5-Round Controlled RSI Experiment (`rsi-r0` → `rsi-r5` / `v1.4.0`, 2026-12-04 BJT)
- **Goal:** Stress-test `caelus-brand` on 5 rounds of completely **unseen random simulation homeworks** spanning Keynote, Mobile App Onboarding, Desktop Diagnostics Web App, Analytical Field Report + 1-Page Executive Brief, and 3-Format Marketing Collaterals, tracking **before vs. after** CSS friction, Layer-0 audits, System Brand scores, Blind Outsider Taste (`/10`), Blind Stiffness (`1–5`), and Spec Bloat Risk to empirically locate the **Pareto-optimal checkpoint** (verifying where more training stops helping).
- **Clean-Room Panel:** `evaluator-system` (`Gemini 4 Neon High`) + strictly blind PNG-only `evaluator-outsider` (`Gemini 4 Carbon High` distinct model branch; preferred `claude-opus-5-5-high` returned upstream `429 RESOURCE_EXHAUSTED` at launch).

| Checkpoint | Unseen Homework | CSS Friction (`v1 → v2`) | `components.css` | Layer 0 (`v1 → v2`) | Brand (`v1 → v2`) | Blind Taste (`v1 → v2`) | Stiffness (`v1 → v2`) | Bloat Risk | Key System Delta |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`rsi-r0`** (`21aa43d`) | Baseline (`v1.3.0`) | — | `322L` | — | — | — | — | `low` | Pre-RSI baseline (no `keynote` surface) |
| **`rsi-r1`** (`0a0d65e`) | **HW-1 · 16:9 Partner Keynote** (6 slides) | `83 → 50L` | `453L` | `3F/4W → 0F/0W` | `64 → 89` | `5.4 → 7.5` (`POLISH`) | `4 → 3` | `low` | Added `keynote` spec/pattern/recipes, global `.caelus-wordmark svg` scaling guard, alpha-composited `resolveBg()`, `--surface keynote` |
| **`rsi-r2`** (`2eb6dbf`) | **HW-2 · Mobile Setup Wizard** (React Light↔Dark + Error) | `105 → 25L` | `542L` | `4F/1W → 0F/0W` | `68 → 92` | `5.8 → 8.1` (`POLISH`) | `4 → 2` | `low` | Deepened Light `--caelus-accent` (`#315288`, >=5:1 on Sky), seamless mobile header + flow primitives, hardened React prop ergonomics, fixed Tailwind `::-moz-placeholder` |
| **`rsi-r3`** (`f760223`) | **HW-3 · Desktop Diagnostics Console** (React Light↔Dark + Modal) | `111 → 25L` | `632L` | `1F/0W → 0F/0W` | `80 → 94` | `6.6 → 8.6` (**`SHIP`**) | `3 → 2` | `medium` | Cool twilight Dark header (`--caelus-console-wash`), contracted `.caelus-input` + console shell/badges/GPU `scaleX` progress, harmonized `38px` `CaelusStatusPill` |
| **`rsi-r4`** (`28111c4`) | **HW-4A Field Report + HW-4B 1-Page Memo** | `32/22 → 32/24L` | **`632L (+0)`** | `0F/2W → 0F/0W` | `87 → 95` | `7.8 → 9.1` (**`SHIP` · Peak**) | `2 → 1` | **`low`** | **Subtraction / De-Rigidification:** scoped `BRIEF-01/02` & `RENDER-05` strictly to scrollytelling decks; added 3 editorial modes to `surfaces.json` (`+0` CSS) |
| **`rsi-r5`** (`v1.4.0`) | **HW-5 · A6 Postcard + 1200×628 Social OG + 600px Email** | `49 → 55L` (~18/fmt) | **`632L (+0)`** | `0F/1W → 0F/0W` | `90 → 96` | **`8.3 → 9.0`** (**`SHIP`**) | `2 → 1` | **`low`** | **Zero-Bloat Maturity Sync:** `+0` new CSS, `+0` new rules — synced `tokens.json`, `print-cmyk.json`, `guidelines/01` & `08`, `manifest`, `SKILL.md`, `audit.test.mjs` (`9/9 PASS`). Cross-surface family cohesion: **`9.0/10`**. |

- **Empirical Optimal Checkpoint Verdict:** **`rsi-r5` (`v1.4.0`)** sits squarely on the Pareto frontier. Unseen surfaces now land at `8.3/10` (`90/100`, `0 FAIL`, `~16` CSS lines/format) on the **very first pass** with `1/5` stiffness. Both evaluators independently warned **NOT to add R6+ CSS/rules** — remaining gains (`9.1 → 9.5+`) depend on real studio hardware photography and physical room proof clips (`HUB-P1/P2`), not stricter templates. Reusable gym protocol saved in `train/RSI-PLAYBOOK.md`.

---

## 7. Full & Clean 5-Round × 6-Surface Cold-Start RSI Matrix (`rsi-m1` → `rsi-m4` / **`v1.5.0-alpha.1` Alpha Freeze**, 2026-12-04 BJT)
- **Methodological Upgrade:** Unlike Section 6 (which tested 1 surface per round), every single round (`R1`–`R5`) spawned **6 fresh zero-context cold-start builders in parallel** across all 6 surfaces (`Mobile App`, `Web App`, `Executive Brief`, `Keynote`, `Analytical Report`, `Marketing Collateral`) on **30 unseen, non-repeating Caelus simulation briefs**. Every round was scored by **2 fresh unanchored evaluators** (Clean-Room System Evaluator on `Gemini 4 Neon XHigh` + strictly PNG-only Blind Art Director on `Gemini 4 Carbon High`), followed by an **unlabeled, independently shuffled `A/B/C/D/E` cross-round tournament**.

| Round | Checkpoint Tested | Core CSS (`tokens`+`comp`) | Layer-0 (`audit.mjs`) | Bespoke CSS (Total / Avg) | System Brand | Blind Taste (`/10`) | Blind Stiffness (`1–5`) | Blind Cohesion (`/10`) | Shuffled Tournament (`Borda /30`, Avg Rank) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | `v1.4.0` (`39d69e2`) | `1,246L` | `5/6` (`1F, 2W`) | `407L` (`67.8`) | `93.2` | `6.00` | `3.50` | `6.80` | `16 / 30` (`3.33`, `2× #5`) |
| **R2** | `rsi-m1` (`bfeb21a`) | `1,304L` (`+58`) | `4/6` (`4F, 3W`) | `407L` (`67.8`) | `93.8` | `6.80` | `3.20` | `7.80` | `19 / 30` (`2.83`, `2× #1`) |
| **R3** | `rsi-m2` (`92f468e`) | `1,314L` (`+10`) | `5/6` (`1F, 2W`) | `321L` (`53.5`) | `94.0` | `6.60` *(dip)* | `3.50` *(stiff)* | `6.80` *(dip)* | `14 / 30` (`3.67`, `3× #5` — worst) |
| **R4** | `rsi-m3` (`26934e5`) | **`1,290L` (`-24`!)** | **`6/6` (`0F, 0W`)** | `337L` (`56.2`) | **`95.5`** | `7.40` | **`2.83`** | **`8.40`** | `19 / 30` (`2.83`, `0× #5`) |
| **R5** | **`rsi-m4` (`ccf36bf`)** | `1,298L` (`+8`) | **`6/6` (`0F, 0W`)** | **`264L` (`44.0`, `-35%`)** | `94.0` | **`7.57`** (`3/6 SHIP`) | `3.00` | `8.30` | **`22 / 30` (`2.33`, `#1 WINNER`, `0× #5`)** |

- **6 Frozen Alpha Golden Winners (Preserved Locally under gitignored `train/alpha-winners/`):**
  1. **Mobile App (`app_mobile`):** `R4` (`rsi-m3`, `0L` CSS, `PASS 0/0`) — Multi-Room Lighting, Blinds & Guest Access (harmonized Light/Dark sky, clean `270°` rotary sheet with duplicate linear bar removed).
  2. **Web App (`app_desktop`):** `R5` (`rsi-m4`, `0L` CSS, `PASS 0/0`) — Local LAN Schedules & Quiet Hours Console (immediate above-the-fold operational workspace, flush hairline schedule table, Light/Dark parity).
  3. **Executive Brief (`brief_report` / `scrollytelling_deck`):** `R2` (`rsi-m1`, `136L` CSS) — Kickstarter 30-Day Launch Countdown Playbook (calm `100svh` pacing + proportional 3-tone SVG waterfall).
  4. **Keynote (`keynote`):** `R2` (`rsi-m1`, `84L` CSS) — Caelus Hub Material & Hardware Standards Partner Keynote (Dawn orthographic cover + large tactile Chalk Ivory / Warm Stone / Dusk Navy CMF plates & magnetic mount cross-section).
  5. **Analytical Report (`brief_report` / `analytical_report`):** `R3` (`rsi-m2`, `96L` CSS, `PASS 0/0`) — Home LAN vs. Cloud-Relay Latency & Internet-Outage Resilience Field Report (Tufte hairline KPIs + `250 ms` P50/P95 chart directly above the fold).
  6. **Marketing Collateral (`collateral_a4`):** `R1` (`v1.4.0`, `123L` CSS) — A4 Swiss-Grid Trade-Show Spec Sheet for ISE Barcelona (authentic uncoated paper, `0.5pt` Dusk hairlines, balanced 4-view elevation).
- **Alpha Freeze Cleanup (`v1.5.0-alpha.1`):** Retired fake-shaded `assets/hub-hero-elevation.svg` (proven by R3 blind dip), added `color-scheme: dark` in `tokens.css`, fixed `.caelus-badge.is-info` on Stone bands & `.tone-night` muted ink/border remap & `.caelus-inline-fill` `transform-origin`, and synced `Gen-1 Badge` L3 naming across `assets/hub-two-piece-anatomy.svg`, `assets-spec/technical-line-art.md`, and `patterns/`.
- **Stop-Gate Locked:** **Do NOT run another 5 simulation rounds until real CMF studio hardware photography lands** (post–Jan 25, 2027 pre-CNY samples) or when entering a net-new medium; further rule additions now risk raising stiffness without improving physical tactility.

---

## 8. Open `L3` Hardware-Truth Tensions Surfaced for Frank (Flagged, Not Guessed)

1. **Voice Module Controls:** `vault/L3/products/hub.md` & `proof_matrix.md` (`HUB-P3`) describe a **physical mic mute button** plus wake-word/button trigger, whereas QSG Alpha (`hub_quick_start_manual_alpha.html`) & `hub_ujm_v2.html` describe a **single side button (no mute switch; auto-mutes at rest)**.
2. **Hub Ethernet Port:** Adopted `vault/workshops/02-hub-product-truth-and-user-journey.md` L65 mentions `(+ Ethernet near router)`, while `hub.md` is silent and QSG Alpha omitted Ethernet. `v1.0.0` guidelines & specs deliberately refrain from asserting `"NO Ethernet"` until Frank settles L3.
3. **Recovery QR Placement & Finish:** `hub.md` L38 specifies `"printed on the back of the unit"`; confirm back vs. underside (`printed` vs. `etched`) at final ID lock.

---

## 9. `v1.5.0` Stable Graduation & Lifecycle Audit (2026-12-10 BJT)

- **Scope:** Graduated `v1.5.0-alpha.1` (`abc11ef`, 2026-12-05) → **`v1.5.0`** after folding in Seat 4 (`evaluator-subtractor` with protected invariants), pre-CMF `nano-banana` static stand-in policy (`01112e8`), K-Lab Gear 1 (`ENG-08..10`, `RENDER-16` live CLS, fine-pointer hover gating, `100dvh`, calm reduced-motion crossfades, `04-surface-product-ui.md` §7), and K-Lab Gear 2 (`specs/foundations.json#motion_laws`, exposed via `brand_get_spec`).
- **Layer Purity Kept Strict (`+0` decorative CSS classes):** Consumed universal cross-surface truths (adaptive `full`/`lite` surface tiering, `0 Hz` idle & high-frequency tab-swap invariants, honest offline terracotta dot & read-only sensor semantics, continuous Kelvin control, and CJK Android ASCII-apostrophe hygiene) while keeping React Native responder math, native haptics plugins, and `caelus_app`-specific character/flow choreography strictly outside `caelus-brand`.
- **Silent Drift Eliminated:** Fixed stale pre-WCAG `#3E629C` → `#315288` Slate Accent across `docs/index.html`, `assets-spec/iconography.md`, and `assets-spec/technical-line-art.md`; fixed `docs/index.html` `ENG-08`/`ENG-10` warnings (`0 FAIL / 0 WARN`, `CLS = 0`); fixed `--caelus-dur-long` → `--caelus-dur-slow` typo in `tokens/tokens.css` reduced-motion block; harmonized motion durations (`140ms`/`240ms` + `--caelus-dur-press: 85ms`); unified all package/manifest/spec/token versions to `1.5.0`; and verified zero unintended token drift against `caelus_app`'s `sync-brand-tokens.mjs`.
