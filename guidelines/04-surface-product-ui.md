# 04 — Surface B: Product UI (Local Web UI, SoftAP Onboarding, Account Portal & Voice Module OLED)

**Job:** Caelus deliberately has **zero proprietary mobile app**. The browser-based **Local Web UI (`$0/mo` offline)**, browser onboarding flow, Account Portal, and Voice Module screen *are* the daily product interface. They must feel like touching a warm, quiet household switch — never a Home Assistant YAML console or a cold dark-mode SaaS admin panel.

## 1. Browser Product UI (Local Web UI, Browser Setup & Account Portal)
- **Canvas & Palette:**
  - Ground: `--caelus-ivory` (`#F9F7F4`) with a subtle `220px` `--caelus-dawn-soft` ambient top wash on dashboard/welcome headers so it connects directly to the Caelus website and QSG manual.
  - Cards: `--caelus-surface` (`#FCFBF9`), `border-radius: 16px`, `--caelus-border-subtle` hairline + `--caelus-shadow-subtle`.
  - **100% Offline-Safe:** Embed `Plus Jakarta Sans` + `IBM Plex Mono` locally (zero Google Fonts/CDN calls) and inline `B01` SVG + Lucide-style `1.5px` SVG icons so LAN offline rendering is instant and identical.
- **Room & Device Control Cards (Local Web UI):**
  - Mobile-first grid (`1` col phone, `2` col tablet, `3` col desktop); every interactive toggle, dimmer slider, and room tab has `>= 44px × 44px` hit target (wrap slim `52×30px` visual switches inside a `52×44px` button hit box!).
  - **Custom Tactile Sliders:** Always style `<input type="range">` using `.caelus-range` from `tokens/tokens.css` (`44px` hit height, Dusk thumb, warm Stone track) — **never** leave stock OS browser sliders beside custom Dusk switches.
  - **Clean Surface Separation:** Keep the browser Local Web UI looking like an authentic calm LAN web controller (`caelus-hub.local`) — do **not** embed a fake miniature hardware bezel/cartoon-eye simulator inside a desktop browser DOM.
  - **Active Room / Device On State:** Warm tactile fill (`--caelus-dawn-soft` with Dusk `#1F3056` text & warm icon) or filled `--caelus-dusk` toggle pill — immediately scannable without garish neon sliders.
  - **Device Off / Idle State:** `--caelus-surface` with `--caelus-ink-2` label and quiet `--caelus-stone` toggle track.
  - **Honest Local / Offline Status Pill:** Top bar always displays a calm, unambiguous connectivity indicator:
    - `Local LAN · $0/mo` (`--caelus-ok-bg` / `--caelus-ok-ink`) when operating locally/offline.
    - `Cloud AI Active` (subtle `6px` `--caelus-hw-aqua` live telemetry dot inside a `.status-live` badge next to Dusk text) when cloud natural-language credits are connected.
    - Never hide local controls behind a cloud login wall!
- **Browser Onboarding & Chat Link Flow:**
  - Single-column calm wizard (`max-width: 520px`), `1` clear action per screen (`Step 1 of 5` quiet Slate kicker), direct clickable mobile deep-links for WhatsApp/Telegram/Slack (**never** ask a single-phone user to scan a QR on their own screen!).
  - Include clear pure-local JSON Export / Import button and safe confirmation modal for Factory Reset.

## 2. Voice Module Gen-1 Screened Surface (Embedded OLED / Compact Display)
- **Canvas:** Canonical `--caelus-oled` (`#101824`) for high contrast and zero night-time bedroom glare.
- **Expression Accent:** Clean architectural typographic state (`Living Room · Ready`, calm `--caelus-hw-aqua` `#3BE5DC` breathing waveform/ring) + subtle `--caelus-dawn` warm confirmation cue. Avoid toy-like cartoon eyes on consumer Hub marketing surfaces so Hub stays unmistakably Sonos-warm domestic hardware (distinct from Caelus Lamp's expressive robotics).
- **Calm States:**
  - *At Rest:* Dimmed minimal clock or calm resting state (zero bright bedroom glare).
  - *Listening / Thinking:* Soft aqua breathing ring / dots.
  - *Offline / Zero Credits Notice:* Crisp 1-line Ivory text (`"Offline · Local Web UI active"`) — never scary red error codes.
