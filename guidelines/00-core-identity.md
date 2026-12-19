# 00 — Core Brand Identity, Philosophy & Product Truth Boundaries (Canonical SOT v1.3)

## 1. The Brand North Star (L1)
Caelus is built around **privacy, warmth, and tranquility** — domestic poise that belongs in a lived-in home without looking like raw tech gear.

- **Positive Aesthetic Compass:**
  - **Sonos** for calm, warm living-room belonging.
  - **Teenage Engineering** strictly for *how* one unmistakable visual language unifies hardware, photography, UI, print, and packaging (**never** imitate TE's retro-synth style).
- **Explicit Anti-References (Never drift toward these):**
  - **Fellow:** Noisy "outlet supermarket" e-commerce clutter, stacked promo badges, aggressive merchandising grids.
  - **Linear / Cold SaaS:** Dark-mode chrome, neon cyan/purple gradients, stark `Inter` developer-tool austerity, harsh 1px grey wireframe tables.
  - **Apple / Dyson Over-Abstraction:** Never hide real selling points behind vague poetry while visitors are still strangers to Caelus. Protect taste *and* stay concrete, clear, and efficient.

## 2. Three-Company Structure, Neutral Goose (`鹅`) Kernel & Commercial vs. Lab Boundary
- **3-Company Structural Relationship:**
  - **Quality LED:** Parent investor and pure traditional LED luminaire manufacturer; serves strictly as a conflict-free compatible lighting hardware partner (zero gateway/app SKU conflict; zero public brand affiliation on Caelus consumer surfaces — `TRUTH-05`).
  - **CSLH (`承时利和`):** Independent B2B ODM / white-label solution provider offering the modular 3-product core & partner factory protocol enablement, and **owner of the neutral abstract Goose (`鹅`) Agent Kernel Mark** (retained on standard ODM App tiers; removable via paid deep-customization tier).
  - **Caelus:** Conducts internal R&D and operates externally as a global EN consumer brand that **retains the neutral Goose (`鹅`) Agent Kernel Mark** silently on the `Caelus App` boot splash alongside Caelus's primary `B01` wordmark (`C Λ E L U S .`) — never expose B2B ODM/CSLH kernel licensing terms on consumer pages (`TRUTH-04`).

| Dimension | Caelus Commercial Core (`Tribe B` — 3 Core Products ONLY) | Caelus Lamp (`Tribe A` — Lab Dialect) |
| :--- | :--- | :--- |
| **Audience** | Experienced, burned-out mainstream smart-home owners (Global EN B2C) | Global English Makers, robotics & embodied-AI builders |
| **Status** | Commercial launch lineup: **`Caelus App` + 3-tier Home `Agent Hub` + `Personal BLE Badge`** (default retail box: `1 Agent Hub + 1 Badge` with free `Caelus App`; zero 1st-party peripheral SKUs; all Local Web UI retired) | **`In Lab / Pending (Commercial Pause — Preserved for Lab Use)`** (`demo_only`: prototypes, Motion Studio, simulator; untouched in Lab, **no** open preorder, retail SKU, or open-hardware/SDK guarantee) |
| **Visual Register** | Full Circadian Daylight warmth (`Dawn → Ivory → Dusk → Night`), lived-in rooms, quiet relief | Shared `B01` wordmark + Ivory/Dusk foundation, shifted into crisp workbench/architectural honesty (`08-dialect-lamp-maker.md`) |

**Never conflate Commercial Core and Lamp:** Articulated 5-axis motion belongs strictly to Lamp in Lab; commercial household smart-home framing belongs strictly to the 3 Core Products.

## 3. Non-Negotiable Public Truth Guardrails (Canonical SOT v1.3 — Two-Horizon Separation)
Public websites, collateral, packaging, and marketing copy represent **Phase-3 consumer delivery under SOT v1.3 physics** (never leak internal `MVP` / `1+1+1` / `D1–D8` backlog labels externally, and never revive retired Bucket-1 v1.0–v1.2 myths):

```text
Personal BLE Badge ──(BLE)──▶ Phone (Caelus App: Thin UI & Relay) ──(LAN)──▶ Home Agent Hub (24/7 Agent System + Local Memory + Plugins) ──▶ Devices
• 100% personal item           • Sole user software UI (0 Web UI)       • Runs Caelus Agent System 24/7 locally at home
• BLE-only to paired Phone     • BLE audio relay + OS lock boundary     • Personal memory & prefs stored locally on Hub (0 3rd-party cloud; Crypto-Erase on reset)
• Inert out of phone BLE range • JIT plugin consent controller          • Pre-installs ONLY Caelus Native + Standard Local Zigbee (lean EU CRA SBOM)
• Match-on-Chip + pinhole      • Native OAuth (0 plugin code on phone)  • 3rd-party plugins (Shelly/Aqara/Tuya/Matter/Xiaomi/Midea) install on-demand onto Hub
```

1. **Product 1 — `Caelus App` (Sole User-Facing Thin UI, BLE Audio Relay & JIT Plugin Consent Controller):**
   - `Caelus App` is the **sole user-facing software control, natural-language onboarding, personal memory management, Badge fingerprint management, and ecosystem-consent surface** (**ALL `Local Web UI` / `$0/mo` browser dashboard and `"without another app"` claims are 100% RETIRED**).
   - **Thin Phone Boundary (`Apple 2.5.2 / 5.1.2` Compliant):** The phone serves as the thin UI, Personal BLE Badge audio relay, OS screen-lock security boundary, and plugin consent controller — it **does NOT host the Agent System** and **never downloads executable plugin code onto iOS/Android**. Cloud ecosystem OAuth bindings run strictly through native system secure browser sessions (`ASWebAuthenticationSession`).
   - **Just-In-Time (JIT) User-Consented On-Demand Hub Plugins:** `Caelus Native Protocol` and `Standard Local Zigbee` devices pair with **zero plugin-consent prompt**. When a homeowner adds a third-party ecosystem device (`Shelly`, `Aqara`, `Tuya`, `Matter`, `Xiaomi`, `Midea`, etc.) for the first time, `Caelus App` presents a single-step explicit consent sheet (disclosing plugin tier, data pathway & latency, unchecked by default); only after the user taps **`Agree & Install on Hub`** does the Home `Agent Hub` download and run that plugin locally.
   - Connects complementary mobile notifications and the upstream Personal Agent ecosystem horizon (`OpenAI`, `Meta Muse`, `Claude`, personal MCPs — label unreleased integrations `Planned` honestly, gated behind a reserved safety valve for high-sensitivity actions).
2. **Product 2 — `Agent Hub` (`网关盒子`, Home 24/7 Agent System Host, Local Personal Memory w/ Crypto-Erase & Lean Multi-Protocol Gateway, 3 Configurations):**
   - Speaker-free, mic-free pure gateway hardware (**NO integrated microphone, NO integrated speaker, NO physical mute switch**) that **runs the Caelus Agent System 24/7 locally at home**.
   - **Local Personal Memory & Crypto-Erase (`EU CRA` / `GDPR Art. 17`):** Personal memory, learned preferences, household device topology, and accountless compiled device schedules live **strictly locally on the user's Home `Agent Hub`** (**zero third-party cloud storage**, no cloud scene or memory backup). In Phase-3 multi-member households, kids, adults, and seniors connect their own Phones (and optional Personal BLE Badges) as peers to the same Home `Agent Hub`, keeping memories isolated per member locally on the Hub with **zero `Household Admin` hierarchy and zero shared-Badge dynamic routing**. Factory reset performs full **cryptographic key destruction (`Crypto-Erase`)**, permanently wiping all local memories, preferences, and third-party OAuth tokens.
   - Offered in **3 Configurations**:
     - **(a) `Entry Edition (入门款)`:** Low-cost accessible baseline.
     - **(b) `Upgrade Edition (升级款)`:** Rockchip (`RK`) SoC architecture.
     - **(c) `Offline Edition (离线版)`:** Built-in local compute + edge model (`边缘模型`) maintaining local outage continuity when internet / cloud services are unreachable (text-only local inference in Phase 1 engineering; lightweight local ASR and multimodal edge R&D are roadmap items — **never** make unqualified `"offline voice"` or `"multimodal local edge LLM"` claims).
   - **Lean Pre-Install + On-Demand Hub Plugins & Dual-Track Zero-DTC Channel (`Price × Experience × Compatibility`):** Pre-installs **ONLY `Caelus Native Protocol` (`2–3s` pure local execution) + `Standard Local Zigbee`** (lean EU CRA SBOM); third-party ecosystem plugins (`Shelly`, `Aqara`, `Tuya`, `Matter` [until CSA ATL certified], `Xiaomi`, `Midea`, `Alexa` ~10s cloud round-trip; honest vendor-cloud boundaries) install **on-demand onto the Hub** after explicit user consent in `Caelus App`. External websites follow zero-DTC hardware routing (`prelaunch` alerts, crowdfunding regional DDP hubs, or regional `Where to Buy` dealers — `DTC-01`) and manufacture **zero** 1st-party peripheral SKUs.
3. **Product 3 — `Badge` (`徽章`, Personal BLE Voice Shortcut Peripheral):**
   - **100% Personal BLE Extension of the Paired Phone:** Dockless handheld / magnetically attachable personal voice shortcut (**BLE-only connection to the user's paired Phone; NEVER connects directly to Hub LAN/Wi-Fi; completely inert outside phone BLE range; NO charging dock; `Wall Voice Module` permanently retired**). Relays voice through the paired Phone over home LAN to the 24/7 Agent System on the Home `Agent Hub`, eliminating the daily friction of pulling out and unlocking a phone to speak.
   - **Match-on-Chip Fail-Closed Fingerprint Lock (`指纹不通过即不可用`):** Fingerprint sensor unlocks the personal Badge itself (Match-on-Chip templates never leave Badge hardware; multiple fingers managed inside unlocked `Caelus App`). Unmatched fingers or out-of-BLE-range presses trigger distinct immediate `<50ms` haptic/tone cues and never execute commands (zero anonymous guest bypass).
   - **Recessed Pinhole (`取卡针配对孔`) Pairing & Reset:** Pressing the recessed pinhole initiates BLE pairing and wipes all Badge-stored fingerprint templates plus the previous BLE bond (`bondEpochId` + address rotation).
   - **Discreet Near-Field Audio (`不对外公放`) & Reserved Safety Valve:** Near-field social-distance volume only (no public room loudspeaker broadcast), paired with `Caelus App` notifications and a **reserved authorization safety valve (`预留阀门`)** keeping high-privilege upstream Personal Agent actions (payments, takeout, voice door unlock) closed by default.
4. **Hard Forbidden Claims (SOT v1.3 Bucket-1 Permanent Retirements & Sandbox Prices):**
   - **NEVER** pitch retired **Bucket-1** concepts: `多人一机` / `share one Badge` / `multi-member Badge` / `shared-device multi-user memory` / `dynamic biometric routing`, **cloud-stored personal memory / cloud scene backup**, **pre-installed unofficial 3rd-party brand plugins** (`pre-installed Tuya/Xiaomi/Aqara/Shelly`), `Household Admin` / `family_invite_qr`, `Badge connects directly to Hub LAN/Wi-Fi`, `Wall Voice Module` (`墙面语音模块`), `without another app`, `Local Web UI` / `$0/mo` browser consoles, charging-dock wake-word speaker Badges, anonymous guest voice control, Hub built-in mic / physical mute switch, or unqualified `"offline voice"` / `"multimodal local edge LLM"` claims.
   - **NEVER** display staging or premature paywall prices (`$149`, `$279`, `$99`, `¥680`, `$39–$89`, `$4.99`, `$9.99` — `PRICE-01`), 1st-party peripheral SKUs (`Glow Light Kit`, `Drift Curtain Motor`, `Dial Controller`, `Sense Pair`), uncertified `"Works with Alexa"` / `"Works with Matter"` / Matter box logos / `"official partner"` claims (`TRUTH-06`), third-party ecosystem logos (`LOGO-01`), or absolute `"zero bytes ever leave your home"` claims.
   - **Official Domain & Contact (`DD-02` locked to `caelusagent.com`):** Use `caelusagent.com` and official contact `zhiguo.m@caelusagent.com` when needed. **NEVER** invent `@caelus.ai` / `caelus.ai/*` addresses, ship dead `#` / `#waitlist` policy links, leak internal prompt/layout meta-text, or leak `CNY`/`RMB`/WeChat/Taobao/JD onto Global EN surfaces.
