# `caelus-brand` TRAIN Loop Log (`v0.1.0` → `v0.2.0` → `v1.0.0`)

**Date:** 2026-12-03 (`BJT (UTC+8)`)
**Owner:** Frank (`Yanghao-Sun/caelus-brand`)
**Method:** Iterative clean-room building & 3-seat adversarial evaluation across real random design works spanning **Website / Product UI (Work A)**, **Executive Decision Brief (Work B)**, **Swiss Print Collateral A4 (Work C)**, and the **Permanent Live VI Guide (Work D · `docs/index.html`)**. Every systemic defect surfaced by the evaluators was fed back into `tokens/`, `assets/`, `guidelines/`, `patterns/`, and Layer-0 `mcp/audit.mjs`.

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
| **Work D · Live VI Guide** (`docs/index.html`) | *(Created in Round 2)* | Brand `PASS_WITH_POLISH (88)` · Writer `PASS_WITH_POLISH (90)` · Outsider `SHIP_WITH_MINOR_POLISH (7.9/10)` | **`PASS (0 FAIL, 0 WARN)`** — hero em-dash wrap fixed, LLM `"X—never Y"` cadence removed, orthographic SVG embedded, `IBM Plex Mono` on `<code>`, `>=44px` mobile footer links, 5-link mobile sub-nav parity |

---

## 3. Systemic Breakthroughs Baked Permanently into `caelus-brand v1.0.0`

1. **Medium-Native Craft Law (R1 → R2):** Sharing tokens across surfaces is insufficient. A4 print now enforces a strict Swiss editorial hairline grid (`patterns/a4-swiss-spec-sheet.html`, zero rounded web cards/pills/boxed headlines on uncoated paper, spread mode gated `>= 1400px`); websites enforce an anti-card-stacking rhythm + transparent-to-frosted Dawn header; briefs enforce composed `100svh` framing, shared proportional slider scales, strict 3-tone data viz (`Dusk`, `Slate`, `Sandbar #EAE6DF`; `Launch Brick #A1462A` strictly for milestones/overruns), and collision-free Gantt label lanes.
2. **True Orthographic Industrial Line Art (`assets/hub-two-piece-anatomy.svg`):** Redrafted from R1's mixed-projection primitives into Braun/Vitsoe dual-weight (`1.5px` silhouette / `0.75px` interior seams) orthographic front + rear-auxiliary + wall-section elevation with zero overlapping sticker boxes and matched `01–04` orthogonal leaders.
3. **Single Unified Token Source (`tokens/*`):** Reconciled CMYK drift across `tokens.json` and `print-cmyk.json`, achieved 100% parity across `tokens.json`, `tokens.css`, and `tailwind.preset.js` (`oled`, `data-secondary` Sandbar, `hardwareCmf`, `border-on-dark`), fixed `.caelus-range` track visibility on active Dawn-Soft cards with native `--range-pct` Dusk left-fill, applied `IBM Plex Mono` to `code/pre`, and added flex-safe sizing on `.caelus-wordmark`.
4. **Hardened Layer-0 Auditor (`mcp/audit.mjs` — `6/6` unit tests passing):**
   - `1×1` browser canvas sRGB normalizer (eliminating `oklch()` contrast false positives) + homogeneous linear-gradient contrast auditing (closing the Dawn-hero blind spot).
   - `captureBeyondViewport` full-page capture up to `12,000px` (preserving `100svh` chapters without truncating tall footers).
   - Automatic checks for rendered `B01` aspect ratio (`6.1875 ± 0.35`) + complete 3-anchor glyph path, `Plus Jakarta Sans` & `IBM Plex Mono` loaded fonts + `<code>` fallback, `1280px` Spread toggle + `@media print` vertical clipping, A4 `<= 220w/side` word budget, mobile `>= 44px` controls/nav/footer links, `rgba(0,0,0)` pure-black shadows, layout-reflow transitions, consumer jargon leaks (`ID Freeze`, `Pre-freeze`, `170gsm`, `Tribe A/B`, `PCBA`, `Wave 1`), individual sandbox prices (`$39–$89`, `$149`, `$279`), and CNY holiday vs. currency precision.

---

## 4. Open `L3` Hardware-Truth Tensions Surfaced for Frank (Flagged, Not Guessed)

1. **Voice Module Controls:** `vault/L3/products/hub.md` & `proof_matrix.md` (`HUB-P3`) describe a **physical mic mute button** plus wake-word/button trigger, whereas QSG Alpha (`hub_quick_start_manual_alpha.html`) & `hub_ujm_v2.html` describe a **single side button (no mute switch; auto-mutes at rest)**.
2. **Hub Ethernet Port:** Adopted `vault/workshops/02-hub-product-truth-and-user-journey.md` L65 mentions `(+ Ethernet near router)`, while `hub.md` is silent and QSG Alpha omitted Ethernet. `v1.0.0` guidelines & specs deliberately refrain from asserting `"NO Ethernet"` until Frank settles L3.
3. **Recovery QR Placement & Finish:** `hub.md` L38 specifies `"printed on the back of the unit"`; confirm back vs. underside (`printed` vs. `etched`) at final ID lock.
