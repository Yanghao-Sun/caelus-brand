# 04 — Surface B: Software & Product UI/UX (`Caelus App` Sole Software Surface & Personal BLE `Badge` Cues)

**Job:** **`Caelus App` is the sole user-facing thin UI, BLE audio relay, and Two-Channel integration controller (Channel A JIT consent + Channel B LAN-only local HA Open-Bridge hand-off)** for Hub URI onboarding, room & natural-language control, Personal BLE `Badge` fingerprint management, personal memory inspection, complementary mobile notifications, and upstream Personal Agent / MCP ecosystem bindings (`Planned` until live; zero `WeChat` on Global EN consumer UIs). **All browser-based `Local Web UI` / `$0/mo` LAN browser dashboards and `Household Admin` invite/revoke hierarchies are 100% DEPRECATED / RETIRED** — the Caelus Agent System, slimmed pre-initialized embedded **Home Assistant (HA) Core (`Apache 2.0`)**, and personal memory run **24/7 locally on the user's Home `Agent Hub`** (zero third-party cloud storage, per-member isolated locally on Hub, full `Crypto-Erase` on factory reset). **Apple App Store Review Notes (`Apple 2.5.2 / 5.1.2`):** `Caelus App` downloads **zero** executable plugin/Python code onto iOS/Android (all integrations execute strictly on external `Agent Hub` hardware — **2.5.2**), and all third-party consents / Channel B LAN `:8123` hand-offs run through explicit user JIT consent + native system browser sessions (**iOS `ASWebAuthenticationSession`** / **Android Custom Tabs** — **5.1.2**). On boot, `Caelus App` retains CSLH's neutral **Goose (`鹅`) Agent Kernel Mark** splash (`CaelusBootSplash`) silently while featuring Caelus's primary `B01` wordmark inside the app shell. Every screen ships on a **unified, one-button exchange-ready Light ↔ Dark theme contract** (`data-caelus-theme="light" | "dark"`), pairing **Circadian Liquid Glass (Light)** with **Nocturnal Velvet & Living Light (Dark)** so `Caelus App` feels like touching a warm, quiet household instrument day and night.

---

## 1. Unified One-Button Light ↔ Dark Theme & Adaptive Surface Tiering (`v1.5.0`)

One single React component tree powers both themes with **zero JSX branching** and **< 1ms zero-layout-shift exchange**:

- **Light Theme — Circadian Liquid Glass (`data-caelus-theme="light"`, default):**
  - Living multi-stop **Circadian Sky Atmosphere** (`data-caelus-atmosphere="morning | focus | evening"`) refracts through optical frosted glass (`--caelus-glass-bg`, `backdrop-filter: blur(24px) saturate(1.45)`, `1px` specular top highlight `--caelus-glass-specular`).
  - Calibrated Kelvin light physics illuminate active tiles (`2700K` warm amber wash + dark-on-amber `> 7:1` icon orb, `3500K` soft ivory, `4500K` sky daylight, Dusk curtain) — never flat dark-navy circles over warm lamps.
- **Dark Theme — Nocturnal Velvet & Living Light (`data-caelus-theme="dark"`):**
  - Rooted natively on canonical **`--caelus-oled` (`#101824`)** and deep velvet (`#162134`) for zero bedroom glare after sunset, harmonizing cleanly with physical `Agent Hub` and `Personal BLE Badge` dark hardware indicator telemetry (`Wall Voice Module` is permanently retired).
  - OFF devices sink quietly into recessed velvet; ON lights emit physically truthful warm Dawn candlelight luminance (`#EBA85A` / `#F2C6B0`) — **never** neon purple or cold SaaS cyan.
  - All semantic badges (`--caelus-ok-*`, `--caelus-warn-*`, `--caelus-danger-*`), switches (`--caelus-switch-*`), drawers, modals, and toasts flip automatically inside `[data-caelus-theme="dark"]`.
- **One-Button & Auto Switching (`useCaelusTheme` + `<CaelusThemeToggle />`):**
  - Expose a single `44×44px` Sun/Moon toggle (`<CaelusThemeToggle variant="icon" | "pill" />`) in the app header for instant one-tap switching, plus a 3-way `Light · Auto · Dark` segmented rocker (`variant="segmented"`) in Hub/System settings.
- **Zero-Blur Low-End & Single-Bundle Adaptive Tiering (`full` Glass ↔ `lite` Matte):**
  - On Desktop/Webviews, `@media (prefers-reduced-transparency: reduce)` automatically swaps optical glass for matte architectural porcelain (Light) / solid velvet (Dark) so constrained displays maintain 60fps and AAA contrast.
  - On Native Mobile (`Caelus App`), ship one adaptive bundle (`surfaceStyle="auto"` / `performanceTier="auto"`) that selects `full` optical glass on capable flagships and `lite` zero-blur matte porcelain/velvet on constrained/low-RAM hardware with identical token hierarchy.

---

## 2. Seven Non-Negotiable Software UI/UX Laws

1. **Software Voice != Marketing Pitch:** Once a homeowner opens `Caelus App`, stop pitching marketing slogans in subheaders. Keep controls terse, concrete, and calm.
2. **Above-the-Fold & Anti-Card-itis Law:**
   - **Desktop Consoles:** Prioritize the live workspace, room controls, or operational table immediately above the fold — NEVER push live controls below the fold by stacking marketing disclaimers, banner paragraphs, or oversized KPI summary cards. Use whitespace and `1px` hairlines (`--caelus-border-subtle`) to separate operational sections instead of nesting boxes inside boxes.
   - **Mobile Companion:** NEVER duplicate a rotary dial and a visible linear slider for the same parameter in a single sheet (let `<CaelusRotaryDial />` carry the parameter with `±10%` buttons and accessible ARIA slider semantics), and strictly enforce bottom scroll padding `>= 128px` (`pb-32`) so bottom tiles and actions never clip behind `.caelus-floating-nav`.
3. **Strict Prototype-Harness Separation Law:** NEVER place developer/demo toggles (`Simulate Internet Outage`, `Simulate Mic Mute`) inside production sidebars, Settings pages, or hardware device cards. Put preview controls strictly in an isolated external studio harness (`[data-preview-harness]`) outside `[data-product-shell]`.
4. **Single Connectivity Pill Law:** Display **one** live connectivity status pill per viewport (`Local LAN` vs. `Cloud AI`) — never duplicate identical pills in both the sidebar and top-right header.
5. **Hardware Aqua Scope Law (`CaelusStatusPill`):** Use `tone="hardware_live"` (`6px–7px` `--caelus-hw-aqua` telemetry dot) **strictly** for Caelus `Agent Hub` / `Personal BLE Badge` live hardware status. Third-party vendor bridges (`Tuya`, `Alexa`, `Google Home`) and linked chat channels (`WhatsApp`, `Telegram`, `Slack`) MUST use `tone="cloud"` (calm `--caelus-accent` Slate dot) — never aqua.
6. **Consumer Plain-Language Software Glossary + Silent Success:** Ban raw EE/backend jargon on household controls (`Relay state: Open`, `Hardware mic line open`, `Cloud NL`, `deep-link handoff`, `Unbind`, or unconfirmed wake words like `"Hey Caelus"`). Apply **Silent Success**: when a tap visibly changes a tile or scene, do **not** fire a redundant toast — reserve toasts for blocked offline actions, exports, or non-visible effects.
7. **Accessible Dialog, Tactile Micro-States & Factory Reset Law:**
   - Every interactive control carries a tactile `:active` micro-press (`caelus-press`), visible `:focus-visible` ring, `>= 44×44px` mobile hit target, and `>= 3:1` input edge contrast (`--caelus-input-border`, WCAG 1.4.11).
   - **Slide-Over Inspector / Bottom Sheet (`CaelusDrawer`)** hosts the signature **`<CaelusRotaryDial />`** (270° interactive luminance/curtain arc + calibrated Kelvin halo + `±10%` step buttons + native ARIA slider semantics — never pair it with a duplicate visible linear slider for the same parameter) alongside Kelvin tone swatches and room assignment.
   - **Centered Modal (`CaelusModal`)** is reserved **strictly** for irreversible destructive confirmations (Factory Reset, Unpair Hub), with focus trap, scroll-lock, `Esc`, non-destructive default focus (`Keep Settings`), and truthful Hub v1.4 **`Crypto-Erase`** reset copy (destroys encryption keys on the Home `Agent Hub` to wipe all local personal memories, preferences, custom component configurations, and third-party OAuth tokens per `EU CRA` / `GDPR Art. 17`; re-pair via back-panel QR).

---

## 3. Desktop `Caelus App` Shell (`app_desktop` — Multi-Column Operational View)

- **One-Button Light ↔ Dark App Shell (`232px`–`248px` rail desktop, drawer `< 1024px`):**
  - Left rail adapts seamlessly from warm Stone (`#EFECE6`) in Light to deep Velvet (`#141E30`) in Dark via `--caelus-stone` / `--caelus-border-subtle`, with concise single-line nav (`Rooms`, `Bridges`, `Badge & Agents`, `Activity`, `System`, `>= 44px` row height, `1.5px` stroke icons).
  - Top header carries the `<CaelusThemeToggle />` one-button Light ↔ Dark switch alongside the single live `Agent Hub` connectivity pill (`Entry` / `Upgrade RK` / `Offline Edition`).
- **Home-First Density & Direct Control:**
  - Put rooms and device controls immediately above the fold with one inline status summary (`6 local · 2 cloud · 4 active`) and a glanceable `Personal BLE Badge` status strip (`BLE Connected` / `Out of BLE Range · Inert`).
  - Pair volumetric Kelvin-aware scrubbers (`CaelusSlider variant="scrubber" tone="warm|soft|day|curtain"`) on desktop cards with `<CaelusRotaryDial />` inside the right-hand Inspector Drawer.
  - Ensure search and filter `<input>` borders use `.caelus-input` (`--caelus-input-border`, `>= 3:1` contrast in both Light and Dark).
- **Dense Operational Tables (`Bridges`, `Activity`):**
  - Architectural hairline tables (`>= 48px` row height, `IBM Plex Mono` `tabular-nums`, explicit `BJT (UTC+8)` timestamps) collision-free from `768px` tablet through `1440px` desktop.

---

## 4. Mobile `Caelus App` UX (`375×812` / `390×844`)

- **Glanceable Home Signature, Two-Channel Integration Legal Firewall & Direct Manipulation (`SOT v1.4`):**
  - Surface a calm, compact **`Personal BLE Badge` & Home `Agent Hub` capsule** right under `Your Home` (e.g., `Personal Badge · BLE Ready` with `--caelus-hw-aqua` live indicator, flat enrolled fingerprint count managed in unlocked `Caelus App`, and Home `Agent Hub` tier/connectivity + read-only installed Hub plugins starting lean with `Native · Zigbee`) so `Caelus App` stays anchored to Caelus's v1.4 hardware topology (zero `多人一机` shared-Badge member routing).
  - **Iron Law (`准入必经人手，绑完归 Agent 自治`) & Two-Channel Device Add Flow:**
    - **Channel A — Native `Caelus App` UI (Zero HA UI Exposed):** `Caelus Native Protocol` and `Standard Local Zigbee` (`ZHA`/`Zigbee2MQTT` — zero-cloud direct pairing for Aqara/Tuya/IKEA/Hue/Sonoff Zigbee devices) ship pre-installed with **0 popup**. For **open local LAN API brands ONLY** (`Shelly`, `Philips Hue Bridge Local API`, `WLED`, `ESPHome`; `Matter` strictly post-CSA-ATL certification; OEM clouds strictly post-commercial-agreement with Caelus commercial `client_id`), present a single-step unchecked **JIT Consent Card (`Agree & Add`)** driving the Hub's LAN HA Config Flow API (`POST /api/config/config_entries/flow` & `/{flow_id}`) so Hub lazily installs `manifest.json` Python requirements locally (zero code on phone; never autonomous Agent install).
    - **Channel B — Local HA Open-Bridge Hand-off (Legal Firewall):** Forced for unauthorized OEM Wi-Fi clouds (`Tuya Smart Life Cloud`, `Xiaomi Mi Home`, `Aqara cloud-only`, `Midea`/`Gree`), unofficial/`HACS` `custom_components` (`localtuya`, `xiaomi_miot`), and uncertified `Apple HomeKit / HAP` (requires Apple MFi). **Never** white-label as a native `"Caelus Official Add Tuya/Xiaomi"` button and **never** piggyback Nabu Casa Account Linking. Render a clearly separated section **`"More 3rd-party brands (configure via built-in open-source Home Assistant)"`** with an honest non-affiliation + Apache 2.0 notice → launch a LAN-only **`ASWebAuthenticationSession` / Android Custom Tabs** session (never cloud-proxied) to `http://<hub-ip>:8123/config/integrations` → once the user manually completes setup and closes the sheet, Caelus Agent discovers the new entities via **local HA WebSocket API** and pops a clean room/voice confirmation card for autonomous daily control.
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

## 6. Personal BLE `Badge` Hardware Cues (Restrained Physical Interface)

- **BLE-Only Personal Extension & Audio Restraint (`不对外公放`):** The dockless handheld / magnetically attachable `Personal BLE Badge` connects **exclusively via BLE to its paired Phone** (never directly to `Agent Hub` LAN/Wi-Fi, completely inert outside phone BLE range, **no charging dock**, **no public loudspeaker broadcast** — discreet near-field social-distance volume only, complemented by `Caelus App` notifications). Recessed **pinhole (`取卡针孔`)** pairing/reset wipes all stored fingerprint templates and rotates the BLE bond.
- **Three `<50ms` Local PTT Cues & Match-on-Chip Fail-Closed Gate:** (1) *Phone Unreachable / Out of BLE Range* (distinct immediate local pulse; Badge stays 100% inert outside phone BLE range); (2) *Fingerprint Mismatch (Fail-Closed `指纹不通过即不可用`)* (Match-on-Chip templates never leave Badge hardware; immediate physical **vibration / audio tone** reject cue so the user wipes hands and retries — zero anonymous guest bypass); (3) *Unlocked PTT Listening* (`--caelus-hw-aqua` subtle hardware telemetry cue while pressed, streaming audio over BLE to the user's paired Phone and relaying over LAN to the Home `Agent Hub` where the 24/7 Agent System and local personal memory live — **never** `多人一机` shared-Badge routing). When paired with an `Offline Edition` `Agent Hub`, local outage continuity runs via the Hub's built-in local compute & edge model (`Caelus App` text control in Phase 1; lightweight local ASR on R&D roadmap). If an optional dark `#101824` (`--caelus-oled`) micro-indicator is used on hardware prototypes, keep it glare-free and free of wake-word prompts.

---

## 7. Unified Motion, Tactile & Dynamic QA Contract (`k-lab` Long-Run Baseline)

One platform-agnostic physical grammar governs `Caelus App` across Android, iOS, Desktop, future HarmonyOS, and public web surfaces regardless of animation engine:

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
