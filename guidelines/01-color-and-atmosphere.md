# 01 — Color, Circadian Atmosphere & Elevation

## 1. Color as Time of Day (Not Arbitrary SaaS Themes)
Caelus's signature visual cue is the **Circadian Sky** — moving naturally from sunlit morning warmth into calm evening rest:

| Token | Hex | OKLCH | Permitted Role |
| :--- | :--- | :--- | :--- |
| `--caelus-dawn` | `#FFE3CC` | `oklch(93.4% 0.044 58)` | Editorial top washes, print covers, warm CTA pills on Night surfaces, subtle accent highlights |
| `--caelus-dawn-soft` | `#F6E8DE` | `oklch(93.8% 0.019 56)` | Soft easing bridge from Dawn into Ivory; highlighted hero/spotlight well |
| `--caelus-ivory` | `#F9F7F4` | `oklch(97.5% 0.006 78)` | **Primary ground** across web inner pages, `Caelus App` Light surfaces, briefs, and print interiors |
| `--caelus-surface` | `#FCFBF9` | `oklch(98.9% 0.004 78)` | Elevated cards, pinned stages, popovers (lifted gently off Ivory via Dusk shadow, not heavy dark outlines) |
| `--caelus-stone` | `#EFECE6` | `oklch(94.1% 0.009 78)` | Alternating warm chapter bands, recessed tracks, non-blocking parallel bars |
| `--caelus-mist` | `#D0D9E8` | `oklch(87.8% 0.024 256)` | Subtle afternoon breath at page transitions (must smoothly bridge into Dusk/Night, never hard-cut!) |
| `--caelus-dusk` | `#1F3056` | `oklch(31.8% 0.074 260)` | **Primary ink**, `B01` wordmark on light surfaces, primary buttons, active filled pills, technical line art |
| `--caelus-night` | `#162344` | `oklch(25.2% 0.068 262)` | Closing footers, dark frosted glass bars over photography, dark hardware indicator backdrop |
| `--caelus-accent` | `#315288` | `oklch(44.2% 0.095 258)` | Links, quiet section kickers, focus rings, technical diagram active cues (WCAG AA verified on Ivory & Circadian Sky) |

## 2. Three Hard Color Laws
1. **Hardware Aqua (`#3BE5DC`) Is Strictly Hardware Telemetry:**
   - Reserved **exclusively** for physical `Agent Hub` / `Personal BLE Badge` LED cues, `#101824` hardware micro-indicators, and live hardware status indicators (`<= 12px` dots).
   - **Never** use cyan/aqua for UI buttons, text links, badges, or gradients.
2. **Strict 3-Tone Data Visualization Rule (Reports, Charts, Timelines):**
   - Primary / Critical Path: `--caelus-dusk` (`#1F3056`)
   - Parallel / Secondary / Neutral: `--caelus-data-secondary` (**Sandbar `#EAE6DF`** with hairline border — distinct from `--caelus-stone` `#EFECE6` chapter bands)
   - Public Milestone / Launch / Collision Signal: `--caelus-data-signal` (`#A1462A`, warm brick-terracotta — **strictly reserved** for public launch milestones, hard deadlines, or overruns; never paint healthy baseline reserve slices in Brick!)
   - Status feedback chips and executive readiness callouts stay within the warm circadian/paper system (muted sage `#EDF5F0` / `#215740` for crisp small chips only — **never** full-width Tailwind mint-green alert boxes on warm Ivory/Dawn pages; use hairline paper + Dusk/Warm-Ochre/Terracotta emphasis instead).
3. **Zero WCAG AA Failures (Especially on Night & Photography):**
   - On `--caelus-ivory` / `--caelus-surface`: body ink (`#1F3056`, 12.6:1), secondary (`#3F4E6E`, 7.6:1), muted (`#4D5B78`, `oklch(47.2% 0.040 258)`, 6.6:1). Never drop muted text below `#4D5B78`.
   - On `--caelus-night`: primary (`#F9F7F4`, 14.3:1), secondary (`#D1D9EA`, 10.6:1), muted/legal/column-heads (`#A9B5CE`, 7.4:1) — **never** use `opacity: 0.55` or `rgba(255,255,255,0.5)` on dark footers!
   - On bright photography: apply a directional Dusk scrim (`rgba(31, 48, 86, 0.72)` fading smoothly) behind text and nav; never leave white display copy crossing sunlit white mullions un-scrimmed.

## 3. Elevation, Radii & Banned Anti-Patterns
- **Radii Ladder (Consistent Across Tailwind & Custom CSS):**
  - Micro badges / code chips / inline inputs ONLY: `6px` (`--caelus-radius-xs`) — **never** use `6px` on card containers sitting beside `24px–28px` shells.
  - Controls / buttons / standard inputs: `10px` (`--caelus-radius-sm`) or full pill `999px` (`--caelus-radius-pill`) for primary CTAs & chips (avoid stadium-pill fatigue: reserve pills for primary actions & active toggles, not every metadata tag).
  - Editorial / UI cards: `16px` (`--caelus-radius-md`) for reports & desktop `Caelus App` panels; `24px–28px` (`--caelus-radius-lg` / `xl`) for flagship storefront product/plan cards.
- **Shadows:** Always tinted with Dusk (`rgba(31, 48, 86, 0.06–0.16)`), never pure black (`#000` or `rgba(0,0,0,...)`).
- **BAN Corner-Horn Top-Borders:** Never combine `border-top: 3px solid <color>` with `border-radius >= 10px` (it bends into ugly corner horns). To mark status or accent on a rounded card, use tonal surface shifts (`--caelus-dawn-soft`), a clean pill/kicker label, a small `8px` status dot, or an `overflow: hidden` inner accent strip.
- **BAN Card-Inside-Card Nesting:** Use warm hairlines (`--caelus-border-subtle`) or generous whitespace inside a card instead of boxing nested rectangles.
