# 02 — Typography, Bilingual Harmony & Copy Economy

## 1. Canonical Font Stack (100% Offline-Capable)
- **Primary Latin & UI:** `"Plus Jakarta Sans"` (self-hosted Variable WOFF2 `300..700`, SIL OFL — ~27 KB; embed via `fonts/fonts-embedded.css` in standalone HTML reports, QSG manuals, and `Caelus App` shells so zero CDN calls are ever needed). Fallback: `"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif`.
- **CJK Stack:** `"PingFang SC", "Noto Sans CJK SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`.
- **Technical / Tabular Mono:** `"IBM Plex Mono"` (`400` & `500`, SIL OFL — ~15 KB each). Always set `font-variant-numeric: tabular-nums` on numbers that align or update.
- **Monospace Restraint Law:** Use `IBM Plex Mono` **ONLY** for standalone telemetry cells, table columns, codes, IP/network telemetry, timestamps (`BJT`), running folios (`01 / 12`), and code/ID badges. **NEVER** set multi-line prose sentences, descriptive spec text, giant KPI noun phrases (e.g., `24 signals` — keep the number tabular/mono or clean light sans and the noun label in `Plus Jakarta Sans`), or simple status text (e.g., `Off`, `Ready`) in monospace.
- **Inline Prose Numerals Rule:** When dates (`Dec 30`), measurements (`142 KB`), or voltages (`100–240V USB-C`) sit inline inside running prose sentences, keep them in **`Plus Jakarta Sans` with `font-variant-numeric: tabular-nums`** (`.caelus-num`) instead of switching to `IBM Plex Mono` mid-sentence — eliminating awkward double-width optical gaps inside flowing copy.
- **Mobile UI ASCII Apostrophe Hygiene:** In English mobile UI labels and short controls, use plain ASCII apostrophes (`'`, `U+0027`) rather than typographic curly `’` (`U+2019`) — CJK-locale Android OEM ROMs often fall back to full-width CJK metrics for curly apostrophes and clip compact buttons.
- **Forbidden Fonts:** Never use `Inter`, `Roboto`, `Arial`, `Space Grotesk`, or generic serif-italics inside headings.

## 2. Weight & Optical Scale Discipline
| Role | Size | Weight (EN & ZH) | Line-Height | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`h1`)** | `clamp(2.25rem, 3.2vw + 0.85rem, 3.5rem)` | **`300` Light** (`400` in ZH if <40px) | `1.12` (ZH `1.20`) | `-0.02em` | Calm architectural authority — **ban fragile `200` ultralight** |
| **Section Head (`h2`)** | `clamp(1.75rem, 2.2vw + 0.85rem, 2.5rem)` | **`400` Regular** | `1.20` (ZH `1.26`) | `-0.015em` | One weight, one ink color (`--caelus-ink`) |
| **Card / Subhead (`h3`)** | `clamp(1.25rem, 0.8vw + 0.95rem, 1.5rem)` | **`500`–`600`** | `1.30` | `-0.01em` | Crisp scan anchor |
| **Lead / Subtitle** | `clamp(1.0625rem, 0.35vw + 0.95rem, 1.2rem)` | **`400` Regular** | `1.55` | `0` | `--caelus-ink-2`, max `36–48ch` |
| **Body Copy** | `1rem` (`16px` web/report; `14–14.5px` pocket print) | **`400` Regular** | `1.60` (ZH `1.68`) | `0` | **Never drop below `400` on body copy** (fixes Windows/non-Retina fragility) |
| **Section Kicker** | `0.8125rem` (`13px`) | **`600` Semibold** | `1.3` | `0` | Sentence-case `--caelus-accent` (like QSG `Step 1` / `In the box`) — calm, never shouty uppercase pill clutter |
| **Footer / Print Folios & Legal Metadata** | `0.75rem`–`0.8125rem` (`11px` mono print) | **`500` Medium** | `1.4` | `0.06em–0.12em` uppercase | The *only* places small uppercase tracking is permitted: footer column headers, packaging compliance blocks, and Swiss print running folios / figure captions (`IBM Plex Mono 11px`) |

## 3. Copy, Word Budgets & Information-Loading Economy
1. **Plain-First Billboard Discipline & Zero Consumer Jargon:**
   - Lead with the felt human truth or core decision in one clean sentence (`<= 12–16` words in EN, `<= 18–22` chars in ZH).
   - **Ban LLM Copy Clichés & Line-Break Crimes:** Never repeat `"X — never Y"` antithesis formulas across consecutive section headings, and NEVER let an em-dash wrap onto the start of line 2 of a display headline (`—across...` — use clean punctuation or `<span style="white-space:nowrap">` / rewrite concisely).
   - **Consumer vs. Internal Jargon Wall:** On external `website`, `collateral_print`, and `packaging` surfaces targeting Tribe B homeowners, **BAN raw factory/internal terms** (`Tribe A/B`, `Pillar`, `LLM`, `SKU`, `MQTT`, `PCBA`, `BOM`, `CMF`, `SoftAP`, `EVT`, `DVT`, `ODM`, `YAML`, `WAN`, `ID Freeze`, `Pre-freeze`, `Wave 1`, `local-first`, `170gsm`). Translate them into human benefit (*"working hardware prototypes"*, *"matte finishes"*, *"direct browser setup"*, *"initial launch regions"*, *"no config files"*).
   - Never repeat the same selling-point triad (e.g., `2–3s` local response, 3-tier `Agent Hub`, private Fingerprint PTT `Badge`) 4–6 times across one page — assign each proof point ONE strong home section.
   - Qualify pre-launch campaign dates honestly (`"Target: Mar 2, 2027"`) whenever upstream kill-switches remain open.
2. **Hard Word Budgets & Progressive Disclosure:**
   - **Brief Hero:** `<= 90` visible prose words (excluding compact KPI/chip metadata). **Scrollytelling Beat Card:** strictly `<= 35` prose words EN / `<= 55` chars ZH. **A4 Fact Sheet:** strictly `<= 220` total visible words per side (preventing duplicate spec lists and print crowding).
   - Use inline dotted jargon popovers **sparingly** (only on genuinely unfamiliar domain acronyms on first appearance — never litter every sentence with dotted squiggles, and ensure popovers collision-flip without obscuring body copy or neighboring titles!).
   - Move deep tables, formulas, and raw glossaries into collapsed `<details>` appendices with natural editorial headings (e.g., *"Supporting Ledgers & Risk Breakdown"* — never *"Collapsed Appendices"*).
3. **Date & Unit Unambiguity:**
   - Never write bare `2/4` beside numeric KPIs like `+10` / `-8` (reads like a fraction "2 of 4"). Write **`Feb 4`** (EN) or **`2月4日`** (ZH), and display Shanghai timestamps explicitly as **`BJT (UTC+8)`**.
4. **Voice Separation (`Brand != Frank`):**
   - **Caelus Official Brand:** Warm, unhurried, concrete, understated confidence. Zero invented facts, zero corporate hype (*"revolutionary / cutting-edge / seamless"*).
   - **Frank Personal Voice:** Candid builder trade-offs and quiet curiosity — zero invented personal memories.
