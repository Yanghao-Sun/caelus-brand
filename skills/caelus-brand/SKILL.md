---
name: caelus-brand
description: Official Caelus Brand & Visual Identity skill (replaces Hallmark for all Caelus work). Executes Caelus's 3-layer production architecture — Design System Spec (规范) + Starter Template (模板) + Aesthetics-Based Micro-Tuning (审美微调) -> Evaluator Loop — via caelus-brand MCP for any Caelus web page, Caelus App (mobile/client — Local Web UI retired), executive brief, marketing collateral, print manual, or packaging.
version: 1.6.0
---

# Caelus Brand — Spec + Template + Aesthetic Micro-Tuning

Every Caelus artifact — Caelus App (sole software control surface, retaining CSLH's neutral Goose Agent Kernel splash; all browser/Local Web UI consoles retired), Brand Website, Executive Brief, Print Manual, A4 Spec Sheet, or Retail Box — is built through **three intentional layers governed by Evaluators**:

1. **Design System Spec (`规范` — Systemic & Universal):** Exact per-surface numeric rules (`brand_get_spec`) + canonical tokens (`tokens.css`) + drop-in component recipes (`components.css`) + zero-build React primitives (`@caelus/brand/react`). Guarantees brand alignment even on brand-new layouts with zero template.
2. **Canonical Starter Templates (`模板` — Concrete & Fast):** Structurally proven HTML/React starting shells (`brand_get_pattern`) so recurring surfaces start from an 80%-done structural floor.
3. **Aesthetics-Based Micro-Tuning (`审美微调` — Alive & Non-Dogmatic):** Intentional art-direction refinement strictly inside each surface's declared `aesthetic_levers` (framing, atmospheric wash balance, whitespace cadence, visual focal anchor, copy rhythm) so nothing ever feels stiff or paint-by-numbers.
4. **Evaluator Verification Loop:** Layer-0 mechanical gate (`brand_audit --render`) enforces Spec invariants automatically; the clean-room 4-Seat Evaluator Panel guards brand DNA (`evaluator-brand`), message clarity (`evaluator-writer`), aesthetic aliveness (`evaluator-outsider`), and anti-accretion subtraction (`evaluator-subtractor`).

---

## Mandatory 4-Step Workflow

### 1. Ground via `caelus-brand` MCP (Never Guess Specs or Tokens from Memory)
Before writing HTML, CSS, React, or art prompts:
1. Identify the exact surface: `app_mobile` | `app_desktop` | `website` | `brief_report` (`scrollytelling_deck` / `analytical_report` / `one_page_memo`) | `keynote` | `collateral_pocket` | `collateral_a4` | `packaging` | `lamp_maker`.
2. Query `caelus-brand` MCP (or run `node /home/frank/caelus-brand/mcp/server.mjs`):
   - `brand_get_spec(target="<surface>")` — exact font sizes, weights, spacing, concentric radii, 6-tier Light/Dark glass opacity & blur, z-index strata, universal `motion_laws`, locked `invariants`, and permitted `aesthetic_levers`.
   - `brand_get_guidelines(topic="core")` + `brand_get_guidelines(topic="<surface_guideline>")`
   - `brand_get_tokens(format="css")` + `brand_get_tokens(format="components_css")` (or `tailwind` / `print_cmyk` / `fonts_embedded_css`)
   - `brand_get_logo(variant="master")` (or `ivory` on dark surfaces)
   - `brand_get_pattern(pattern_id="<matching_pattern>")` when a starter template accelerates the layout
   - `brand_get_asset_spec(kind="...")` whenever placing photography, hardware renders, line art, or QR codes.

### 2. Apply Spec + Template Directly, Then Tune Aesthetics Intentionally
- **Apply Directly (`规范 + 模板`):** Import `@caelus/brand/tokens.css`, `@caelus/brand/components.css`, and `@caelus/brand/react` primitives (`CaelusWordmark`, `CaelusThemeToggle`, `useCaelusTheme`, `CaelusRotaryDial`, `CaelusSwitch`, `CaelusSlider`, `CaelusStatusPill`, `CaelusDrawer`, `CaelusModal`, `CaelusToast`) instead of hand-coding custom tile blur, border opacity, or button heights.
- **Mobile Interactive Craft Parity (`app_mobile` / React Native):** Applying `caelus-brand` on mobile governs **both** static tokens and dynamic `foundations.json` interaction laws (`touch_target_min_px: 44`, `press_in_ms: 85`, `spring_programmatic`, `exit_speedup_ratio: 0.8`, `reduced_motion_fade_ms: 140`). Before authoring any new React Native interactive control, inspect the closest gold-standard sibling primitive (`CaelusSwitch`, `CaelusKelvinSlider`, `CaelusPressable`) so motion, GPU transforms, and touch ergonomics never drift behind static styling.
- **Visual Form Matching (`brief_report` / `website`):** Match visual medium to the persuasion job upfront (bespoke imagery, SVG/flowcharts, charts, or `Three.js` over raw CSS boxes; propose heavy video ops, never default). Use **Contrast-Led Demonstration** (explicit Before-vs-After side-by-side, split curtain, or quiet auto-flip—never buried behind an unclicked tab) when challenging an entrenched paradigm, and **Scenario Picture-Book** visuals (concrete human moment + real product + crisp vector speech bubbles over text-free illustration; chained matched-angle edits for multi-state panels; deduplicated adjacent-chapter framing; ~30% clean upper negative space verified at desktop and `375px` mobile) whenever abstract prose would blur real-world interaction or tone.
- **Locked Invariants (Never Break):**
  - Exact **`B01` SVG** wordmark (`C Λ E L U S .`), offline `Plus Jakarta Sans` + `IBM Plex Mono`, zero external CDNs.
  - Hardware Aqua (`#3BE5DC`) strictly for Caelus `Agent Hub` / `Personal BLE Badge` hardware LEDs (never web buttons; `Agent Hub` is a speaker-free, mic-free 3-tier Home `Agent Hub` [`Entry` / `Upgrade RK` / `Offline`] running the **Caelus Agent System & personal memory 24/7 locally at home** with zero third-party cloud storage, full `Crypto-Erase` on factory reset, lean `Caelus Native + Standard Local Zigbee` pre-install, and user-consented on-demand Hub plugins; `Badge` is a **100% personal BLE mic+speaker extension of the paired Phone** — dockless, inert out of phone BLE range, Match-on-Chip fail-closed fingerprint lock, recessed pinhole reset; `Caelus App` on the phone is the sole thin UI, BLE relay & JIT plugin consent controller with zero executable plugin code downloaded onto iOS/Android).
  - One-button exchange-ready **Light (`Circadian Liquid Glass`) ↔ Dark (`Nocturnal Velvet #101824`)** on `Caelus App` UI via `data-caelus-theme` (all Web UI / `$0/mo` Local Web UI browser dashboards, `Wall Voice Module`, and 1st-party peripheral SKUs retired; `Caelus Lamp` fenced in Lab / Pending).
  - Zero corner-horn top-borders, zero pure-black shadows, zero rounded web cards on A4 Swiss print paper, zero sandbox or premature paywall prices (`$149`, `$279`, `$99`, `¥680`, `$39–$89`, `$4.99`, `$9.99` — `PRICE-01`), and zero forbidden `HUB-P5` / `LAMP-P5` / **SOT v1.3 Bucket-1** claims (`TRUTH-01`).
  - **SOT v1.3 Two-Horizon Separation (Bucket-1 Bans vs. Bucket-2 Phase-3 Marketing):**
    - **Bucket 1 (Permanent Retirements & Compliance Bans — Blocked Everywhere via `TRUTH-01` / `TRUTH-06` / `LOGO-01`):** Strip and reject `多人一机` / `share one Badge` / `multi-member Badge` / `shared-device multi-user memory` / `dynamic biometric routing`, **cloud-stored personal memory / cloud scene backup**, **pre-installed unofficial 3rd-party brand plugins** (`pre-installed Tuya/Xiaomi/Aqara/Shelly`), **uncertified Matter box/page logos**, `Household Admin` / `family_invite_qr`, `Badge connects directly to Hub LAN/Wi-Fi`, `Wall Voice Module` (`墙面语音模块`), `without another app`, Hub `"built-in mic"` / `"mute switch"` / `"physical mute"`, and unqualified `"offline voice"` / `"multimodal local edge LLM"` claims.
    - **Bucket 2 (Progressive Phase-3 Marketing — Keep Truthfully Under v1.3 Physics):** Whole-family independent personal memory & preferences stay in Phase-3 marketing under v1.3 physics (**Agent System + personal memory run 24/7 locally on the Home `Agent Hub` with zero third-party cloud storage & `Crypto-Erase` on reset; each family member connects their own Phone + optional Personal BLE Badge as peers to the Hub, keeping memories isolated per member locally on the Hub with zero Household Admin**); Hub pre-installs ONLY `Caelus Native Protocol` + `Standard Local Zigbee` while 3rd-party plugins (`Shelly`, `Aqara`, `Tuya`, `Matter`, `Xiaomi`, `Midea`) install on-demand onto the Hub after single-step explicit user consent in `Caelus App`; `Offline Edition` provides local outage continuity via built-in local compute & edge model (text-only in Phase 1; lightweight local ASR / multimodal edge on R&D roadmap); Personal Agent ecosystem horizon stays honestly labeled `Planned` with a reserved safety valve.
  - **Dual-Track GTM, Zero-DTC & Ecosystem Display (`SOT v1.1–v1.3`):**
    - **Zero-DTC Hardware (`DTC-01`):** External `website` surfaces route through `prelaunch` alerts, crowdfunding regional hub fulfillment (`DDP`), or regional `Where to Buy` authorized dealers — never render non-negated `Add to cart`, `Buy now`, or `Checkout` CTAs outside an explicit `[data-channel-mode="onsite"]` container.
    - **Partner Fixtures (`FIXTURE-01`):** Official Native-Local Partner (`2–3s` pure local) preview cards using `[data-fixture]` MUST render a visible `Illustrative` / `Preview` / `示意` / `占位` label and contain **zero** retail currency symbols (`$`, `¥`, `€`, `£`).
    - **Referential Compatibility Only (`LOGO-01` & `TRUTH-06`):** List third-party cloud/agent ecosystems (`OpenAI`, `Meta Muse`, `Claude`, `Shelly`, `Aqara`, `Tuya`, `Xiaomi`, `Midea`, `Alexa`, `Matter`) strictly in a separate compatibility directory using plain-text wordmarks — zero third-party `<img alt>` / `<svg aria-label>` logo marks (`LOGO-01`), zero `"Works with Alexa"` / `"Works with Matter"` certification badges, Matter box logos, or `"official partner"` claims (`TRUTH-06`), jurisdiction-neutral trademark disclaimer, and unreleased integrations labeled `Planned`.
    - **Consumer Surface Quarantine (`TRUTH-04` & `TRUTH-05`):** While `Caelus App` retains the neutral Goose boot splash silently, never leak internal B2B ODM licensing prose (`Goose Agent Kernel`, `CSLH`, `承时利和`, `付费去标`, `deep-custom` — `TRUTH-04`) or `Quality LED` / `Aihomestyle` parent affiliation (`TRUTH-05`) onto external Caelus consumer pages.
- **Tune Within `aesthetic_levers` (`审美微调`):** Once the spec floor is locked, adjust photographic framing, visual focal rhythm, negative space, circadian atmosphere balance, and copy economy for the exact subject so the piece feels art-directed rather than templated.

### 3. Run Layer-0 Mechanical + Render Audit (Mandatory Before Hand-Off)
```bash
node /home/frank/caelus-brand/mcp/audit.mjs <file-or-url> --surface <surface> --render
```
Fix **every `FAIL`**, resolve unexpected spec-drift or motion/tactile `WARN`s (`SPEC-01`, `SPEC-02`, `ENG-08..10`, `RENDER-15`, `RENDER-16` CLS, `VI-14`), and visually inspect the `1440×900`, `1280×800`, and `375×812` screenshots directly via `read_file` before presenting work.
- **For `app_mobile` (React Native):** Static screenshots cannot verify spring glide, GPU transforms, or touch ergonomics—also run the mobile repo's mechanical invariant suite (`npm test` + `npm run sync:brand:check`) alongside real-device visual inspection.

### 4. Escalate High-Stakes & Multi-Round Work to the 4-Seat Evaluator Panel
For flagship launches, new app modules, packaging/QSG freezes, CEO decks, or `caelus-brand` `TRAIN` iterations, run the clean-room (`fork=None`) 4-seat review (**mandatory:** any multi-round UI/prototype iteration loop MUST run `evaluator-subtractor` at least once before hand-off):
- **`evaluator-brand`** (`Gemini 4 Neon`): Spec fidelity, Light/Dark cohesion, surface craft, asset seams.
- **`evaluator-writer`** (`Gemini 4 Neon`, unified with Studio `critic`): Plain-first clarity, voice, progressive disclosure, `L3` truth.
- **`evaluator-outsider`** (`Cross-model diversity, zero internal dogma`): Guards **Layer 3 (`审美微调`)** — catches rigid template stiffness and enforces world-class studio taste.
- **`evaluator-subtractor`** (`Blind PNGs + 1-sentence primary_task + optional protected_invariants (<=5 bullets) ONLY; zero numeric scores; subtract-only`): Outputs `PASS | CUT_REQUIRED` via **Occam's Three Questions** (1. Single-task interrogation, 2. Default-guilty deletion trial, 3. `<= 2` interaction primitives per card) while exempting persistent app-shell navigation, companion identity/emotion, and declared core metaphors from `DELETE`/`HIDE`. Never reads HTML/CSS/specs; forbidden from suggesting additions; prescriptions are triaged against PRD `必须` boundaries.
