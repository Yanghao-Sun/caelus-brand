# Asset Spec — Iconography & QR Modules

## 1. UI & Print Icons
- **Library Standard:** **Lucide** (or custom SVGs matched strictly to Lucide geometry).
- **Geometry:** `24×24` viewBox, **`stroke-width: 1.5`** (matching `caelus-ai-hub` header & timeline icons), `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`.
- **Color:** Always `stroke="currentColor"` inheriting `--caelus-ink` (`#1F3056`), `--caelus-accent` (`#3E629C`), or `--caelus-ink-on-dark` (`#F9F7F4`).
- **Hard Bans:** Never use Unicode emojis (`🔥`, `🚀`, `✅`, `💡`) as UI icons on brand surfaces, reports, or collaterals. Never mix filled solid icons with `1.5px` line icons in the same row.

## 2. QR Code Standard (Print, Packaging, Setup UI)
- **Foreground Modules:** Caelus Dusk (`#1F3056`) — high contrast (`>= 12:1` on Surface `#FCFBF9`), scannable reliably in dim living rooms.
- **Container Frame:** `--caelus-surface` (`#FCFBF9`), `6px–8px` rounded border (`1.5px solid var(--caelus-border)`), generous quiet zone (`>= 4` modules all around).
- **Minimum Physical Size:** `>= 18mm × 18mm` on print/manuals; `>= 14mm × 14mm` on back-of-Hub recovery label; `>= 56px × 56px` in UI previews.
- **Labeling:** Every QR MUST carry a bold 2–4 word title (`Setup QR`, `Brand Setup Guides`) and a 1-line destination hint so users always know where it leads before scanning.
