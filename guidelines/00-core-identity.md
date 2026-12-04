# 00 — Core Brand Identity, Philosophy & Product Truth Boundaries

## 1. The Brand North Star (L1)
Caelus is built around **privacy, warmth, and tranquility** — domestic poise that belongs in a lived-in home without looking like raw tech gear.

- **Positive Aesthetic Compass:**
  - **Sonos** for calm, warm living-room belonging.
  - **Teenage Engineering** strictly for *how* one unmistakable visual language unifies hardware, photography, UI, print, and packaging (**never** imitate TE's retro-synth style).
- **Explicit Anti-References (Never drift toward these):**
  - **Fellow:** Noisy "outlet supermarket" e-commerce clutter, stacked promo badges, aggressive merchandising grids.
  - **Linear / Cold SaaS:** Dark-mode chrome, neon cyan/purple gradients, stark `Inter` developer-tool austerity, harsh 1px grey wireframe tables.
  - **Apple / Dyson Over-Abstraction:** Never hide real selling points behind vague poetry while visitors are still strangers to Caelus. Protect taste *and* stay concrete, clear, and efficient.

## 2. Two Products, One House — Strictly Separate Audiences
| Dimension | Caelus Hub (`Tribe B`) | Caelus Lamp (`Tribe A`) |
| :--- | :--- | :--- |
| **Audience** | Experienced, burned-out mainstream smart-home owners (Global EN B2C) | Global English Makers, robotics & embodied-AI builders |
| **Status** | Consumer launch path (2-piece core: pure-gateway Hub + 1× included wall-mounted **Gen-1 Badge / Gen-1 Voice Module**, USB-C powered & magnetically mounted) | **`demo_only`** (prototypes, Motion Studio, simulator, disclosed sketches; **no** open preorder, retail SKU, or open-hardware/SDK guarantee) |
| **Visual Register** | Full Circadian Daylight warmth (`Dawn → Ivory → Dusk → Night`), lived-in rooms, quiet relief | Shared `B01` wordmark + Ivory/Dusk foundation, shifted into crisp workbench/architectural honesty (`08-dialect-lamp-maker.md`) |

**Never conflate Hub and Lamp:** Articulated 5-axis motion belongs strictly to Lamp; Tribe B B2C framing belongs strictly to Hub.

## 3. Non-Negotiable Public Truth Guardrails (Zero Exceptions)
Any external-facing page, collateral, packaging, or UI copy MUST obey these verified facts:
1. **Two Quiet Pieces, One Box (Hub v1 Launch Core):**
   - **Caelus Hub:** Pure local gateway mini-computer — **NO integrated microphone, NO integrated speaker**. Recovery QR is printed on the back of the unit (`hub.md` baseline; confirm final back vs. underside finish at ID lock). *(Ethernet port status: do NOT assert "NO Ethernet port" on external specs until Frank reconciles `workshop-02` vs. QSG Alpha!)*
   - **Wall-Mounted Gen-1 Badge / Gen-1 Voice Module (1× included, `DEC-FRANK-GEN1-BADGE-20261204`):** USB-C wall-powered & magnetically flush-mounted (2–3 signature colorways), screen + speaker + microphone + physical mic mute control. *(Hardware-Rev Alignment Rule: Keep mic-privacy wording 100% consistent between copy AND artwork in the same piece — check Frank's active L3 `hub.md` vs. QSG Alpha decision on dedicated physical mute vs. single-button rest-mute before printing external hardware specs!)* **Gen-2 battery / portable / wearable Badge** remains strictly **`Concept`** (`HUB-P5` forbidden as a shipping SKU).
2. **Three Zero-App Surfaces:** Room Voice Module + existing chat apps (**WhatsApp, Telegram, Slack** in Global EN; keep WeChat strictly off Global EN external copy) + **`$0/mo` offline Local Web UI** in any LAN browser.
3. **Cloud NL Voice vs. Local Control Honesty:**
   - **All natural-language / LLM voice processing runs in the cloud.** Offline LLM voice is **unsupported**.
   - Offline & post-trial control (`$0/mo` forever) runs via **Local Web UI dashboard cards** with zero cloud login.
   - Preferences and history stay **strictly local on each Hub** (pure-local JSON export/import; **never** claim cloud scene backup or cross-Hub preference sync).
   - Third-party ecosystems (Apple HomeKit, Google Home, Alexa, Zigbee, Shelly, Tuya) follow **Home Assistant–honest boundaries**: local-capable devices run locally offline; cloud-gated third-party devices respect their vendor cloud gate.
4. **Hard Forbidden Claims & Sandbox Prices:**
   - **NEVER** display or quote staging placeholder prices (`$149`, `$279`, `$39–$89`, `$4.99`, `$9.99`) as retail pricing until an official retail record is adopted.
   - **NEVER** claim adaptive habit-learning (*"learns how you live"*, *"adaptive routines"*), proactive health/eldercare/weather alerts, or market sandbox fixtures (`Dial Controller`, `Sense Pair`) as v1 hardware.
   - **NEVER** make absolute `"zero bytes ever leave your home"` or `"zero setup of any kind"` claims.
   - **Official Domain & Contact (`DD-02` locked to `caelusagent.com`):** Use `caelusagent.com` and official contact `zhiguo.m@caelusagent.com` when a real contact address is needed. **NEVER** invent unapproved `@caelus.ai` / `caelus.ai/*` addresses (`caelus.ai/press`, `press@caelus.ai`, `partners@caelus.ai`), and **NEVER** ship dead `#` / `#waitlist` links masquerading as Privacy/Warranty/Returns policies.
   - **NEVER** leak internal prompt/layout requirements (`"Fits Single Screen"`, `"Collapsed Appendices"`, `"100svh Chapter"`) into visible headings or labels.
   - External marketing targets **Global English (`USD`)** only — zero `/cn`, `CNY`/`RMB`, Taobao/JD, or WeChat consumer leaks on Global EN surfaces.
