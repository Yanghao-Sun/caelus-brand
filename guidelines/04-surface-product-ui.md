# 04 — Surface B: Software & Product UI/UX (Agent Hub Web Console, Mobile Companion & Voice Module OLED)

**Job:** Caelus consumer Hub requires **zero mandatory proprietary mobile app** — the browser-based **Local Web UI (`$0/mo` offline)**, hosted **Agent Hub Web Console**, phone-first **Mobile Companion / PWA**, browser onboarding flow, and **Voice Module OLED** *are* the living software surface. Every screen ships on a **unified, one-button exchange-ready Light ↔ Dark theme contract** built from **one single React codebase** (`data-caelus-theme="light" | "dark"`), pairing **Circadian Liquid Glass (Light)** with **Nocturnal Velvet & Living Light (Dark)** so the software feels like touching a warm, quiet household instrument day and night.

---

## 1. Unified One-Button Light ↔ Dark Theme & Adaptive Surface Tiering (`v1.5.0`)

One single React component tree powers both themes with **zero JSX branching** and **< 1ms zero-layout-shift exchange**:

- **Light Theme — Circadian Liquid Glass (`data-caelus-theme="light"`, default):**
  - Living multi-stop **Circadian Sky Atmosphere** (`data-caelus-atmosphere="morning | focus | evening"`) refracts through optical frosted glass (`--caelus-glass-bg`, `backdrop-filter: blur(24px) saturate(1.45)`, `1px` specular top highlight `--caelus-glass-specular`).
  - Calibrated Kelvin light physics illuminate active tiles (`2700K` warm amber wash + dark-on-amber `> 7:1` icon orb, `3500K` soft ivory, `4500K` sky daylight, Dusk curtain) — never flat dark-navy circles over warm lamps.
- **Dark Theme — Nocturnal Velvet & Living Light (`data-caelus-theme="dark"`):**
  - Rooted natively on canonical **`--caelus-oled` (`#101824`)** and deep velvet (`#162134`) for zero bedroom glare after sunset, matching the physical Gen-1 Wall Voice Module OLED seamlessly.
  - OFF devices sink quietly into recessed velvet; ON lights emit physically truthful warm Dawn candlelight luminance (`#EBA85A` / `#F2C6B0`) — **never** neon purple or cold SaaS cyan.
  - All semantic badges (`--caelus-ok-*`, `--caelus-warn-*`, `--caelus-danger-*`), switches (`--caelus-switch-*`), drawers, modals, and toasts flip automatically inside `[data-caelus-theme="dark"]`.
- **One-Button & Auto Switching (`useCaelusTheme` + `<CaelusThemeToggle />`):**
  - Expose a single `44×44px` Sun/Moon toggle (`<CaelusThemeToggle variant="icon" | "pill" />`) in the app header for instant one-tap switching, plus a 3-way `Light · Auto · Dark` segmented rocker (`variant="segmented"`) in Hub/System settings.
- **Zero-Blur Low-End & Single-Bundle Adaptive Tiering (`full` Glass ↔ `lite` Matte):**
  - On Web, `@media (prefers-reduced-transparency: reduce)` automatically swaps optical glass for matte architectural porcelain (Light) / solid velvet (Dark) so old wall tablets and low-power LAN browsers maintain 60fps and AAA contrast.
  - On Native Mobile, ship one adaptive bundle (`surfaceStyle="auto"` / `performanceTier="auto"`) that selects `full` optical glass on capable flagships and `lite` zero-blur matte porcelain/velvet on constrained/low-RAM hardware with identical token hierarchy.

---

## 2. Seven Non-Negotiable Software UI/UX Laws

1. **Software Voice != Marketing Pitch:** Once a homeowner opens their console or mobile view, stop pitching them in subheaders (`"Zero proprietary mobile app"`, repeating `"$0/mo"` 4× per screen). Keep controls terse, concrete, and calm.
2. **Above-the-Fold & Anti-Card-itis Law:**
   - **Desktop Consoles:** Prioritize the live workspace, room controls, or operational table immediately above the fold — NEVER push live controls below the fold by stacking marketing disclaimers, banner paragraphs, or oversized KPI summary cards. Use whitespace and `1px` hairlines (`--caelus-border-subtle`) to separate operational sections instead of nesting boxes inside boxes.
   - **Mobile Companion:** NEVER duplicate a rotary dial and a visible linear slider for the same parameter in a single sheet (let `<CaelusRotaryDial />` carry the parameter with `±10%` buttons and accessible ARIA slider semantics), and strictly enforce bottom scroll padding `>= 128px` (`pb-32`) so bottom tiles and actions never clip behind `.caelus-floating-nav`.
3. **Strict Prototype-Harness Separation Law:** NEVER place developer/demo toggles (`Simulate Internet Outage`, `Simulate Mic Mute`) inside production sidebars, Settings pages, or hardware device cards. Put preview controls strictly in an isolated external studio harness (`[data-preview-harness]`) outside `[data-product-shell]`.
4. **Single Connectivity Pill Law:** Display **one** live connectivity status pill per viewport (`Local LAN` vs. `Cloud AI`) — never duplicate identical pills in both the sidebar and top-right header.
5. **Hardware Aqua Scope Law (`CaelusStatusPill`):** Use `tone="hardware_live"` (`6px–7px` `--caelus-hw-aqua` telemetry dot) **strictly** for Caelus Hub / Voice Module live hardware status. Third-party vendor bridges (`Tuya`, `Alexa`, `Google Home`) and linked chat channels (`WhatsApp`, `Telegram`, `Slack`) MUST use `tone="cloud"` (calm `--caelus-accent` Slate dot) — never aqua.
6. **Consumer Plain-Language Software Glossary + Silent Success:** Ban raw EE/backend jargon on household controls (`Relay state: Open`, `Hardware mic line open`, `Cloud NL`, `deep-link handoff`, `Unbind`, or unconfirmed wake words like `"Hey Caelus"`). Apply **Silent Success**: when a tap visibly changes a tile or scene, do **not** fire a redundant toast — reserve toasts for blocked offline actions, exports, or non-visible effects.
7. **Accessible Dialog, Tactile Micro-States & Factory Reset Law:**
   - Every interactive control carries a tactile `:active` micro-press (`caelus-press`), visible `:focus-visible` ring, `>= 44×44px` mobile hit target, and `>= 3:1` input edge contrast (`--caelus-input-border`, WCAG 1.4.11).
   - **Slide-Over Inspector / Bottom Sheet (`CaelusDrawer`)** hosts the signature **`<CaelusRotaryDial />`** (270° interactive luminance/curtain arc + calibrated Kelvin halo + `±10%` step buttons + native ARIA slider semantics — never pair it with a duplicate visible linear slider for the same parameter) alongside Kelvin tone swatches and room assignment.
   - **Centered Modal (`CaelusModal`)** is reserved **strictly** for irreversible destructive confirmations (Factory Reset, Unpair Hub), with focus trap, scroll-lock, `Esc`, non-destructive default focus (`Keep Settings`), and truthful Hub v1 reset copy (built-in hardware API key preserved; re-pair via back-panel QR).

---

## 3. Desktop Software UI — Agent Hub Hosted Backend & Local Console

- **One-Button Light ↔ Dark App Shell (`232px`–`248px` rail desktop, drawer `< 1024px`):**
  - Left rail adapts seamlessly from warm Stone (`#EFECE6`) in Light to deep Velvet (`#141E30`) in Dark via `--caelus-stone` / `--caelus-border-subtle`, with concise single-line nav (`Rooms`, `Bridges`, `Voice & Chat`, `Activity`, `System`, `>= 44px` row height, `1.5px` stroke icons).
  - Top header carries the `<CaelusThemeToggle />` one-button Light ↔ Dark switch alongside the single live connectivity pill.
- **Home-First Density & Direct Control:**
  - Put rooms and device controls immediately above the fold with one inline status summary (`6 local · 2 cloud · 4 active`) and a glanceable Gen-1 Wall Voice Module strip.
  - Pair volumetric Kelvin-aware scrubbers (`CaelusSlider variant="scrubber" tone="warm|soft|day|curtain"`) on desktop cards with `<CaelusRotaryDial />` inside the right-hand Inspector Drawer.
  - Ensure search and filter `<input>` borders use `.caelus-input` (`--caelus-input-border`, `>= 3:1` contrast in both Light and Dark).
- **Dense Operational Tables (`Bridges`, `Activity`):**
  - Architectural hairline tables (`>= 48px` row height, `IBM Plex Mono` `tabular-nums`, explicit `BJT (UTC+8)` timestamps) collision-free from `768px` tablet through `1440px` desktop.

---

## 4. Mobile App & Phone-First Companion UX (`375×812` / `390×844`)

- **Glanceable Home Signature & Direct Manipulation:**
  - Surface a calm, compact **Gen-1 Voice Module live capsule** right under `Your Home` (`Living Room Voice · Ready` with `--caelus-hw-aqua` live wave or Dawn mute dot) so the app is unmistakably anchored to Caelus's two-piece hardware.
  - Every dimmable light and curtain tile supports **direct on-tile dimming** via an inline horizontal scrub rail + live luminous Kelvin wash — zero sheet-hopping required for everyday adjustments. Tap the glowing icon orb (`44×44px`) to toggle power; tap the tile to open the **270° Rotary Luminance Dial** Bottom Sheet (color-temperature tuning supports continuous Kelvin control without adding a duplicate linear brightness slider).
  - **Read-Only & Offline Honesty:** Read-only sensors omit interactive power orbs; single-device offline or unresponsive states display a quiet terracotta signal dot (`--caelus-data-signal`) and are **never** disguised as `"Off"`.
- **Safe-Area Sticky Header & Floating Glass Capsule Bottom Bar (`0` Occlusion):**
  - Top sticky bar pairs `B01` wordmark left with the **one-button Light ↔ Dark `<CaelusThemeToggle />`** and single `Cloud AI / Local LAN` pill right.
  - Bottom navigation floats gracefully as a translucent frosted/smoked-glass capsule (`4` destinations, `>= 48px` hit height) above a matched bottom gradient fade mask (`pb-32` content clearance ensures zero text ever paints behind the floating bar).
  - **Mandatory Scroll Reset on Tab Switch** and **Single-Phone Onboarding** (direct clickable `Opens WhatsApp/Telegram/Slack on this phone` links — never QR scans on the same phone).

---

## 5. React + Tailwind Contract (`@caelus/brand/react`)

1. **Zero-Build Standard ESM + TypeScript:** `import { CaelusWordmark, CaelusSwitch, CaelusSlider, CaelusRotaryDial, CaelusStatusPill, CaelusDrawer, CaelusModal, CaelusToast, CaelusThemeToggle, useCaelusTheme } from "@caelus/brand/react"` ships standard ESM `.js` + `.d.ts` + `"use client"`.
2. **Tailwind Preset:** Load `@caelus/brand/tailwind.preset.js` so colors, Light/Dark glass tokens, Kelvin tokens, `input-border`, and Dusk-tinted shadows map 100% to `--caelus-*`.
3. **Icons:** `1.5px` stroke SVGs (`lucide-react` `strokeWidth={1.5}` or inline SVG). Zero emojis, zero external CDNs.

---

## 6. Voice Module Gen-1 Screened Surface (Embedded OLED)

- **Canvas:** Canonical `--caelus-oled` (`#101824`) — zero bedroom glare and seamless visual continuity with Dark Nocturnal Velvet mode.
- **Calm States:** *Ready* (`${Room} · Ready` + `--caelus-hw-aqua` wave, never unconfirmed wake words), *Muted* (`Mic Muted` + warm Dawn indicator), *Offline* (`Offline · Local Web UI active`).

---

## 7. Unified Motion, Tactile & Dynamic QA Contract (`k-lab` Long-Run Baseline)

One platform-agnostic physical grammar governs Web (`Local Web UI`, website), Android, iOS, and future HarmonyOS surfaces regardless of animation engine:

1. **Spring & Exit Law:**
   - Default programmatic UI transitions use **critically damped springs** (`dampingRatio = 1.0`, `response = 0.30–0.36s`, zero overshoot) or calm ease-out curves.
   - Subtle settle bounce (`dampingRatio ≈ 0.82`) is allowed **only** when handing off physical user momentum from a flick/drag gesture.
   - Exits run **~20% faster** than entrances (`140–185ms`) and never reverse-stagger.
2. **Gesture Honesty & Target Forgiveness:**
   - Interactive drag surfaces (sheets, room stage, swipeable toasts) use **asymptotic rubber-banding** `(overshoot * dim * 0.55) / (dim + 0.55 * |overshoot|)` at boundaries (never dead linear clamps), **exponential-decay momentum projection** `(v / 1000) * d / (1 - d)` to commit flicks by landing point, and **mid-flight re-grab** from the live on-screen value.
   - Touch surfaces enforce `>= 44×44px` (`48dp` Android) hit zones via `hitSlop`, `pressRetentionOffset` (`16–20dp`) to prevent slight thumb-drift cancels, `@media (hover: hover) and (pointer: fine)` hover gating on web, `touch-action: manipulation`, and `-webkit-tap-highlight-color: transparent`.
3. **Frequency-Gate Subtraction & `0 Hz` Idle Law:**
   - High-frequency navigation switches (`100+/day`, e.g., bottom tabs) use `animation: 'none'` on content swaps.
   - Static/read-only screens must settle to **`0 Hz` idle (`0` frames rendered over 4s)** after arrival — ban infinite `~0.2 Hz` ambient oscillation loops on idle surfaces.
4. **Reduced Motion = Calm Crossfade, Never `0ms` Wipe:**
   - Under `prefers-reduced-motion: reduce`, remove spatial travel and infinite loops while preserving short non-spatial opacity/color crossfades (`90–160ms`) so state transitions remain legible.
5. **Multimodal Causal-Frame Haptics:**
   - Fire OS-native micro-haptics (`View.performHapticFeedback` on Android, `UIImpactFeedbackGenerator` / `UISelectionFeedbackGenerator` on iOS — zero third-party SDK lock-in) on the **exact causal frame** of detents (dial 5% steps, Kelvin 500K landmarks, tile 25% stops, sheet dismiss threshold, power toggles).
6. **Dynamic QA Gates (Closing the Static-Screenshot Blind Spot):**
   - Run **`break-ui` realistic stress fixtures** (`Worst Case` long bilingual names & timeout prose, `Empty`, `One`, `Huge (40)`) and **`interrupt-ui` 30%/70% mid-flight reversal storms** before every UI freeze, alongside Layer-0 mechanical audit rules (`ENG-08` hover gating, `ENG-09` `100dvh`, `ENG-10` reduced-motion wipe guard, `RENDER-16` live CLS).
