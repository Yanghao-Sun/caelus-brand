# 05 — Surface C: Executive Briefs, Playbooks & Decision Reports

**Anchor:** Information architecture locked from `ceo_launch_orchestration_playbook.html (v5)`, **visually elevated into authentic Caelus Brand VI** (fixing the generic Notion/dashboard look, corner horns, and overflow bugs).

## 1. Three Report Modes & Anti-Card-itis Law
1. **Choose the Exact Report Mode First (NEVER force scrollytelling on memos or analytical reports):**
   - **`scrollytelling_deck`:** Multi-chapter executive playbooks and interactive orchestration decks (`data-brief-mode="scrollytelling"`). **`100svh` chapter framing, `scroll-snap-type: y proximity`, and the `>= 1200px` right-edge chapter rail apply ONLY to `scrollytelling_deck`.**
   - **`analytical_report`:** Continuous scrolling research, VoC, benchmark, or post-mortem reports with charts, data tables, methodology, and print-clean PDF flow — natural vertical reading cadence, zero forced `100svh` breaks or scroll-snap.
   - **`one_page_memo`:** Concise single-sheet decision memos framed calmly on warm paper with a clear recommendation, options matrix, and explicit reversal/kill criteria — zero chapter rails, zero scroll-snap.
2. **Anti-Card-itis Law (Warm Editorial Paper != Boxed SaaS Dashboard):**
   - Let charts, verbatim quotes, KPI strips, and narrative blocks breathe directly on warm `--caelus-ivory` / `--caelus-stone` paper separated by generous whitespace and crisp `1px` hairlines (`--caelus-border-subtle`) instead of wrapping every chart, quote, and paragraph in nested `1px` rounded SaaS cards.
   - Reserve enclosed surfaces (`.caelus-surface-card` or `.caelus-callout`) sparingly for genuinely interactive sandboxes, executive verdict callouts, or side-by-side comparison options — never nest cards inside cards.
3. **Medium-Native Variety Law (Break Template Stamping):**
   - Avoid stamping the identical `"eyebrow -> headline -> full-width rule -> 01/02/03 rows -> rounded callout"` skeleton onto every document. Let each medium read natively:
     - **Founder emails & notes** read like calm, unadorned letters on warm paper — zero dashboard chrome or artificial numbered-row boxes.
     - **Analytical reports** avoid sticky top-bar heading overlap by using clean static editorial headers (or explicit `scroll-margin-top`) so headings never hide under a sticky bar when jumping to anchors.
     - **Keynote slides** use bold typographic contrast, single focal claims, and open negative space (`>= 30%`) rather than shrunken web tables or repeated boxed lists.
     - **Authentic Illustration & Register Restraint:** Avoid stadium-pill nav tabs on editorial briefs (use quiet typographic underline tabs instead), and avoid decorative sci-fi rings or cartoon 2px doodles in technical decks — prefer true time-aligned traces, swept kinematic arcs, and bold scan-anchored comparison cells.

## 2. Scrollytelling & Interactive Information Architecture (`scrollytelling_deck` & Shared Mechanics)
1. **"One Frame, One Thought" (`scrollytelling_deck` ONLY on Desktop `>= 64rem`):**
   - Each major chapter fills `min-height: calc(100svh - var(--caelus-nav-h))` so the next section never bleeds into the bottom of the current view. Natural vertical flow on mobile/tablet (and across all viewports for `analytical_report` and `one_page_memo`).
   - **No Vertical Center Deserts:** Never use `justify-content: space-between` to push a Chapter 1 headline to the ceiling and KPI cards to the floor across a 180px empty gap! Anchor the hero thesis + KPI strip together with composed editorial spacing (`gap: 36–48px`, `margin-block: auto`) while keeping the subtle bottom `.chapter-cue` pinned neatly at the foot.
   - Pair with gentle native CSS `scroll-snap-type: y proximity` (never aggressive JS scroll-jacking), a bottom subtle progress cue (`01 / 07 · Scroll to next ↓`) on every chapter, and a **quiet right-edge chapter dot rail** visible from **`>= 75rem` (`1200px`)** upward (so `1280px` 13" laptops keep chapter orientation!).
2. **Scenarios & Pinned Visual Stage (Eliminate Empty Dead-Space Voids!):**
   - Left column keeps the **chapter title anchored** and presents selectable/scrollable scenario cards (`<= 35` prose words EN / `<= 55` chars ZH each) stacked with visible dimmed neighbors (or crisp compact `~46–54svh` cadence with sticky chapter heading) so the left half NEVER sits as a huge empty void around one tiny floating box.
   - Right column pins the live chart/diagram (`position: sticky`), highlighting the active step and rendering **dashed baseline ghosts** whenever a factor shifts timelines or budgets.
   - **Proportional Time Axes & Zero Collisions:** Map Gantt/waterfall x-axes strictly proportionally to calendar weeks; animate bars strictly via `transform` (never `left`/`width` layout reflow); whenever a bar is narrower than its label (`< 18%` width), place the date label cleanly **outside the bar in an unoccupied lane** (never colliding on top of an earlier dashed baseline ghost — place right when space allows, or directly above/right of the combined bar+ghost footprint!).
3. **Single-Screen Interactive Sandboxes:**
   - Fits comfortably inside a single `1280×800` or `1440×900` frame (`<= 720px` content height excluding sticky nav): presets + custom `.caelus-range` tactile sliders with **active left-track fill (`--range-pct`)** and **shared/explicitly-labeled proportional ceilings** (never align 4 sliders with hidden unequal `max` values that lie visually about proportions!) + hairline-separated 3-KPI strip (no nested boxes inside the panel!) + warm-system dynamic verdict (never Tailwind mint-green alert boxes!) + honest aligned 3-tone capacity bar (`Dusk`, `Slate/Sandbar`, `Launch Brick` strictly for overrun/deadline — never paint healthy reserves Brick!). Ensure interactive thresholds match every written gate/decision threshold 100% with zero numeric dead zones!
4. **Progressive Disclosure & Mobile Navigation:**
   - Use clickable inline jargon popovers **sparingly** (unfamiliar terms on first appearance only; collision-flip so open popovers never slice body copy or cover titles; `44×44px` close button).
   - On mobile (`< 768px`), keep a compact horizontal scrollable chapter bar so phone readers can still jump straight to Sandbox or Kill-Switches.

## 3. Upgraded Caelus Visual Skin (How Reports Look Unmistakably Caelus — NOT Generic PM Tool)
1. **Seamless Daylight Opening Wash:** Chapter 1 (Hero) wears a subtle **Dawn-to-Ivory atmospheric header wash** (`linear-gradient(180deg, rgba(255,227,204,0.48) 0%, var(--caelus-ivory) 340px)`), and the sticky header starts **transparent over Dawn at `scrollY = 0`** and frosts to Ivory on scroll — zero abrupt white cut at `y=68px`!
2. **Tonal Elevation Instead of Heavy Wireframes:**
   - Alternate chapters gently between `--caelus-ivory` and `--caelus-stone` (set `--caelus-band-bg` on each band so node halos match seamlessly).
   - Active toggles and primary pills fill cleanly in **`--caelus-dusk` (`#1F3056`) with `--caelus-ivory` text**.
3. **Zero Corner-Horn Cards & Subgrid-Aligned Gate Rows:**
   - **NEVER** put `border-top: 3px solid` on a rounded card!
   - For sequential gates/waves, align card headings, pass criteria, and triggers horizontally across columns using CSS subgrid / uniform header `min-height` (never letting one 2-line title knock horizontal dividers out of alignment!). Keep naming consistent (`Gate 01 / 03`, `Gate 02 / 03`, `Gate 03 / 03`).
4. **Strict 3-Tone Data Coding & Clear Dates:**
   - Critical path = `--caelus-dusk` (`#1F3056`), Parallel/Decoupled = `--caelus-stone` with Dusk ink, Public Launch / Deadline / Overrun = `--caelus-data-signal` (`#A1462A`).
   - Format dates unambiguously (`Feb 4` / `2月4日`, never bare `2/4`), and keep monospace spacing tight (`Jan 25`, never double-spaced).
