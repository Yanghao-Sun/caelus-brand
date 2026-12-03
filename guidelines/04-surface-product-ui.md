# 04 — Surface B: Software & Product UI/UX (Agent Hub Web Console, Mobile Companion & Voice Module OLED)

**Job:** Caelus consumer Hub requires **zero mandatory proprietary mobile app** — the browser-based **Local Web UI (`$0/mo` offline)**, hosted **Agent Hub Web Console**, phone-first **Mobile Companion / PWA**, browser onboarding flow, and **Voice Module OLED** *are* the living software surface. Whether built in **React + Tailwind** or vanilla HTML, every screen must feel like touching a warm, quiet household control (Sonos / Apple Home poise) — **never** a Home Assistant YAML spreadsheet or a cold B2B shadcn/Linear admin panel.

---

## 1. Six Non-Negotiable Software UI/UX Laws

1. **Software Voice != Marketing Pitch:** Once a homeowner owns the Hub and opens their console or mobile view, stop pitching them in subheaders (`"Zero proprietary mobile app"`, repeating `"$0/mo"` 4× per screen, or `"honest status for vendor-cloud bridges"`). Keep controls terse, concrete, and calm.
2. **Strict Prototype-Harness Separation Law:** NEVER place developer/demo toggles (`Simulate Internet Outage`, `Simulate Mic Mute`, `Preview Muted`, `Retail plan tiers TBD`) inside production sidebars, Settings pages, or hardware device cards (implying software can toggle a physical mute switch breaks hardware privacy trust!). Put preview controls strictly in an isolated external studio harness outside the product shell.
3. **Single Connectivity Pill Law:** Display **one** live connectivity status pill per viewport (`Local LAN` vs. `Cloud AI Active`) — never duplicate identical pills in both the sidebar and top-right header.
4. **Hardware Aqua Scope Law (`CaelusStatusPill`):** Use `tone="hardware_live"` (`6px–7px` `--caelus-hw-aqua` telemetry dot) **strictly** for Caelus Hub / Voice Module live hardware status. Third-party vendor bridges (`Tuya`, `Alexa`, `Google Home`) and linked chat channels (`WhatsApp`, `Telegram`, `Slack`) MUST use `tone="cloud"` (calm `--caelus-accent` Slate dot) — never aqua!
5. **Consumer Plain-Language Software Glossary:** Ban raw EE/backend jargon on household controls: never write `Relay state: Open · Off` (homeowners read "Open" backwards — use `Power: Off / On`), `Hardware mic line open` (reads like a live mic!), `Cloud NL`, `deep-link handoff`, `for sheet`, `Unbind`, or unconfirmed wake words like `"Hey Caelus"`. Keep technical specs (`Zigbee 3.0`, endpoint hex, latency `ms`) inside the Inspector Drawer rather than cluttering room tiles.
6. **Accessible Dialog, Focus & Factory Reset Law:**
   - **Slide-Over Inspector (`CaelusDrawer side="right"`)** for inspecting devices, bridges, channels, or non-destructive JSON export previews.
   - **Centered Modal (`CaelusModal`)** reserved **strictly** for irreversible destructive confirmations (e.g., Factory Reset, Unpair Hub). Must include focus trap, scroll-lock, `Esc` dismiss, focus restoration, **non-destructive default focus (`Cancel` / `Keep Settings`)**, `list-disc` bullet clarity, and exact Hub v1 reset truth (wipes Wi-Fi credentials, local preferences, paired links & chat channels; preserves the Hub's built-in hardware API key; reverts to back-panel QR browser setup).

---

## 2. Desktop Software UI — Agent Hub Hosted Backend & Local Console

- **Calm App Shell & Navigation Rail (`232px`–`248px` desktop, drawer `< 1024px`):**
  - Base canvas: `--caelus-ivory` (`#F9F7F4`) with a restrained `120px`–`160px` `--caelus-dawn-soft` ambient fade at the top header.
  - Left rail: `--caelus-stone` (`#EFECE6`) separated by a single `1px` `--caelus-border-subtle` hairline (never a dark-navy or black admin rail!). Keep top-level nav labels **concise single-line** (`Rooms`, `Bridges`, `Voice & Chat`, `Activity`, `System`, `>= 44px` row height, `1.5px` stroke SVG icons).
  - Never echo the hostname (`caelus-hub.local`) 3× in the top-left corner, and never stack double view headers (`h1` + immediately repeated `h2` + marketing paragraph).
- **Home-First Density (No B2B KPI Bloat on Room Controls):**
  - Put rooms and device controls immediately visible above the fold (especially on mobile `< 768px`!). Replace bulky 4-column B2B KPI strips with one crisp inline status summary (`6 local · 2 cloud · 4 active`).
  - Use **volumetric tactile scrubbers (`CaelusSlider variant="scrubber"`)** for dimmers & curtains rather than skinny 4px web form sliders, keep off-state sliders visually muted, avoid contradictory `ON/OFF switch + % open` pairs on curtains (use clean `Open / Close` action + position scrubber), and let clicking the card header/chevron open the Inspector Drawer instead of stamping 8 identical bordered `[Inspect]` buttons!
  - In the Inspector Drawer, keep primary device controls visually strongest and demote diagnostic actions (`Check Connection`) to quiet secondary buttons.
- **Dense Operational Tables (`Bridges`, `Activity`):**
  - Architectural hairline tables (`border-bottom: 1px solid var(--caelus-border-subtle)`, `>= 48px` row height, `IBM Plex Mono` `tabular-nums`, explicit `BJT (UTC+8)` timestamps) that stay collision-free from `768px` tablet through `1440px` desktop.

---

## 3. Mobile App & Phone-First Companion UX (`375×812` / `390×844`)

Whether running in any mobile browser (`caelus-hub.local` / pinned Home Screen PWA at `$0/mo` offline) or wrapped in a mobile WebView/Capacitor shell:

- **Safe-Area Sticky Header & Frosted Bottom Bar (`0` Scroll Ghosting):**
  - With `viewport-fit=cover`, enforce `padding-top: max(12px, env(safe-area-inset-top))` on the top bar and `padding-bottom: max(10px, env(safe-area-inset-bottom))` on the 4-tab bottom bar (`<= 5` tabs, `>= 52px` hit height, `1.5px` icons + `11–12px` labels, **one** clean active indicator — never stacked pill + dash bar!).
  - Use high-opacity frosted surfaces (`rgba(249, 247, 244, 0.96)` + `backdrop-filter: blur(14px)` + `1px` border hairline) so scrolled copy never ghosts behind headers or tabs.
  - **Mandatory Scroll Reset on Tab Switch:** Switching bottom tabs MUST reset scroll position to `0` so new tab headings are never clipped under the sticky header!
  - Always maintain one visible semantic `<h1>` on mobile viewports (`< 640px`).
- **Intuitive Apple-Home Tile Ergonomics:**
  - Horizontal room filter pills bleed cleanly edge-to-edge (`-mx-4 px-4`) so mobile viewports never hard-clip the rightmost pill.
  - **No Instructional Manual Needed:** Tap the circular icon button (`>= 44×44px`) to toggle power immediately; tap the rest of the tile to open its detail Bottom Sheet (one clear action per target, zero `"Tap tile to toggle · Tune icon for sheet"` crutches, zero doubled keyboard stops!).
  - Inside Bottom Sheets (`CaelusDrawer side="bottom"` — pass `contained` inside desktop studio phone frames!): use volumetric tactile `CaelusSlider variant="scrubber"`, subtle warm/soft/daylight Kelvin dot swatches (`2700K` warm candlelight amber, `3500K` soft ivory, `4500K` cool daylight — never painting `2700K Warm` flat midnight navy!), and avoid colliding bottom toasts over tiles.
- **Single-Phone Onboarding Law:** Direct clickable mobile links (`Opens WhatsApp on this phone`) — **never** ask a single-phone user to scan a QR code on their own screen!

---

## 4. React + Tailwind Contract (`@caelus/brand/react`)

1. **Standard Zero-Build ESM + TypeScript:** `import { CaelusWordmark, CaelusSwitch, CaelusSlider, CaelusStatusPill, CaelusDrawer, CaelusModal, CaelusToast } from "@caelus/brand/react"` ships standard ESM `.js` + `.d.ts` + `"use client"` (works natively in Vite, Next.js App Router, and Node SSR with zero JSX transpilation needed inside `node_modules`).
2. **Tailwind Preset:** Load `@caelus/brand/tailwind.preset.js` so colors, ink tokens, borders, rings, and Dusk-tinted default shadows (`shadow-sm/DEFAULT/md/lg`) map 100% to `--caelus-*`. Note: do NOT apply Tailwind v3 `/opacity` modifiers (like `bg-caelus-ivory/70`) to CSS custom properties without explicit `color-mix()` or opaque tokens.
3. **Icons:** Use `1.5px` stroke SVGs (`lucide-react` `strokeWidth={1.5}` or inline SVG). Zero emojis, zero external CDNs.

---

## 5. Voice Module Gen-1 Screened Surface (Embedded OLED)

- **Canvas:** Canonical `--caelus-oled` (`#101824`) for zero bedroom glare.
- **Calm States:**
  - *Ready:* `${Room} · Ready` (never invent an unconfirmed wake word like `"Hey Caelus"`!) + subtle `--caelus-hw-aqua` listening ring/wave.
  - *Muted:* Clear physical mute state (`Mic Muted` + warm Dawn indicator) — stays distinct even while offline!
  - *Offline:* `"Offline · Local Web UI active"` in crisp Ivory text (never red error codes).
