# Caelus Brand & Visual Identity System (`@caelus/brand` · v1.5.0)

> **Single source of truth** implementing Caelus's three-layer production model: **Design System Spec (`specs/*.json` + `tokens/components.css`) + Canonical Starter Templates (`patterns/*`) + Aesthetics-Based Micro-Tuning (`aesthetic_levers`) → Evaluator Loop (`brand_audit` + 4-Seat Panel)**.

- **Live Visual Guide:** Open [`docs/index.html`](./docs/index.html) locally or via GitHub Pages (`https://yanghao-sun.github.io/caelus-brand/`) — 100% self-contained, zero external CDNs.
- **Locked Master Wordmark:** **`B01 · Flagship Balanced`** (`logos/caelus-b01-master.svg`, `6.1875:1`, crossbar-less sky-arch `Λ` + orbital period `.`).
- **Offline Typography:** Self-hosted `Plus Jakarta Sans` (`300–700`, SIL OFL 1.1) + `IBM Plex Mono` (`400/500`) + native CJK stack.
- **Zero-Build React Primitives:** Standard ESM `.js` + TypeScript `index.d.ts` + `"use client"` under `@caelus/brand/react` (no JSX transpilation required in `node_modules`).
- **Zero External npm Dependencies:** MCP server and SPA-aware Layer-0 Chromium CDP auditor run natively on **Node.js `>= 22.0.0`**.

---

## Repository Layout

```text
caelus-brand/
├── docs/
│   └── index.html                  # Permanent single-file interactive Brand & VI Guide (GitHub Pages)
├── logos/
│   ├── caelus-b01-master.svg       # Canonical B01 wordmark (fill="currentColor")
│   ├── caelus-b01-dusk.svg         # Positive Dusk (#1F3056) for light surfaces & print
│   ├── caelus-b01-ivory.svg        # Reversed Ivory (#F9F7F4) for Night & dark photography
│   ├── caelus-b01-black.svg        # Monochrome (#111111) for laser-etch / regulatory marks
│   ├── caelus-b01-monogram.svg     # 128×128 square monogram for favicons & <88px targets
│   └── usage.md                    # Clear-space (0.5× H), min sizes (88px / 18mm), color locks
├── specs/                          # Machine-readable Design System Specifications (queried via brand_get_spec)
│   ├── foundations.json            # 4px grid, concentric radius ladder, 6-tier glass opacity/blur, z-index, 8 states, universal motion_laws
│   └── surfaces.json               # Per-surface numeric matrices (app_mobile, app_desktop, website, brief_report, keynote, pocket, A4, packaging, lamp)
├── tokens/
│   ├── tokens.css                  # Canonical :root Light/Dark CSS vars (OKLCH+Hex), input borders, reduced-transparency fallback
│   ├── components.css              # Drop-in surface component recipes (.caelus-tile, .caelus-floating-nav, .caelus-pill, .caelus-btn-*)
│   ├── tokens.json                 # W3C Design Tokens JSON (Circadian Sky, Ink, Kelvin, Light/Dark Themes, CMF, Scale)
│   ├── tailwind.preset.js          # Drop-in Tailwind CSS preset mapped to --caelus-* vars
│   └── print-cmyk.json             # Uncoated FOGRA39/GRACoL CMYK values, paper stocks & trim geometry
├── react/                          # Zero-build ESM React primitives ("use client" + index.d.ts)
│   ├── index.js                    # Barrel export for @caelus/brand/react
│   ├── index.d.ts                  # Full TypeScript declarations
│   ├── CaelusWordmark.js           # Canonical B01 inline SVG wordmark
│   ├── CaelusThemeToggle.js        # One-button Light <-> Dark toggle + useCaelusTheme hook
│   ├── CaelusRotaryDial.js         # Interactive 270° rotary luminance / curtain dial
│   ├── CaelusSwitch.js             # Accessible >=44px tactile switch (Light/Dark auto)
│   ├── CaelusSlider.js             # Precision range & Kelvin-aware volumetric scrubber slider
│   ├── CaelusStatusPill.js         # Scoped connectivity & telemetry status pill
│   ├── CaelusDrawer.js             # Accessible frosted/smoked-glass inspector / bottom sheet
│   ├── CaelusModal.js              # Destructive confirmation modal (focus trap + safe default)
│   └── CaelusToast.js              # Calm live-region toast notification
├── fonts/
│   ├── fonts-embedded.css          # Base64 WOFF2 @font-face bundle for offline single-file HTML/PDF
│   ├── PlusJakartaSans-Variable-Latin.woff2
│   ├── IBMPlexMono-400-Latin.woff2
│   └── IBMPlexMono-500-Latin.woff2
├── assets/
│   └── hub-two-piece-anatomy.svg   # Canonical Dusk (#1F3056) orthographic 2-piece line art
├── assets-spec/                    # Art direction for photography, technical line art & iconography
├── guidelines/                     # 00-core-identity through 08-dialect-lamp-maker
├── patterns/                       # 9 starter HTML/JSX shells indexed by patterns/index.json
│   ├── react-hub-console.jsx       # React + Tailwind desktop Caelus App shell
│   ├── react-mobile-companion.jsx  # React + Tailwind mobile Caelus App shell
│   └── *.html                      # Website, Brief, 16:9 Keynote, Pocket Booklet, A4 Swiss, Lamp Lab shells (+ deprecated legacy web-ui file)
├── agents/
│   └── evaluator-subtractor.md     # Clean-room blind Occam subtraction seat (PNG + primary_task only)
├── skills/caelus-brand/SKILL.md    # Agent skill instructions (replaces third-party design skills)
├── mcp/
│   ├── server.mjs                  # Read-only JSON-RPC 2.0 MCP server (stdio + optional HTTP)
│   ├── audit.mjs                   # Layer-0 deterministic static + headless Chrome CDP auditor
│   └── audit.test.mjs              # Node built-in test suite
├── manifest.json                   # Machine-readable brand manifest & evaluator roster
└── package.json                    # Package exports & CLI binaries
```

---

## 1-Minute Setup

### 1. Frontend Engineers (CSS / Tailwind / React Primitives)

Install `@caelus/brand` directly from GitHub (or via a local workspace path such as `npm install file:../caelus-brand`):

```bash
npm install github:Yanghao-Sun/caelus-brand
```

Import the canonical offline fonts and design tokens in your app entrypoint:

```js
import "@caelus/brand/fonts-embedded.css";
import "@caelus/brand/tokens.css";
```

Extend Tailwind with the official preset (`tailwind.config.js`):

```js
import caelusPreset from "@caelus/brand/tailwind.preset.js";

export default {
  presets: [caelusPreset],
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
};
```

#### React Primitives (`@caelus/brand/react`)

Zero-build ESM `.js` components with TypeScript declarations (`index.d.ts`) and `"use client"` directives (works natively in Vite, Next.js App Router, and Node SSR):

```tsx
import { useRef, useState } from "react";
import {
  CaelusWordmark,
  CaelusSwitch,
  CaelusSlider,
  CaelusStatusPill,
  CaelusDrawer,
  CaelusModal,
  CaelusToast,
} from "@caelus/brand/react";

export function RoomPanel() {
  const [on, setOn] = useState(true);
  const [level, setLevel] = useState(72);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <section>
      <header>
        <CaelusWordmark height={18} />
        <CaelusStatusPill tone="hardware_live">Hub · Local LAN</CaelusStatusPill>
        <CaelusStatusPill tone="cloud">WhatsApp Bridge · Connected</CaelusStatusPill>
      </header>

      <CaelusSwitch checked={on} onChange={setOn} label="Living Room Lamp" />
      <CaelusSlider
        label="Brightness"
        value={level}
        unit="%"
        variant="scrubber"
        active={on}
        onChange={setLevel}
        onChangeCommitted={(v) => setToast(`Brightness set to ${v}%`)}
      />

      <CaelusDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Living Room Lamp" side="right">
        <p>Zigbee 3.0 · Local LAN control</p>
      </CaelusDrawer>

      <CaelusModal open={resetOpen} onClose={() => setResetOpen(false)} title="Factory Reset Hub?" initialFocusRef={cancelRef}>
        <button ref={cancelRef} type="button" onClick={() => setResetOpen(false)}>Keep Settings</button>
      </CaelusModal>

      <CaelusToast message={toast} position="bottom-right" />
    </section>
  );
}
```

Available package exports (`package.json`):
- `@caelus/brand/react` (9 zero-build ESM primitives + `useCaelusTheme` + `index.d.ts`)
- `@caelus/brand/tokens.css`, `@caelus/brand/components.css`, `@caelus/brand/tokens.json`, `@caelus/brand/tailwind.preset.js`, `@caelus/brand/print-cmyk.json`
- `@caelus/brand/specs/foundations.json`, `@caelus/brand/specs/surfaces.json`
- `@caelus/brand/fonts-embedded.css`
- `@caelus/brand/logos/b01-master.svg`, `b01-dusk.svg`, `b01-ivory.svg`, `b01-monogram.svg`

### 2. AI Agents & Marketing Colleagues (MCP Server)

`caelus-brand` ships a strictly **read-only, contractor-safe MCP server** over `stdio` (default) or Streamable HTTP (`--http`).

Add to your **Antigravity**, **Cursor** (`~/.cursor/mcp.json`), **Claude Code**, or **Codex** MCP config:

```json
{
  "mcpServers": {
    "caelus-brand": {
      "command": "node",
      "args": ["/absolute/path/to/caelus-brand/mcp/server.mjs"]
    }
  }
}
```

Or run the local HTTP endpoint (`POST http://127.0.0.1:8791/mcp`, `GET /health`):

```bash
npm run mcp:http
```

**Exposed MCP Tools (8 read-only tools):**
1. `brand_status` — Version, locked B01 geometry, typography stack, surfaces, and evaluator roster.
2. `brand_get_tokens` — Fetch `css`, `components_css`, `tailwind`, `json`, `print_cmyk`, or `fonts_embedded_css`.
3. `brand_get_spec` — Fetch machine-readable Design System Specs (`foundations`, per-surface matrices, `motion_laws`, locked `invariants`, and `aesthetic_levers`).
4. `brand_get_logo` — Fetch `master`, `dusk`, `ivory`, `black`, or `monogram` SVG + optional usage rules.
5. `brand_get_guidelines` — Read guidelines (`core`, `color`, `typography`, `website`, `product_ui`, `brief_report`, `collateral_print`, `packaging`, `lamp_maker`).
6. `brand_get_pattern` — List or fetch canonical HTML/JSX starter shells (`daylight-envelope-page`, `ceo-chapter-brief`, `keynote-deck`, `local-web-ui-dashboard`, `react-hub-console`, `react-mobile-companion`, `pocket-booklet-print`, `a4-swiss-spec-sheet`, `lamp-maker-sheet`).
7. `brand_get_asset_spec` — Art-direction rules (`photography`, `technical_line_art`, `iconography`, `logo_usage`, `anatomy_svg`).
8. `brand_audit` — Run Layer-0 static + optional headless Chrome CDP visual verification.

---

## Layer-0 Deterministic Auditor (`caelus-brand-audit`)

Run mechanical token, accessibility, copy-truth, and multi-viewport Chrome render checks from the CLI (or via `brand_audit` MCP):

```bash
# Public webpage (static + 1440×900 / 1280×800 / 375×812 render & screenshots)
node ./mcp/audit.mjs ./path/to/page.html --surface website --render --shots ./audit-shots

# Internal guide or executive brief (disables external public-price/domain wall)
node ./mcp/audit.mjs ./docs/index.html --surface website --internal --render --shots ./shots
node ./mcp/audit.mjs ./brief.html --surface brief_report --internal --render

# Print collateral (enforces @media print, locked aspect ratio, zero vignette halos)
node ./mcp/audit.mjs ./sheet.html --surface collateral_print --render

# Machine-readable JSON report
node ./mcp/audit.mjs ./page.html --surface product_ui --render --json
```

**Supported `--surface` targets:** `website` · `product_ui` (`app_mobile` / `app_desktop`) · `brief_report` · `keynote` · `collateral_print` (`collateral_a4` / `collateral_pocket`) · `packaging` · `lamp_maker`.

**What Layer-0 (`v1.5.0`) catches automatically:**
- **Engineering & tactile craft floor:** `transition: all`, layout-reflow transitions (`left/top/width/height/margin/padding`), `overflow-x: hidden`, `100vw`, missing `:focus-visible` or `prefers-reduced-motion`, ungated `:hover` outside `@media (hover: hover) and (pointer: fine)` (`ENG-08`), bare `100vh` without `100dvh`/`100svh` (`ENG-09`), `0.01ms` reduced-motion feedback wipes (`ENG-10`), and external CDN links.
- **VI & token hygiene:** Raw hex leaks outside `:root`, corner-horn thick top borders on rounded cards, forbidden fonts (`Inter`/`Roboto`/`Arial`), light body weights (`< 400`), Hardware Aqua (`#3BE5DC`) misuse outside hardware telemetry, plain-text `CAELUS` wordmarks, emoji UI icons, and non-`1.5px` 24×24 SVG icon strokes.
- **Headless Chrome CDP render & SPA-hydrated auditing (`v1.5.0`):** True React/SPA post-hydration auditing over live `document.body.innerText` & rendered DOM (closing `<div id="root"></div>` blind spots), sRGB/OKLCH WCAG AA contrast verification, live Cumulative Layout Shift (`RENDER-16`), `B01` rendered aspect-ratio & min-width lock (`RENDER-12`), `Plus Jakarta Sans` + `IBM Plex Mono` `<code>` font verification (`RENDER-13`), horizontal overflow across desktop/tablet (`768px`)/mobile (`375px`), clipped button/bar text, sub-`10.5px` desktop micro-text, sub-`44×44px` mobile touch targets (`RENDER-10`), duplicate `.status-live` connectivity pills, sticky-header heading occlusion, missing mobile `<h1>`, `product_ui` demo-harness leak & EE-jargon guards, chapter bleed, `@media print` emulation + `1280px` booklet spread clipping guard (`PRINT-06` / `RENDER-11`), and A4 `<= 220` words/side editorial budget (`COPY-03`).
- **Public truth guardrails (default external mode):** Sandbox placeholder prices, forbidden `HUB-P5` / `LAMP-P5` claims (negation-aware), unapproved contact domains, dead legal anchors, and consumer jargon leaks.

Run the built-in unit test suite:

```bash
npm test
```

---

## 4-Seat Evaluator Architecture

For flagship launches, packaging/QSG freezes, executive decks, multi-round UI/prototype loops, and `caelus-brand` iteration rounds, Layer-0 deterministic verification is paired with a clean-room (`fork=None`) **4-Seat Evaluator Panel**:

| Layer / Seat | Role | Model Allocation | Focus |
| :--- | :--- | :--- | :--- |
| **Layer 0** | `brand_audit` | Deterministic Node + Chrome CDP | Zero-tolerance floor: tokens, WCAG AA+, layout geometry, public truth, screenshots |
| **Seat 1** | `evaluator-brand` | Gemini 4 Neon | Caelus VI fidelity, surface craft, Circadian atmosphere, asset seams, `B01` discipline |
| **Seat 2** | `evaluator-writer` | Gemini 4 Neon (unified with Studio critic) | Plain-first clarity, voice (`Brand != Frank`), progressive disclosure, `L3` product truth |
| **Seat 3** | `evaluator-outsider` | Claude Opus 5.5 High (clean-room) | Zero-dogma 5-second stranger test & external world-class studio taste ceiling |
| **Seat 4** | `evaluator-subtractor` | Clean-room blind (`PNG + primary_task` only, zero scores) | `PASS \| CUT_REQUIRED` via Occam's 3 Questions: single-task focus, default-guilty deletion trial, `<= 2` interaction primitives/card (subtract-only) |

---

## Non-Negotiable House Guardrails

1. **Always inline the `B01` SVG** — never typeset `CAELUS` as plain text. Minimum `88px` digital / `18mm` print; use `caelus-b01-monogram.svg` below `88px`. (`Caelus App` additionally retains CSLH's neutral Goose Agent Kernel mark on the boot splash by choice.)
2. **Zero external CDNs** — self-host `Plus Jakarta Sans` + `IBM Plex Mono` (`fonts/fonts-embedded.css`) so `Caelus App` and standalone HTML/PDF deliverables render identically everywhere (`Local Web UI` / `$0/mo` browser dashboards are 100% retired).
3. **Hardware Aqua (`#3BE5DC`) is hardware-only** — strictly physical `Agent Hub` / `Badge` LED telemetry, dark `#101824` hardware indicators, and `<= 12px` live hardware status dots.
4. **Medium-native craft** — zero corner-horn top borders on rounded cards, zero fuzzy radial vignette masks or grey studio boxes on Dawn, and zero rounded SaaS UI cards on uncoated A4 print paper.
5. **Product & public truth separation (Canonical SOT v1.4)** — commercial focus is strictly the **3 Core Products**: `Caelus App` (sole thin UI, BLE relay & Two-Channel integration controller — **Apple 2.5.2** zero executable plugin code on iOS/Android + **Apple 5.1.2** JIT consent & LAN-only `ASWebAuthenticationSession` / Custom Tabs), 3-tier Home `Agent Hub` (Entry / Upgrade RK / Offline, zero mic/speaker, running the **Caelus Agent System + slimmed embedded Home Assistant Core `Apache 2.0`** & strictly local personal memory 24/7 at home with zero third-party cloud storage, `Crypto-Erase` on reset, lean EU CRA SBOM pre-installing ONLY `Caelus Native + Standard Local Zigbee`, Channel A open local LAN JIT `Agree & Add`, and Channel B LAN-only local HA Open-Bridge hand-off under the Iron Law *manual user onboarding → autonomous daily Agent control*), and dockless `Personal BLE Badge` (BLE-only to paired phone, Match-on-Chip fail-closed fingerprint lock, recessed pinhole reset). Market **ONLY `Caelus Native + Standard Local Zigbee (+ Matter post-CSA-certification) + Open Local Home Assistant Compatibility`** with clean Apache 2.0 attribution; zero 1st-party peripheral SKUs, zero retired `多人一机` / `Wall Voice Module` / `Local Web UI` claims, zero white-labeled `"Official Add Tuya/Xiaomi"`, zero Nabu Casa piggybacking, zero pre-installed HACS/unofficial clouds, zero autonomous Agent plugin installs, and zero unauthorized Tuya/Xiaomi/Aqara/Matter/HomeKit/HA/Nabu Casa logos or endorsement claims. Keep `Caelus Lamp` (`Tribe A` maker, `In Lab / Pending`, `demo_only`) untouched in Lab; never expose staging sandbox prices or unapproved public contact domains.
