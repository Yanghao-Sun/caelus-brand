---
name: caelus-brand
description: Official Caelus Brand & Visual Identity skill (replaces Hallmark for all Caelus work). Use whenever creating, redesigning, or auditing any Caelus web page, Product UI (Local Web UI, onboarding, account portal), executive report/brief, marketing collateral, print manual, or packaging. Queries the caelus-brand MCP for canonical tokens, B01 SVG wordmark, surface guidelines, starter patterns, art-direction specs, and runs deterministic brand_audit --render before delivery.
version: 1.2.0
---

# Caelus Brand — Visual Identity & Multi-Surface Design Execution

Every Caelus artifact — website, Local Web UI, executive brief, print manual, or retail box — speaks one calm, unmistakable visual language: **privacy, warmth, and tranquility**, anchored in the Circadian Daylight palette, `Plus Jakarta Sans` + `IBM Plex Mono`, and the canonical **`B01 · Flagship Balanced`** SVG wordmark.

## Mandatory 4-Step Workflow

### 1. Ground via `caelus-brand` MCP (Never Guess Tokens from Memory)
Before writing HTML, CSS, React, or art prompts:
1. Identify the exact surface: `website` | `product_ui` | `brief_report` | `collateral_print` | `packaging` | `lamp_maker`.
2. Query `caelus-brand` MCP (or run `node /home/frank/caelus-brand/mcp/server.mjs`):
   - `brand_get_guidelines(topic="core")` + `brand_get_guidelines(topic="color")` + `brand_get_guidelines(topic="<surface>")`
   - `brand_get_tokens(format="css")` (or `tailwind` / `print_cmyk` / `fonts_embedded_css` for standalone offline HTML/PDF)
   - `brand_get_logo(variant="master")` (or `ivory` on Night/dark surfaces)
   - `brand_get_pattern(pattern_id="<matching_pattern>")`
   - `brand_get_asset_spec(kind="...")` whenever placing photography, hardware renders, line art, or QR codes.

### 2. Build With Non-Negotiable House Laws
- **Logo:** Always inline or reference the exact **`B01` SVG** (`C Λ E L U S .`). Never typeset `CAELUS` as plain text.
- **Offline Fonts:** Use self-hosted `Plus Jakarta Sans` + `IBM Plex Mono` + system CJK stack — **zero external Google Fonts / CDNs**.
- **Color Restraint:** Use `--caelus-*` tokens exclusively. Keep `--caelus-hw-aqua` (`#3BE5DC`) strictly on physical hardware LEDs/OLEDs. Never combine thick `border-top` with `border-radius >= 8px` (corner-horn ban).
- **Surface Fidelity:**
  - *Website:* Full Circadian Sky on flagship home; Dawn-to-Ivory Daylight Envelope on inner pages; AA+ Night footer (`#A9B5CE` min muted ink).
  - *Product UI:* One-button exchange-ready Light (`Circadian Liquid Glass`) ↔ Dark (`Nocturnal Velvet`, `#101824` OLED) via `data-caelus-theme` + `<CaelusThemeToggle />`, direct on-tile Kelvin dimming, `<CaelusRotaryDial />` sheets, Gen-1 Voice Module capsule on Home, Silent Success, `>= 3:1` input borders, `:active` tactile press, `44px+` touch targets, zero cloud-login lockouts.
  - *Briefs/Reports:* `100svh` one-frame-one-thought chapters, `~76svh` paced pinned scrollytelling, fluid zero-scrollbar charts, Dawn opening wash, filled Dusk active pills, clickable jargon popovers, unambiguous dates (`Feb 4` / `2月4日`).
  - *Collaterals/Print:* Locked physical aspect ratios (`135×178mm` pocket or A4/Letter), Dawn covers + Ivory interiors, text-free Dusk line art (`mix-blend-mode: multiply`), crisp rounded photos or alpha cutouts (**never radial vignette halos or cool-grey photo rectangles on Dawn**).
  - *Lamp (`Tribe A`):* Shared `B01`/Ivory/Dusk family in workbench dialect + mandatory `demo_only` proof-tier disclosure.
- **Public Truth Guardrails:** Never expose sandbox placeholder prices (`$149`, `$279`, `$39–$89`, `$4.99`, `$9.99`) or forbidden `HUB-P5` / `LAMP-P5` claims (`offline LLM voice`, `cloud scene backup`, `adaptive routines`, `Dial Controller`, `Sense Pair`).

### 3. Run Layer-0 Mechanical + Render Audit (Mandatory Before Hand-Off)
Run `brand_audit` (via MCP or CLI):
```bash
node /home/frank/caelus-brand/mcp/audit.mjs <file-or-url> --surface <surface> --render
```
Fix **every `FAIL`** and inspect the captured `1440×900`, `1280×800`, and `375×812` screenshots directly via `read_file` before presenting work.

### 4. Escalate High-Stakes Work to the 3-Seat Evaluator Panel
For flagship launches, packaging/QSG freezes, CEO decks, or `caelus-brand` `TRAIN` iterations, run the clean-room (`fork=None`) 3-seat review:
- **`evaluator-brand`** (`Gemini 4 Neon`): House VI fidelity, surface craft, asset seams.
- **`evaluator-writer`** (`Gemini 4 Neon`, unified with Studio `critic`): Plain-first clarity, voice, progressive disclosure, `L3` product truth.
- **`evaluator-outsider`** (`Claude Opus 5.5 High`, zero internal rules): 5-second stranger test & external studio taste ceiling.
