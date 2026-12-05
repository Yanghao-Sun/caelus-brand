# `caelus-brand` Lightweight RSI Playbook (Simple, Intentional Gym)

**Core Production Model:** `Design System Spec (规范) + Starter Template (模板) + Aesthetics-Based Micro-Tuning (审美微调) → Evaluator Loop`

Use this lightweight playbook whenever Caelus enters a **genuinely new surface** or adds **new physical product assets** — never as an endless rule-piling loop.

---

## 1. The 4-Step Gym Loop
1. **Pick 1 Unseen Simulation Brief:** Choose a layout or flow the system has never been tested on (e.g., onboarding wizard, diagnostics console, 16:9 keynote, field report, A6 event postcard). Never reuse an existing demo screen.
2. **Build Strictly as a System Consumer:** Import `@caelus/brand/tokens.css`, `@caelus/brand/components.css`, and `@caelus/brand/react`. Record **Before-Upgrade Friction**:
   - Exact lines of bespoke non-system CSS required (`> 40` lines/format = missing primitive smell).
   - Exact Layer-0 `audit.mjs --render` failures/warnings (distinguishing real bugs from over-rigid audit rules).
3. **Evaluate the *System*, Not Just the Homework:**
   - **Layer 0 (`brand_audit --render`):** Mechanical Spec invariants, contrast, B01 geometry, `L3` product truth.
   - **Seat 1 (`evaluator-system`, clean-room):** Reads HTML/JSX + PNGs + `specs/` + `components.css`. Sorts findings into **Bucket A (Instance Fix)** vs. **Bucket B (System Gap / Subtraction, max 0–3 per round)** and monitors **`spec_bloat_risk` (`low | medium | high`)**.
   - **Seat 2 (`evaluator-outsider`, strictly blind PNG-only, distinct model branch):** Sees **only rendered PNGs** (zero access to guidelines/code). Scores `taste_score` (`/10.0`) and **`stiffness_score` (`1 = alive` to `5 = rigid/paint-by-numbers`)**.
   - **Seat 3 (`evaluator-subtractor`, strictly blind PNG + 1-sentence `primary_task` only, zero scores):** Outputs `PASS | CUT_REQUIRED` using **Occam's Three Questions** (single-task interrogation, default-guilty deletion trial, `<= 2` interaction primitives per card); forbidden from suggesting additions.
4. **Distill Bounded Upgrades (`0–3` max) + Checkpoint:**
   - **Addition OR Subtraction:** If an existing rule falsely blocks a legitimate format (as `BRIEF-01/02` did on 1-page memos in R4), **subtract/loosen** the rule rather than piling on exceptions.
   - **Regression Lock:** Re-run `npm test` + Layer 0 on prior golden surfaces (`docs/index.html`, Work E/F, prior RSI homeworks).
   - **Tag Every Checkpoint (`rsi-rN`):** Never overwrite prior rounds' PNGs or HTML so Frank can manually compare checkpoints side-by-side.

---

## 2. Stop / Diminishing-Returns Gate (Know When More Training Hurts)
**STOP adding rules or CSS** when all four signals hold simultaneously:
1. **Low Friction:** Unseen formats build cleanly in **`<= 35–40` lines of bespoke CSS per format** without inventing layout workarounds.
2. **High First-Pass Floor:** Unseen first drafts (`v1`) land at **`0 FAIL`**, **`>= 85/100` Brand Score**, and **`>= 8.0/10` Blind Outsider Taste** before polish.
3. **Low Stiffness:** Blind Outsider `stiffness_score <= 2 / 5` (no cookie-cutter sameness).
4. **Remaining Flaws Are Layer-3 Art Direction:** Remaining critiques are bespoke per-piece choices (photography, crop balance, copy cadence) rather than missing tokens or broken primitives.

*Past this plateau, adding more CSS classes or lint rules degrades simplicity and pushes stiffness back up. Resume RSI only when introducing a truly new medium (e.g., video motion graphics, native iOS SwiftUI, or physical packaging dielines) or after real studio hardware photography lands.*
