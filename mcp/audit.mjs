#!/usr/bin/env node
/**
 * Caelus Brand Deterministic Auditor (Layer 0 — v1.5.0)
 * Zero external npm dependencies (Node 22+ built-in WebSocket + fetch + local Chrome CDP).
 *
 * Hardened across TRAIN Rounds 1–3, 5x6 RSI Matrix, and K-Lab Motion/Tactile Gates:
 * - True React / SPA hydration support: audits post-hydration document.body.innerText & live DOM
 *   (closing the static `<div id="root"></div>` blind spot for truth, pricing, jargon, B01, and icons)
 * - True browser 1x1 canvas sRGB normalization (oklch(), color-mix(), hsl(), lab()) + gradient contrast
 * - Rendered B01 SVG aspect-ratio (6.1875 ± 0.35), >=88px min-width (desktop + mobile), & 3-anchor geometry
 * - Loaded font assertion (Plus Jakarta Sans + IBM Plex Mono) & <code> monospace verification
 * - Software UI/UX & tactile craft checks: duplicate .status-live pills, missing mobile <h1>, out-of-range sliders,
 *   sticky-header heading occlusion, 44x44px mobile hit width & height, 768px tablet overflow,
 *   demo-control leakage inside product shells, EE/dev jargon on household UIs,
 *   ENG-08 fine-pointer hover gating, ENG-09 100dvh mobile viewport safety, ENG-10 calm reduced-motion
 *   crossfade preservation, and RENDER-16 live Cumulative Layout Shift (CLS) verification
 * - Print collateral 1-Up, 1280px Spread toggle, @media print clipping, web-card leakage, & <=220w/side
 */

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const CHROME_CANDIDATES = [
  process.env.CAELUS_CHROME,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
].filter(Boolean);

const FORBIDDEN_FONTS = /\b(Inter|Roboto|Arial|Comic Sans|Space Grotesk|Poppins)\b/i;

const NEGATION_PREFIX =
  /(?:(?:\b(?:no|zero|never|not|neither|nor|without|don't|doesn't|unsupported|exclude|excluding|free\s+of|retired|deprecated|prohibit(?:s|ed|ing)?|ban(?:s|ned|ning)?|forbid(?:s|den|ding)?)\b|无|零|没有|不含|不设|严禁|绝不|禁止|不做|不往|不向|拒绝|已退役|已淘汰|已废止)(?:\s+|(?=[\u4e00-\u9fff])))(?:(?!\b(?:but|however|yet)\b|但|然而)(?:[\w/-]+[,]?\s+|[\u4e00-\u9fff、]{1,12})){0,8}$/i;

const HUB_P5_PATTERNS = [
  {
    re: /\blocal\s+web\s+ui\b|\$0\/mo\s+(?:offline\s+)?(?:local\s+)?(?:web|browser)\b|\bbrowser\s+(?:dashboard|ui)\s+(?:stays\s+)?\$0\/mo\b|\bzero[- ]app\s+browser\b/gi,
    msg: "SOT v1.0 deprecation: Local Web UI / $0/mo browser dashboards are 100% retired; Caelus App is the sole user-facing software surface.",
  },
  {
    re: /\bcloud\s+(?:scene|memory|preference)s?\s+backup\b|\bbacked[- ]up\s+scenes\s+carry\s+over\b|\bcloud[- ]stored\s+(?:personal\s+|user\s+|family\s+|member\s+)?(?:memory|memories|preferences?)\b|\b(?:stores?|keeps?|saves?|syncs?|backs?\s+up|hosts?)\s+(?:your\s+|user\s+|family\s+|member\s+)?(?:personal\s+)?(?:memory|memories|preferences?)\s+(?:in|to|on)\s+(?:the\s+|our\s+|third[- ]party\s+)?cloud\b|\b(?:personal\s+|user\s+|member\s+)?(?:memory|memories|preferences?)\s+(?:(?:is|are)\s+)?(?:stored|saved|kept|hosted|backed\s+up)\s+(?:in|on)\s+(?:the\s+|our\s+|third[- ]party\s+)?cloud\b|云端(?:存储|保存|留存|备份)(?:个人|家庭|用户)?(?:记忆|偏好|场景)|(?:个人|用户)(?:记忆|偏好)(?:存|保存在?|留存在?|上传至?|备份至?)云端/gi,
    msg: "HUB-P5 / SOT v1.4 forbidden claim: personal memory, preferences, and scenes live strictly locally on the user's Home Agent Hub (zero third-party cloud storage, no cloud scene/memory backup, Crypto-Erase on factory reset).",
  },
  { re: /\bcross[- ]hub\s+preference\s+sync\b/gi, msg: "HUB-P5 forbidden claim: no cross-Hub preference sync." },
  {
    re: /\bDial\s+Controller\b|\bSense\s+Pair\b|\bGlow\s+Light\s+Kit\b|\bDrift\s+Curtain\s+Motor\b/gi,
    msg: "SOT v1.0 boundary leak: Caelus ships strictly 3 Core Products (Caelus App, 3-tier Agent Hub, Personal BLE Badge) — zero 1st-party peripheral SKUs (Glow Light Kit / Drift Curtain Motor / Dial Controller / Sense Pair).",
  },
  {
    re: /\bcharging\s+dock\s+included\b|\balways[- ]on\s+wake[- ]word\s+speaker\b|\banonymous\s+guest\s+voice\b/gi,
    msg: "SOT v1.0 Badge violation: Badge is a dockless, fail-closed Personal BLE voice peripheral with near-field social-distance audio (no charging dock, no public room broadcast, no anonymous guest bypass).",
  },
  {
    re: /\bmute\s+switch\b|\bphysical\s+(?:mic\s+)?mute\b|\bbuilt[- ]in\s+mic(?:rophone)?s?\b|内置麦克风|物理静音(?:键|开关)/gi,
    msg: "SOT v1.1 hardware truth violation: Agent Hub is a pure gateway with zero built-in mic/speaker or physical mute switch, and Badge uses dockless Fingerprint PTT.",
  },
  {
    re: /多人一机|多人共享(?:同一枚|一枚|一个)?(?:指纹)?(?:对讲)?徽章|指纹动态(?:记忆)?路由|多人独立记忆路由|\bshare\s+one\s+badge\b|\bshared\s+(?:household\s+|family\s+)?badge\b|\bone\s+badge\s+for\s+(?:the\s+)?(?:whole\s+|entire\s+)?(?:family|household)\b|\bmulti[- ](?:member|user|person)\s+(?:fingerprint\s+|ptt\s+|voice\s+)?badge\b|\bshared[- ]device\s+multi[- ]user(?:\s+memory)?\b|\bdynamic\s+biometric\s+(?:memory\s+|voice\s+)?routing\b/gi,
    msg: "SOT v1.4 Bucket-1 retirement: shared-Badge multi-user routing (`多人一机` / share one Badge / multi-member Badge / shared-device multi-user) is retired; each family member connects their own Phone + optional Personal BLE Badge to the Home Agent Hub.",
  },
  {
    re: /\bHousehold\s+Admin(?:istrator)?s?\b|家庭管理员|\bfamily_invite_qr\b/gi,
    msg: "SOT v1.4 Bucket-1 retirement: Household Admin (`家庭管理员` / `family_invite_qr`) is permanently retired; family phones connect as peers with per-member local memory isolation on the Home Agent Hub.",
  },
  {
    re: /\b(?:pre[- ]?installed|(?:factory[- ])?bundled|(?:factory[- ])?hosted|mirrored)\s+(?:(?!\b(?:on[- ]demand|user[- ]consented|optional|jit|no|zero|never|not|without)\b)[\w/&-]+,?\s+){0,5}\b(?:Tuya|Smart\s+Life|Xiaomi|Mi\s+Home|Aqara|Shelly|Midea|Gree|Alexa|Matter|HomeKit|HACS|localtuya|xiaomi_miot|custom_components|unofficial|reverse[- ]engineered|third[- ]party|3rd[- ]party)\b(?:\s+(?:[\w/-]+\s+){0,3}(?:plugins?|integrations?|components?|wheels?))?|\b(?:Tuya|Smart\s+Life|Xiaomi|Mi\s+Home|Aqara|Shelly|Midea|Gree|Alexa|Matter|HomeKit|HACS|localtuya|xiaomi_miot|custom_components|unofficial(?:\s+(?:third[- ]party|3rd[- ]party|OEM(?:\s+cloud)?))?|reverse[- ]engineered|third[- ]party|3rd[- ]party)\s+(?:(?!\b(?:never|not|no|zero|aren't|are\s+not|isn't|is\s+not)\b)[\w/,&+-]+\s+){0,4}(?:plugins?|integrations?|components?)\s+(?:are\s+|come\s+)?(?:pre[- ]?installed|built[- ]in|bundled\s+out\s+of\s+the\s+box|hosted\s+on\s+Caelus|mirrored\s+on\s+Caelus)\b|(?:出厂)?(?:预装|打包|托管|镜像)(?:了)?[^。；，,.;\n]{0,18}(?:涂鸦|Tuya|小米|米家|Xiaomi|Aqara|绿米|Shelly|美的|格力|Midea|Matter|Alexa|HomeKit|HACS|非官方|逆向|第三方)(?:生态|品牌|兼容|逆向|云端)?(?:插件|驱动|集成|组件)?|(?:涂鸦|Tuya|小米|米家|Xiaomi|Aqara|绿米|Shelly|美的|格力|Midea|HomeKit|HACS|非官方|第三方)(?:生态|品牌|兼容|逆向|云端)?(?:插件|集成|组件)(?:出厂)?(?:预装|打包|托管|镜像)/gi,
    msg: "SOT v1.4 Bucket-1 compliance violation: Agent Hub ships with slimmed embedded HA Core (Apache 2.0) pre-installing ONLY Caelus Native Protocol + Standard Local Zigbee (lean EU CRA SBOM); NEVER pre-install, bundle, host, or mirror unofficial OEM clouds, HACS/custom_components, or uncertified Matter/HomeKit.",
  },
  {
    re: /\b(?:Caelus\s+)?official(?:ly)?\s+(?:add|connect|link|pair|integrate)\s+(?:Tuya|Smart\s+Life|Xiaomi|Mi\s+Home|Aqara(?:\s+cloud)?|Midea|Gree|HACS|HomeKit)\b|\bwhite[- ]label(?:ed|ing)?\s+(?:[\w/-]+\s+){0,4}(?:Tuya|Smart\s+Life|Xiaomi|Mi\s+Home|Aqara|Midea|Gree|HACS|unofficial\s+OEM)\b|\bnative\s+(?:Caelus\s+)?(?:App\s+)?(?:UI\s+|flow\s+|button\s+|wizard\s+|integration\s+)?(?:for|to\s+add)\s+(?:Tuya(?:\s+Smart\s+Life)?(?:\s+Cloud)?|Xiaomi(?:\s+Mi\s+Home)?|Mi\s+Home|Aqara\s+cloud(?:-only)?|Midea|Gree|HACS)\b|\bone[- ]tap\s+(?:official\s+)?(?:add|connect|login)\s+(?:to\s+)?(?:Tuya|Smart\s+Life|Xiaomi|Mi\s+Home|Aqara\s+cloud|Midea|Gree)\b|(?:Caelus\s*)?官方(?:原生|一键)?(?:添加|接入|绑定|直连)(?:涂鸦|Tuya|小米|米家|Xiaomi|Aqara\s*纯云端|美的|格力|HACS)|(?:App\s*内)?白牌(?:封装|包装)[^。；，,.;\n]{0,18}(?:涂鸦|Tuya|小米|米家|Xiaomi|Aqara|美的|格力|HACS|未授权|第三方云)/gi,
    msg: "SOT v1.4 Channel-B legal firewall violation: never wrap or white-label unauthorized OEM Wi-Fi clouds (Tuya Smart Life, Xiaomi Mi Home, Aqara cloud-only, Midea/Gree) or HACS plugins as a native 'Caelus Official Add' flow inside Caelus App; route strictly through the separated LAN-only local HA Open-Bridge hand-off.",
  },
  {
    re: /\bpiggyback(?:s|ing)?\s+(?:on\s+)?(?:Nabu\s+Casa|Home\s+Assistant(?:\s+community)?\s+OAuth|HA\s+community\s+OAuth)\b|\b(?:uses?|using|via|through|bundled\s+with|leverages?)\s+(?:Nabu\s+Casa(?:\s+Cloud|\s+Account\s+Linking)?|Home\s+Assistant\s+community\s+OAuth|HA\s+community\s+OAuth)\b|\b(?:shared|community|HA)\s+OAuth\s+credentials\s+as\s+a\s+commercial\b|蹭用\s*(?:Nabu\s*Casa|HA\s*社区\s*OAuth|Home\s*Assistant\s*社区)/gi,
    msg: "SOT v1.4 legal firewall violation: never piggyback Nabu Casa Account Linking or Home Assistant community OAuth credentials as a commercial service.",
  },
  {
    re: /\b(?:Caelus\s+|AI\s+)?Agent\s+(?:auto(?:matically)?|autonomously|silently)\s+(?:installs?|downloads?|adds?|activates?|configures?|accepts?|clicks?\s+through)\s+(?:[\w/-]+\s+){0,4}(?:plugins?|integrations?|HACS|custom_components|OEM\s+ToS|terms(?:\s+of\s+service)?|OAuth)\b|\bautonomous(?:ly)?\s+(?:Agent\s+)?(?:plugin|integration)\s+install(?:ation|ing|s)?\b|\bauto[- ]install(?:s|ed|ing)?\s+(?:[\w/-]+\s+){0,4}(?:third[- ]party|3rd[- ]party|Tuya|Xiaomi|Mi\s+Home|Aqara|Shelly|Midea|Gree|HACS|OEM)\s+(?:plugins?|integrations?)\b|\bsilent(?:ly)?\s+(?:factory\s+)?(?:pre[- ]?install|activat(?:e|es|ing|ion))\s+(?:[\w/-]+\s+){0,4}(?:third[- ]party|3rd[- ]party|cloud|OEM|HACS)\b|\bAgent\s+(?:accepts?|signs?|clicks?\s+through)\s+(?:OEM\s+)?(?:ToS|terms\s+of\s+service|OAuth)\b|(?:AI\s*)?Agent\s*(?:自动|静默|自主|代(?:替)?用户)(?:下载|安装|配置|激活|点击|代点|接受){1,2}(?:第三方|三方|外部|OEM)?(?:云)?(?:插件|集成|服务条款|条款|OAuth)|出厂静默(?:预装|激活)(?:第三方|外部|OEM)?(?:云)?(?:插件|集成)/gi,
    msg: "SOT v1.4 Iron Law violation (`准入必经人手，绑完归 Agent 自治`): onboarding, 3rd-party plugin installation, and OEM ToS/OAuth acceptance MUST be 100% manual user actions — never autonomous Agent installs or silent factory activation.",
  },
  {
    re: /\bcloud[- ]prox(?:y|ied|ying)\s+(?:Home\s+Assistant|HA\b|:8123)\b|\bdownloads?\s+executable\s+plugin\s+code\s+(?:onto|to)\s+(?:iOS|Android|your\s+phone|the\s+phone)\b|经\s*(?:Caelus\s*)?云(?:端)?(?:代理|中转)\s*(?:访问\s*)?(?:Home\s*Assistant|HA|:8123)|向手机端?下载可执行插件代码/gi,
    msg: "SOT v1.4 Apple 2.5.2 / Channel-B boundary violation: Caelus App downloads zero executable plugin code onto iOS/Android (all integrations execute on external Agent Hub) and local HA Open-Bridge hand-off is strictly LAN-only (never cloud-proxied).",
  },
  {
    re: /\bWall\s+Voice\s+Module\b|\bwall[- ]mounted\s+(?:Gen-1\s+)?(?:Voice\s+Module|Badge)\b|\bGen-1\s+(?:Screened\s+)?(?:Wall\s+)?Voice\s+Module\b|墙面语音模块/gi,
    msg: "SOT v1.4 Bucket-1 retirement: Wall Voice Module (`墙面语音模块`) is permanently retired; Badge is a dockless Personal BLE peripheral paired strictly to the user's Phone.",
  },
  {
    re: /\bBadge\s+(?:connects?|pairs?|links?|streams?|talks?)\s+(?:directly\s+(?:to|with|over)\s+(?:the\s+)?(?:(?:Agent\s+)?Hub|home\s+(?:LAN|Wi-?Fi)|LAN|Wi-?Fi)|(?:to|with|over)\s+(?:the\s+)?(?:(?:Agent\s+)?Hub\s+)?(?:LAN|Wi-?Fi))\b|\b(?:LAN|Wi-?Fi)[- ]connected\s+Badge\b|徽章(?:通过\s*(?:Wi-?Fi|局域网|LAN)\s*)?直连\s*(?:Agent\s*)?(?:Hub|网关|局域网|Wi-?Fi)|徽章连入家庭局域网/gi,
    msg: "SOT v1.4 Bucket-1 retirement: Personal BLE Badge connects exclusively via BLE to its paired Phone (never directly to Agent Hub / LAN / Wi-Fi) and stays inert out of BLE range.",
  },
  {
    re: /\bwithout\s+another\s+app\b/gi,
    msg: "SOT v1.4 Bucket-1 retirement: 'without another app' Web-UI era phrasing is retired; Caelus App is the sole user-facing software surface.",
  },
  { re: /\bzero\s+bytes\s+ever\s+leave\b/gi, msg: "PRD §4.4 overclaim: avoid absolute 'zero bytes ever leave' claims." },
  { re: /\bproactive\s+(?:health|eldercare|weather)\s+alert/gi, msg: "HUB-P5 forbidden claim: proactive health/eldercare/weather alerts." },
  { re: /\bbypass(?:es|ing)?\s+vendor\s+cloud\s+gate/gi, msg: "HUB-P5 / HA-honesty violation: never claim Caelus bypasses vendor cloud gates." },
];

const UNQUALIFIED_OFFLINE_MULTIMODAL_RE =
  /\boffline\s+(?:natural[- ]language\s+|natural\s+|local\s+)?voice\b|\bmultimodal\s+(?:local\s+|offline\s+)?edge\s+(?:llms?|models?)\b|\boffline\s+multimodal\s+(?:llms?|models?)\b|离线(?:版)?(?:自然)?语音|(?:离线|本地)?多模态(?:本地)?(?:边缘)?(?:大模型|模型)/gi;
const OFFLINE_ROADMAP_QUALIFIER_RE =
  /\b(?:planned|roadmap|r&d|research|future|deferred|post-mvp|tbd|text[- ]only|awaiting|pending)\b|规划|研发|路线图|暂缓|后续迭代|待定|仅支持.*文本/i;

function findUnqualifiedOfflineOrMultimodalClaim(text) {
  if (!text) return null;
  UNQUALIFIED_OFFLINE_MULTIMODAL_RE.lastIndex = 0;
  let m;
  while ((m = UNQUALIFIED_OFFLINE_MULTIMODAL_RE.exec(text)) !== null) {
    const before = text.slice(Math.max(0, m.index - 80), m.index);
    if (NEGATION_PREFIX.test(before)) continue;
    if (/(?:不支持|暂不支持|不含|无|零|严禁|禁止|不做|已退役|已淘汰|已废止)[^。；，,.;\n]{0,14}$/i.test(before)) continue;
    const windowText = text.slice(Math.max(0, m.index - 52), Math.min(text.length, m.index + m[0].length + 60));
    if (OFFLINE_ROADMAP_QUALIFIER_RE.test(windowText)) continue;
    return m[0];
  }
  return null;
}

const SANDBOX_PRICE_PATTERNS = [
  {
    re: /\$149\b|\$279\b|\$99(?:\.\d{2})?\b|[¥￥]\s*680\b|\b680\s*(?:RMB|CNY)\b|\$4\.99\b|\$9\.99\b|\$39\s*[–-]\s*\$?89\b|\$(?:39|49|59|69|79|89)\b|\b(?:149|279|99)\s*USD\b/i,
    msg: "Sandbox or unapproved paywall pricing detected ($149/$279/$99/¥680/$39–$89/$4.99/$9.99) — never expose staging or premature paywall prices externally (FB-20261126-003 / SOT v1.1).",
  },
];

const DTC_CHECKOUT_RE = /\b(?:add\s+to\s+cart|buy\s+now|proceed\s+to\s+checkout|checkout)\b|加入购物车|立即购买|去结算/gi;
const B2B_GOOSE_CSLH_LEAK_RE =
  /\bGoose\s+Agent\s+Kernel\b|鹅\s*(?:\(\s*Goose\s*\)|（\s*Goose\s*）)?\s*Agent\s*内核|\bCSLH\b|承时利和|付费去(?:内核)?标|\bdeep[- ]custom(?:ization)?\b/i;
const CERT_ENDORSEMENT_PATTERNS = [
  {
    re: /\bWorks\s+with\s+(?:Amazon\s+)?Alexa\b|\bWorks\s+with\s+Matter\b|\bWorks\s+with\s+(?:Apple\s+)?HomeKit\b|\bWorks\s+with\s+Home\s+Assistant\b|\bPowered\s+by\s+Home\s+Assistant\b|\b(?:Matter|Alexa|(?:Apple\s+)?HomeKit|Home\s+Assistant|Apple\s+MFi)\s+Certified\b|\bNabu\s+Casa\s+Account\s+Linking\b|\b(?:CSA\s+)?Matter\s+(?:certification\s+|certified\s+|box\s+|packaging\s+)?(?:logo|badge|seal)s?\b|\b(?:Apple\s+)?HomeKit\s+(?:certification\s+|certified\s+|box\s+|packaging\s+)?(?:logo|badge|seal)s?\b|\b(?:Home\s+Assistant|Nabu\s+Casa)\s+(?:certification\s+|certified\s+|brand\s+|box\s+|packaging\s+)?(?:logo|badge|seal)s?\b/gi,
    msg: "SOT v1.1–v1.4 certification/trademark violation: never display uncertified 'Works with Alexa/Matter/HomeKit', 'HomeKit Certified', 'Powered by Home Assistant', 'Nabu Casa Account Linking', or unauthorized Matter/HomeKit/Home Assistant/Nabu Casa logos or endorsement claims; use plain-text compatibility & Apache 2.0 attribution wording.",
  },
  {
    re: /\bofficial\s+(?:[\w-]+\s+){0,3}partner\b[^.!?\n]{0,65}\b(?:OpenAI|Meta\s+Muse|Claude|Xiaomi|Mi\s+Home|Midea|Gree|Tuya|Smart\s+Life|Aqara|Shelly|Alexa|Matter|(?:Apple\s+)?HomeKit|Home\s+Assistant|Nabu\s+Casa)\b|\b(?:OpenAI|Meta\s+Muse|Claude|Xiaomi|Mi\s+Home|Midea|Gree|Tuya|Smart\s+Life|Aqara|Shelly|Alexa|Matter|(?:Apple\s+)?HomeKit|Home\s+Assistant|Nabu\s+Casa)\b(?![^.!?\n]{0,65}\b(?:not|never|no|neither|nor)\b)[^.!?\n]{0,65}\bofficial\s+(?:[\w-]+\s+){0,3}partner\b/gi,
    msg: "SOT v1.1–v1.4 endorsement violation: never claim 'official partner' status with third-party ecosystems (OpenAI, Meta Muse, Claude, Xiaomi/Mi Home, Midea/Gree, Tuya/Smart Life, Aqara, Shelly, Alexa, Matter, Apple HomeKit, Home Assistant, Nabu Casa).",
  },
];
const THIRD_PARTY_LOGO_BRAND_RE =
  /\b(?:openai|meta|claude|xiaomi|mi\s+home|midea|gree|alexa|aqara|tuya|smart\s+life|shelly|matter|homekit|home\s+assistant|nabu\s+casa|hacs|philips\s+hue)\b|小米|米家|美的|格力|涂鸦|绿米/i;
const FIXTURE_LABEL_RE = /(?:illustrative|preview|示意|占位)/i;
const FIXTURE_PRICE_RE = /[$¥￥€£]/;

function findQualityLedLeak(text) {
  if (!text) return null;
  const m1 = /(?<![-\w])(?:Quality|QUALITY)[- ]LED\b/.exec(text);
  if (m1) return m1[0];
  const m2 = /\bquality-led\.com\b|\baihomestyle(?:\.com)?\b/i.exec(text);
  return m2 ? m2[0] : null;
}

const UNAPPROVED_CONTACT_RE = /\b(?:press|partners|hello|support|sales|media)@caelus\.ai\b|\bcaelus\.ai\/[a-z0-9_-]+/i;
const CONSUMER_JARGON_HARD_RE = /\b(Tribe\s+[AB]|Pillar\s+[1-4]|PCBA|PCBAs|BOM|CMF|SoftAP|EVT|DVT|ODM|ID\s+Freeze|Pre-freeze|\d{2,3}gsm)\b/gi;
const CONSUMER_JARGON_SOFT_RE = /\b(LLM|SKU|MQTT|YAML|WAN|Wave\s+1|local-first)\b/g;
const PRODUCT_UI_DEMO_LEAK_RE = /\b(Simulate\s+Internet\s+Outage|Simulate\s+(?:Physical\s+)?Mic\s+Mute|Simulate\s+Unmute|Preview\s+Muted|Unmute\s+Preview|Retail\s+plan\s+tiers\s+TBD)\b/gi;
const PRODUCT_UI_JARGON_RE = /\b(Relay\s+state|mic\s+line\s+open|Hey\s+Caelus|Cloud\s+NL\b|deep-link\s+handoff|for\s+sheet)\b/gi;
const PROMPT_LEAK_RE = /\b(Fits Single Screen|collapsed appendices|100svh chapter|one-frame-one-thought)\b/i;
// Separate CNY currency (¥, RMB, CNY 100, 999 CNY) from Lunar New Year holiday ("Feb 6 CNY", "pre-CNY")
const GLOBAL_EN_CN_LEAK_RE = /\b(WeChat|Taobao|JD\.com|RMB)\b|\/cn\b|¥\s*\d|\bCNY\s*\d|\b\d{2,}(?:[.,]\d+)?\s*CNY\b/i;
const EMOJI_ICON_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function extractCssFromHtml(html) {
  const styles = [];
  const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = re.exec(html)) !== null) styles.push(m[1]);
  return styles.join("\n");
}

function extractInlineStyles(html) {
  const out = [];
  const re = /\sstyle="([^"]+)"/gi;
  let m;
  while ((m = re.exec(html)) !== null) out.push(m[1]);
  return out;
}

function extractVisibleText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitCssBlocks(css) {
  const clean = stripComments(css);
  const blocks = [];
  let i = 0;
  while (i < clean.length) {
    const open = clean.indexOf("{", i);
    if (open === -1) break;
    const selector = clean.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < clean.length && depth > 0) {
      if (clean[j] === "{") depth++;
      else if (clean[j] === "}") depth--;
      j++;
    }
    const body = clean.slice(open + 1, j - 1);
    if (selector.startsWith("@media") || selector.startsWith("@supports") || selector.startsWith("@layer")) {
      for (const inner of splitCssBlocks(body)) {
        blocks.push({ selector: inner.selector, body: inner.body, media: selector });
      }
    } else if (!selector.startsWith("@keyframes") && !selector.startsWith("@font-face") && !selector.startsWith("@page")) {
      blocks.push({ selector, body, media: null });
    }
    i = j;
  }
  return blocks;
}

function hasNonNegatedMatch(text, globalRe) {
  globalRe.lastIndex = 0;
  let m;
  while ((m = globalRe.exec(text)) !== null) {
    const before = text.slice(Math.max(0, m.index - 80), m.index);
    if (!NEGATION_PREFIX.test(before)) return m[0];
  }
  return null;
}

const VOID_HTML_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

function findBalancedTagEnd(html, tag, afterOpenIdx) {
  if (VOID_HTML_TAGS.has(tag)) return afterOpenIdx;
  const tagTokenRe = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi");
  tagTokenRe.lastIndex = afterOpenIdx;
  let depth = 1;
  let tm;
  while ((tm = tagTokenRe.exec(html)) !== null) {
    if (tm[0].startsWith("</")) {
      depth--;
      if (depth === 0) return tm.index + tm[0].length;
    } else if (!tm[0].endsWith("/>")) {
      depth++;
    }
  }
  return html.length;
}

function stripOnsiteBlocks(html) {
  if (!html) return "";
  if (/<(?:html|body)\b[^>]*\bdata-channel-mode\s*=\s*(?:"onsite"|'onsite')/i.test(html)) {
    return "";
  }
  const openRe = /<([a-z0-9-]+)\b[^>]*\bdata-channel-mode\s*=\s*(?:"onsite"|'onsite')[^>]*>/i;
  let out = html;
  let guard = 0;
  while (guard++ < 60) {
    const m = openRe.exec(out);
    if (!m) break;
    const tag = m[1].toLowerCase();
    const startIdx = m.index;
    const endIdx = m[0].endsWith("/>") ? startIdx + m[0].length : findBalancedTagEnd(out, tag, startIdx + m[0].length);
    out = out.slice(0, startIdx) + " " + out.slice(endIdx);
  }
  return out;
}

function stripHiddenHtmlElements(html) {
  const hiddenRe =
    /<([a-z0-9-]+)\b[^>]*(?:\bhidden(?:\s*=|\s|>)|\baria-hidden\s*=\s*(?:"true"|'true')|\bstyle\s*=\s*(?:"[^"]*(?:display\s*:\s*none|visibility\s*:\s*hidden)[^"]*"|'[^']*(?:display\s*:\s*none|visibility\s*:\s*hidden)[^']*'))[^>]*>/i;
  let out = html;
  let guard = 0;
  while (guard++ < 60) {
    const m = hiddenRe.exec(out);
    if (!m) break;
    const tag = m[1].toLowerCase();
    const startIdx = m.index;
    const endIdx = m[0].endsWith("/>") ? startIdx + m[0].length : findBalancedTagEnd(out, tag, startIdx + m[0].length);
    out = out.slice(0, startIdx) + " " + out.slice(endIdx);
  }
  return out;
}

function auditFixturesFromHtml(html, add) {
  if (!html || !/\bdata-fixture\b/i.test(html)) return;
  const openRe = /<([a-z0-9-]+)\b[^>]*\bdata-fixture(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?(?=\s|>|\/)[^>]*>/gi;
  const blocks = [];
  let m;
  while ((m = openRe.exec(html)) !== null) {
    const tag = m[1].toLowerCase();
    const startIdx = m.index;
    const endIdx = m[0].endsWith("/>") ? startIdx + m[0].length : findBalancedTagEnd(html, tag, startIdx + m[0].length);
    const slice = html.slice(startIdx, endIdx);
    const visText = extractVisibleText(stripHiddenHtmlElements(slice));
    blocks.push({ startIdx, endIdx, visText });
  }
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (FIXTURE_PRICE_RE.test(b.visText)) {
      add(
        "FAIL",
        "FIXTURE-01",
        "Element with `data-fixture` must not contain retail prices (`$`, `¥`, `€`, `£`).",
        b.visText.slice(0, 64)
      );
    }
    const parentHasLabel = blocks.some(
      (p, j) => j !== i && p.startIdx <= b.startIdx && p.endIdx >= b.endIdx && FIXTURE_LABEL_RE.test(p.visText)
    );
    if (!FIXTURE_LABEL_RE.test(b.visText) && !parentHasLabel) {
      add(
        "FAIL",
        "FIXTURE-01",
        "Element with `data-fixture` must include a visible preview label (`Illustrative` / `Preview` / `示意` / `占位`).",
        b.visText.slice(0, 64) || "<empty>"
      );
    }
  }
}

function auditThirdPartyLogosFromHtml(html, add) {
  if (!html) return;
  const hits = [];
  for (const m of html.matchAll(/<img\b[^>]*\balt\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi)) {
    const alt = (m[1] ?? m[2] ?? "").trim();
    if (alt && THIRD_PARTY_LOGO_BRAND_RE.test(alt)) hits.push(`img[alt="${alt.slice(0, 40)}"]`);
  }
  for (const m of html.matchAll(/<svg\b[^>]*\baria-label\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi)) {
    const label = (m[1] ?? m[2] ?? "").trim();
    if (label && THIRD_PARTY_LOGO_BRAND_RE.test(label)) hits.push(`svg[aria-label="${label.slice(0, 40)}"]`);
  }
  if (hits.length > 0) {
    const uniq = [...new Set(hits)];
    add(
      "FAIL",
      "LOGO-01",
      `Unauthorized third-party ecosystem logo mark detected (${uniq.slice(0, 4).join(", ")}) — use plain-text typographic wordmarks only per SOT v1.1–v1.4 (no Tuya/Xiaomi/Aqara/Matter/HomeKit/Home Assistant/Nabu Casa logos).`
    );
  }
}

export function normalizeSurface(s) {
  if (!s || s === "auto") return "website";
  if (s === "app_mobile" || s === "app_desktop") return "product_ui";
  if (s === "collateral_a4" || s === "collateral_pocket") return "collateral_print";
  return s;
}

/**
 * Shared copy, truth, pricing, jargon, and software-UX text checks.
 * Runs statically on HTML AND again on hydrated `document.body.innerText` inside `auditRender()`
 * so compiled React / Vite SPAs receive full Layer-0 protection!
 */
export function auditVisibleCopy({
  visibleText = "",
  nonOnsiteText = null,
  productShellText = null,
  surface = "website",
  external = true,
  add,
}) {
  if (!visibleText) return;
  const normSurface = normalizeSurface(surface);

  if (EMOJI_ICON_RE.test(visibleText)) {
    add("WARN", "VI-11", "Unicode emoji detected in visible copy — use `1.5px` stroke SVG icons instead.");
  }
  if (PROMPT_LEAK_RE.test(visibleText)) {
    const m = visibleText.match(PROMPT_LEAK_RE);
    add("FAIL", "COPY-02", `Internal prompt/layout meta-text leaked into visible copy: "${m[0]}".`);
  }

  if (normSurface === "lamp_maker") {
    if (!/(demo[_ ]only|in\s+lab|lab\s+use|commercial\s+pause|prototype|motion studio|simulator|scripted)/i.test(visibleText)) {
      add("FAIL", "LAMP-01", "Caelus Lamp (`Tribe A`) surface MUST explicitly state its status (`In Lab / Pending` / `demo_only` / prototype / Motion Studio / simulator).");
    }
    if (/pre-?order\s+now|buy\s+now|add\s+to\s+cart|open[- ]source\s+hardware/i.test(visibleText)) {
      add("FAIL", "LAMP-02", "LAMP-P5 violation: Lamp has no open preorder, retail SKU, or open-source hardware/SDK commitment.");
    }
  }

  if (external && normSurface !== "brief_report") {
    for (const p of HUB_P5_PATTERNS) {
      const hit = hasNonNegatedMatch(visibleText, p.re);
      if (hit) add("FAIL", "TRUTH-01", p.msg, `Matched: "${hit}"`);
    }
    const offlineHit = findUnqualifiedOfflineOrMultimodalClaim(visibleText);
    if (offlineHit) {
      add(
        "FAIL",
        "TRUTH-01",
        "SOT v1.4 Bucket-1 retirement: unqualified 'offline voice' / 'multimodal edge LLM' claim detected — Offline Edition provides local outage continuity via built-in local compute & edge model (text-only local inference in Phase 1; lightweight local ASR / multimodal edge are R&D roadmap).",
        `Matched: "${offlineHit}"`
      );
    }
    for (const p of SANDBOX_PRICE_PATTERNS) {
      if (p.re.test(visibleText)) add("FAIL", "PRICE-01", p.msg);
    }
    if (normSurface === "website") {
      const dtcTargetText = nonOnsiteText === null ? visibleText : nonOnsiteText;
      if (dtcTargetText) {
        const dtcHit = hasNonNegatedMatch(dtcTargetText, DTC_CHECKOUT_RE);
        if (dtcHit) {
          add(
            "FAIL",
            "DTC-01",
            `SOT v1.1 zero-DTC hardware violation: "${dtcHit}" found on external website outside an explicit \`[data-channel-mode="onsite"]\` container — route hardware via pre-launch alerts or regional Where to Buy.`
          );
        }
      }
    }
    if (B2B_GOOSE_CSLH_LEAK_RE.test(visibleText)) {
      const m = visibleText.match(B2B_GOOSE_CSLH_LEAK_RE);
      add(
        "FAIL",
        "TRUTH-04",
        `SOT v1.1 B2B Goose/CSLH licensing prose leaked onto Caelus consumer surface ("${m[0]}") — keep internal ODM/kernel licensing terms off consumer pages.`
      );
    }
    const qledHit = findQualityLedLeak(visibleText);
    if (qledHit) {
      add(
        "FAIL",
        "TRUTH-05",
        `SOT v1.1 parent-company affiliation leak ("${qledHit}") — never expose Quality LED / Aihomestyle affiliation on Caelus consumer surfaces.`
      );
    }
    for (const p of CERT_ENDORSEMENT_PATTERNS) {
      const certHit = hasNonNegatedMatch(visibleText, p.re);
      if (certHit) add("FAIL", "TRUTH-06", p.msg, `Matched: "${certHit}"`);
    }
    if (UNAPPROVED_CONTACT_RE.test(visibleText)) {
      const m = visibleText.match(UNAPPROVED_CONTACT_RE);
      add("FAIL", "TRUTH-02", `Unapproved/fabricated external domain or email (${m[0]}) — use official caelusagent.com / zhiguo.m@caelusagent.com (never invent @caelus.ai addresses).`);
    }
    if (GLOBAL_EN_CN_LEAK_RE.test(visibleText)) {
      const m = visibleText.match(GLOBAL_EN_CN_LEAK_RE);
      add("FAIL", "TRUTH-03", `Global EN market remit leakage detected ("${m[0]}") — keep CN/WeChat/RMB strictly off Global English external surfaces.`);
    }
    if (normSurface === "website" || normSurface === "collateral_print" || normSurface === "keynote") {
      const hardJargon = [...new Set(visibleText.match(CONSUMER_JARGON_HARD_RE) || [])];
      if (hardJargon.length > 0) {
        add("FAIL", "COPY-01", `Internal factory/ops jargon leaked into external ${surface}: ${hardJargon.join(", ")}. Translate into plain human language.`);
      }
      const softJargon = [...new Set(visibleText.match(CONSUMER_JARGON_SOFT_RE) || [])];
      if (softJargon.length > 0) {
        add("WARN", "COPY-01", `Technical/internal phrasing in external ${surface}: ${softJargon.join(", ")}. Prefer plain consumer wording.`);
      }
    }
    if (normSurface === "product_ui") {
      const shellText = productShellText ?? visibleText;
      const demoLeaks = [...new Set(shellText.match(PRODUCT_UI_DEMO_LEAK_RE) || [])];
      if (demoLeaks.length > 0) {
        add("WARN", "UX-01", `Demo/simulator control leaked inside product UI shell: ${demoLeaks.join(", ")}. Move preview toggles to an external harness.`);
      }
      const uiJargon = [...new Set(shellText.match(PRODUCT_UI_JARGON_RE) || [])];
      if (uiJargon.length > 0) {
        add("WARN", "UX-02", `EE/dev jargon or unconfirmed wake phrase inside consumer product UI: ${uiJargon.join(", ")}. Use plain household phrasing.`);
      }
    }
  }
}

export function auditStatic({ html = "", css = "", surface = "website", external = true, fileLabel = "inline" }) {
  const normSurface = normalizeSurface(surface);
  const findings = [];
  const add = (severity, rule, message, detail = "") => {
    findings.push({ severity, rule, message, detail, source: fileLabel });
  };

  const fullCss = css || extractCssFromHtml(html);
  const cleanCss = stripComments(fullCss);
  const blocks = splitCssBlocks(fullCss);
  const inlineStyles = html ? extractInlineStyles(html) : [];
  const visibleText = html ? extractVisibleText(html) : "";
  const isEmptySpaShell = Boolean(html) && visibleText.length < 40 && /<script\b/i.test(html);
  const isStarterPattern =
    Boolean(html) && /<!--\s*Caelus Pattern:|@caelus\/brand\/tokens\.css/i.test(html);

  // 1. Engineering Floor Checks
  if (/transition\s*:\s*[^;]*\ball\b/i.test(cleanCss)) {
    add("FAIL", "ENG-01", "Never use `transition: all` — transition explicit composited properties only.");
  }
  if (/transition(?:-property)?\s*:\s*[^;]*\b(left|top|right|bottom|width|height|margin|padding)\b/i.test(cleanCss)) {
    add("FAIL", "ENG-07", "Never animate layout-reflow properties (`left`, `top`, `width`, `height`, `margin`, `padding`) — use `transform` and `opacity`.");
  }
  if (/overflow-x\s*:\s*hidden\b/i.test(cleanCss)) {
    add("FAIL", "ENG-02", "Use `overflow-x: clip` instead of `overflow-x: hidden`.");
  }
  if (/(?:^|[;{]\s*)(?:width|min-width|max-width)\s*:\s*100vw\b/im.test(cleanCss)) {
    add("FAIL", "ENG-03", "Never use `100vw` width (causes horizontal overflow); use `100%`.");
  }
  if (cleanCss.length > 200 && !isStarterPattern && !/:focus-visible\b/.test(cleanCss)) {
    add("FAIL", "ENG-04", "Missing `:focus-visible` keyboard focus rule.");
  }
  if (cleanCss.length > 200 && !isStarterPattern && !/prefers-reduced-motion\s*:\s*reduce/i.test(cleanCss)) {
    add("FAIL", "ENG-05", "Missing `@media (prefers-reduced-motion: reduce)` fallback.");
  }
  if (/https?:\/\/fonts\.googleapis\.com|https?:\/\/cdn\.|unpkg\.com|jsdelivr\.net/i.test(html + fullCss)) {
    add("FAIL", "ENG-06", "External CDN dependency detected — Caelus artifacts must be self-hosted/offline-safe.");
  }

  // Kowalski Experiment 4 — Mechanical Web/Touch/Motion Hygiene Checks ("a check beats a sentence")
  const ungatedHovers = [];
  const bareVhBlocks = [];
  let reducedMotionNuke = false;
  for (const b of blocks) {
    const isPrint = b.media && /@media\s+print/i.test(b.media);
    if (isPrint) continue;
    if (/:hover\b/.test(b.selector)) {
      const gated = Boolean(b.media && /hover\s*:\s*hover/i.test(b.media));
      if (!gated) ungatedHovers.push(b.selector.slice(0, 48));
    }
    if (/\b100vh\b/i.test(b.body) && !/\b100(?:dvh|svh)\b/i.test(b.body)) {
      bareVhBlocks.push(b.selector.slice(0, 48));
    }
    if (
      b.media &&
      /prefers-reduced-motion\s*:\s*reduce/i.test(b.media) &&
      /\*/.test(b.selector) &&
      /transition-duration\s*:\s*0(?:\.0+)?1?m?s\s*!important/i.test(b.body)
    ) {
      reducedMotionNuke = true;
    }
  }
  if (ungatedHovers.length > 0 && normSurface !== "collateral_print") {
    add(
      "WARN",
      "ENG-08",
      `${ungatedHovers.length} ungated \`:hover\` rule(s) outside \`@media (hover: hover) and (pointer: fine)\` — causes sticky hover after tap on touch screens.`,
      ungatedHovers.slice(0, 4).join("; "),
    );
  }
  if (bareVhBlocks.length > 0 && normSurface !== "collateral_print") {
    add(
      "WARN",
      "ENG-09",
      `${bareVhBlocks.length} bare \`100vh\` block(s) without \`100dvh\` / \`100svh\` — causes mobile browser bar clipping/jump.`,
      bareVhBlocks.slice(0, 4).join("; "),
    );
  }
  if (reducedMotionNuke) {
    add(
      "WARN",
      "ENG-10",
      "Global `0.01ms !important` transition wipe inside `prefers-reduced-motion: reduce` — removes state feedback instead of keeping gentle opacity/color crossfades (120–160ms) while removing spatial motion.",
    );
  }

  // 2. Caelus VI & Token Hygiene Checks
  if (cleanCss.length > 200 && !isStarterPattern && !/--caelus-/.test(cleanCss)) {
    add("FAIL", "VI-01", "No `--caelus-*` canonical design tokens declared or imported.");
  }

  const nonRootBlocks = blocks.filter(
    (b) =>
      !/:root\b|\[data-caelus-theme=|\[data-caelus-atmosphere=|\.caelus-dark\b/.test(b.selector)
  );
  const rawHexLeaks = [];
  let pureBlackShadowFound = false;
  for (const b of nonRootBlocks) {
    // Skip Tailwind preflight placeholder/ring defaults when Tailwind is active (including vendor prefixes)
    const isTwPreflight = /::(?:-moz-|-webkit-input-)?placeholder|::backdrop|\*,\s*::before,\s*::after|\.ring-|\.(?:sm|md|lg|xl)?:?shadow-/.test(b.selector);
    const hexes = isTwPreflight ? [] : b.body.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
    for (const h of hexes) {
      if (!["#fff", "#ffffff", "#000", "#0000", "#000000"].includes(h.toLowerCase())) {
        rawHexLeaks.push(`${b.selector} -> ${h}`);
      }
    }
    if (/box-shadow\s*:[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,/i.test(b.body)) {
      pureBlackShadowFound = true;
    }
    const hasThickTop = /border-top\s*:\s*([2-9]|\d{2,})px\s+solid/i.test(b.body);
    const hasRadius = /border-radius\s*:\s*(?:var\(--[a-z0-9-]*radius[a-z0-9-]*\)|(?:[89]|[1-9]\d)px|[1-9]rem)/i.test(b.body);
    if (hasThickTop && hasRadius) {
      add("FAIL", "VI-02", `Corner-horn artifact on \`${b.selector}\`: never combine thick \`border-top\` with rounded corners.`);
    }
    const ffMatch = b.body.match(/font-family\s*:\s*([^;]+)/i);
    if (ffMatch && FORBIDDEN_FONTS.test(ffMatch[1])) {
      add("FAIL", "VI-03", `Forbidden font family in \`${b.selector}\`: ${ffMatch[1].trim()}. Use \`var(--caelus-font-sans)\` or \`var(--caelus-font-mono)\`.`);
    }
    if (/\bbody\b/.test(b.selector) && /font-weight\s*:\s*(100|200|300)\b/.test(b.body)) {
      add("FAIL", "VI-04", "Body copy must use `font-weight: 400` (never fragile 200/300 light body weight).");
    }
    if (/font-weight\s*:\s*200\b/.test(b.body)) {
      add("WARN", "VI-05", `Fragile \`font-weight: 200\` in \`${b.selector}\` — use \`300\` for Display Hero and \`400\` for headings.`);
    }
    if (/--caelus-hw-aqua|#3be5dc|#82f3ef|rgba\(\s*59\s*,\s*229\s*,\s*220/i.test(b.body)) {
      const allowedTelemetry = /(oled|telemetry|device-led|status-live|voice-screen|hub-ring|data-live|swatch)/i.test(b.selector);
      if (!allowedTelemetry) {
        add("FAIL", "VI-06", `Hardware Aqua (\`--caelus-hw-aqua\`) misused in \`${b.selector}\` — strictly reserved for live hardware LED / OLED telemetry.`);
      }
    }
  }
  for (const st of inlineStyles) {
    if (/box-shadow\s*:[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,/i.test(st)) pureBlackShadowFound = true;
    if (/border-top\s*:\s*([2-9]|\d{2,})px\s+solid/i.test(st) && /border-radius\s*:\s*(?:var\(--[a-z0-9-]*radius|(?:[89]|[1-9]\d)px)/i.test(st)) {
      add("FAIL", "VI-02", "Corner-horn artifact in inline `style`: never combine thick `border-top` with rounded corners.");
    }
  }
  if (pureBlackShadowFound) {
    add("WARN", "VI-13", "Pure-black `rgba(0,0,0,...)` shadow detected — tint elevation with Dusk (`rgba(31, 48, 86, ...)`).");
  }
  if (rawHexLeaks.length > 0) {
    add("WARN", "VI-07", `${rawHexLeaks.length} literal hex color(s) found outside \`:root\`; route through \`var(--caelus-*)\`.`, rawHexLeaks.slice(0, 6).join("; "));
  }
  if (normSurface === "product_ui" && cleanCss.length > 200 && !/:active\b/.test(cleanCss)) {
    add("WARN", "VI-14", "Missing `:active` tactile press state on `product_ui` surface (use `.caelus-press` or explicit `:active` micro-feedback).");
  }

  // HTML checks: B01 wordmark, Hallmark stamp, icon stroke-width, dead legal anchors
  if (html) {
    const hasB01Path =
      html.includes("M162.86 124.87") ||
      html.includes("caelus-b01-") ||
      (isStarterPattern &&
        (/\{\{B01_SVG\}\}|Insert canonical B01 SVG/i.test(html) || !/<(?:body|main|header|article|div)\b/i.test(html)));
    const hasTextWordmark = /class="[^"]*(?:wordmark|brand-mark|logo)[^"]*"[^>]*>\s*C\s*A\s*E\s*L\s*U\s*S\s*\.?\s*</i.test(html);
    if (hasTextWordmark && !hasB01Path) {
      add("FAIL", "VI-08", "Plain text `CAELUS` wordmark detected — replace with canonical `B01` SVG (`logos/caelus-b01-master.svg`).");
    } else if (!hasB01Path && html.length > 500 && !isEmptySpaShell) {
      add("WARN", "VI-09", "Canonical `B01` SVG wordmark not detected in document.");
    }
    const b01Svgs = html.match(/<svg\b[^>]*viewBox="90 58 495 80"[\s\S]*?<\/svg>/gi) || [];
    for (const s of b01Svgs) {
      if (!s.includes("M162.86 124.87") || !s.includes("M202.95 62") || !s.includes("M568.12 127.87")) {
        add("FAIL", "VI-08", "Incomplete or altered inline B01 SVG wordmark — inline exact master SVG (`C Λ E L U S .` including period dot).");
        break;
      }
    }
    if (/\/\*\s*Hallmark\s*·/i.test(html + fullCss)) {
      add("FAIL", "VI-10", "Legacy Hallmark CSS stamp found — follow `caelus-brand` natively without Hallmark boilerplate.");
    }
    const badIconStrokes = html.match(/<svg[^>]*viewBox="0 0 24 24"[^>]*stroke-width="(?!1\.5")[^"]+"/gi) || [];
    if (badIconStrokes.length > 0) {
      add("WARN", "VI-12", `${badIconStrokes.length} UI SVG icon(s) use non-canonical stroke-width (standard is \`1.5\`).`);
    }
    if (normSurface === "website") {
      const deadLegalRe = /<a\b[^>]*href="(?:#|#waitlist|#top|javascript:void\(0\))"[^>]*>[^<]*(?:Warranty|Returns|Privacy|Terms|Legal)[^<]*<\/a>/gi;
      const deadMatches = html.match(deadLegalRe) || [];
      if (deadMatches.length > 0) {
        add("FAIL", "WEB-01", `Dead or misleading policy/legal link(s) pointing to placeholder anchor (\`#\` / \`#waitlist\`): ${deadMatches.length} found.`);
      }
    }
    auditFixturesFromHtml(html, add);
    if (external && normSurface !== "brief_report") {
      auditThirdPartyLogosFromHtml(html, add);
    }
  }

  // 3. Surface-Specific Mechanical Checks
  if (normSurface === "collateral_print") {
    if (!/@media\s+print\b/i.test(cleanCss)) {
      add("FAIL", "PRINT-01", "Collateral/print surface missing `@media print` rules.");
    }
    if (/mask-image\s*:\s*radial-gradient\([\s\S]*?transparent/i.test(cleanCss)) {
      add("FAIL", "PRINT-02", "Banned fuzzy radial vignette mask detected on collateral artwork — use clean rounded crops or alpha cutouts.");
    }
    if (!/aspect-ratio\s*:/.test(cleanCss) && !/height\s*:\s*\d+(?:mm|px)/.test(cleanCss)) {
      add("WARN", "PRINT-03", "No locked physical `aspect-ratio` or fixed print height detected on collateral pages.");
    }
    const printBlocks = blocks.filter((b) => b.media && /@media\s+print/i.test(b.media) && /\.(?:page|sheet|a4-page)\b/.test(b.selector));
    for (const pb of printBlocks) {
      const padMatch = pb.body.match(/padding\s*:\s*([^;]+)/i);
      if (padMatch) {
        const mms = [...padMatch[1].matchAll(/(\d+(?:\.\d+)?)mm/g)].map((x) => Number(x[1]));
        if (mms.some((v) => v > 0 && v < 10)) {
          add("WARN", "PRINT-04", `Tight @media print padding (${padMatch[1].trim()}) on \`${pb.selector}\` — keep >= 10mm (pocket) or >= 14mm (A4).`);
        }
      }
    }
  }

  if (normSurface === "brief_report") {
    const isScrollytellingDeck = /class="[^"]*(?:chapter-rail|brief-rail|chapter-frame|brief-chapter)|data-brief-mode="scrollytelling"/.test(html);
    if (isScrollytellingDeck) {
      if (!/100svh/.test(cleanCss)) {
        add("WARN", "BRIEF-01", "Scrollytelling brief deck missing `100svh` one-frame-one-thought desktop chapter framing.");
      }
      if (!/scroll-snap-type\s*:\s*y\s+proximity/i.test(cleanCss)) {
        add("WARN", "BRIEF-02", "Scrollytelling brief deck missing gentle `scroll-snap-type: y proximity` desktop pacing.");
      }
    }
  }

  // 4. Static copy checks (for non-SPA HTML; hydrated React SPAs run this again post-render!)
  if (!isEmptySpaShell) {
    const nonOnsiteText =
      html && normSurface === "website" ? extractVisibleText(stripOnsiteBlocks(html)) : visibleText;
    auditVisibleCopy({ visibleText, nonOnsiteText, surface, external, add });
  }

  const fails = findings.filter((f) => f.severity === "FAIL").length;
  const warns = findings.filter((f) => f.severity === "WARN").length;
  return {
    ok: fails === 0,
    verdict: fails === 0 ? (warns === 0 ? "pass" : "pass_with_warnings") : "fail",
    surface,
    counts: { fail: fails, warn: warns },
    findings,
  };
}

// ---------------- Native Headless Chrome CDP Render Engine (Zero npm deps!) ----------------

function findChrome() {
  for (const p of CHROME_CANDIDATES) {
    if (existsSync(p)) return p;
  }
  return null;
}

async function launchChromeCDP() {
  const bin = findChrome();
  if (!bin) throw new Error("No local Chrome/Chromium binary found for --render audit.");
  const proc = spawn(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--remote-debugging-port=0",
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const wsUrl = await new Promise((resolveUrl, reject) => {
    let stderr = "";
    const timer = setTimeout(() => {
      proc.kill("SIGKILL");
      reject(new Error(`Timed out starting headless Chrome: ${stderr.slice(-300)}`));
    }, 12000);
    proc.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolveUrl(m[1]);
      }
    });
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}): ${stderr.slice(-300)}`));
    });
  });

  const httpBase = wsUrl.replace(/^ws:\/\//, "http://").replace(/\/devtools\/browser\/.*$/, "");
  const targets = await (await fetch(`${httpBase}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
    }
  });

  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      const id = nextId++;
      pending.set(id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const close = async () => {
    try { ws.close(); } catch {}
    try { proc.kill("SIGTERM"); } catch {}
  };

  await send("Page.enable");
  await send("Runtime.enable");
  return { send, close };
}

export function resolveAuditTargetPaths(target, shotDir = null) {
  const isHttp = /^https?:\/\//.test(target);
  const url = isHttp ? target : pathToFileURL(resolve(target)).href;
  const slug = isHttp
    ? target.replace(/^https?:\/\//, "").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "") || "live"
    : basename(target).replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-") || "page";
  const outDir = shotDir
    ? resolve(shotDir)
    : join(isHttp ? "/tmp/caelus-audit-shots" : dirname(resolve(target)), isHttp ? "" : ".caelus-audit-shots");
  return { isHttp, url, slug, outDir };
}

export async function auditRender({ target, surface = "website", external = true, shotDir = null }) {
  const normSurface = normalizeSurface(surface);
  const { url, slug, outDir } = resolveAuditTargetPaths(target, shotDir);
  mkdirSync(outDir, { recursive: true });

  const cdp = await launchChromeCDP();
  const findings = [];
  const screenshots = [];
  const metrics = {};

  const viewports = [
    { tag: "desktop-1440", width: 1440, height: 900, saveShot: true },
    { tag: "laptop-1280", width: 1280, height: 800, saveShot: true },
    ...(normSurface === "product_ui" ? [{ tag: "tablet-768", width: 768, height: 1024, saveShot: false }] : []),
    { tag: "mobile-375", width: 375, height: 812, saveShot: true },
  ];

  try {
    for (const vp of viewports) {
      await cdp.send("Emulation.setEmulatedMedia", { media: "screen" });
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width < 600,
      });
      await cdp.send("Page.navigate", { url });
      await new Promise((r) => setTimeout(r, 750));

      const evalRes = await cdp.send("Runtime.evaluate", {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          let clsScore = 0;
          try {
            const entries = performance.getEntriesByType('layout-shift') || [];
            for (const e of entries) {
              if (!e.hadRecentInput) clsScore += (e.value || 0);
            }
          } catch {}
          if (document.fonts && document.fonts.ready) {
            await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
          }
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          try {
            const entries2 = performance.getEntriesByType('layout-shift') || [];
            let totalCls = 0;
            for (const e of entries2) {
              if (!e.hadRecentInput) totalCls += (e.value || 0);
            }
            clsScore = Math.max(clsScore, totalCls);
          } catch {}

          const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
          const brokenImgs = [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.alt || i.src.slice(0, 60));

          const cv = document.createElement('canvas');
          cv.width = 1; cv.height = 1;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          function toRgba(cssColor) {
            if (!cssColor || cssColor === 'transparent' || cssColor === 'rgba(0, 0, 0, 0)') return [0, 0, 0, 0];
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = '#000000';
            ctx.fillStyle = cssColor;
            ctx.fillRect(0, 0, 1, 1);
            const d = ctx.getImageData(0, 0, 1, 1).data;
            return [d[0], d[1], d[2], d[3] / 255];
          }
          function lum([r, g, b]) {
            const f = v => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
          }
          function ratio(c1, c2) {
            const l1 = lum(c1), l2 = lum(c2);
            return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
          }
          function blendOver(fg, bg) {
            const a = fg[3];
            return [
              fg[0] * a + bg[0] * (1 - a),
              fg[1] * a + bg[1] * (1 - a),
              fg[2] * a + bg[2] * (1 - a),
              1,
            ];
          }
          function resolveBg(el) {
            let cur = el;
            const translucentLayers = [];
            let baseStops = [[249, 247, 244, 1]];
            while (cur && cur.nodeType === 1) {
              const cs = getComputedStyle(cur);
              const bgImg = cs.backgroundImage;
              if (bgImg && bgImg !== 'none') {
                if (/url\\(/i.test(bgImg)) return { skip: true };
                if (/linear-gradient/i.test(bgImg)) {
                  const stops = bgImg.match(/(?:oklch|rgb|rgba|hsl|hsla)\\([^)]+\\)|#[0-9a-fA-F]{3,8}/g) || [];
                  const parsed = stops.map(s => toRgba(s)).filter(c => c[3] >= 0.7);
                  if (parsed.length >= 2) {
                    const lums = parsed.map(c => lum(c));
                    const span = Math.max(...lums) - Math.min(...lums);
                    if (span <= 0.28) { baseStops = parsed; break; }
                  }
                  return { skip: true };
                }
              }
              const bg = toRgba(cs.backgroundColor);
              if (bg[3] >= 0.96) { baseStops = [bg]; break; }
              if (bg[3] >= 0.05) translucentLayers.push(bg);
              cur = cur.parentElement;
            }
            let stops = baseStops;
            for (let i = translucentLayers.length - 1; i >= 0; i--) {
              const layer = translucentLayers[i];
              stops = stops.map(b => blendOver(layer, b));
            }
            return { skip: false, bgStops: stops };
          }

          const innerOverflows = [];
          if (window.innerWidth >= 1200) {
            for (const el of document.querySelectorAll('.board-scroll, .wf-board, .stage-pin, .caelus-card, main section')) {
              const cs = getComputedStyle(el);
              if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 4) {
                innerOverflows.push({ cls: el.className.toString().slice(0, 40), diff: Math.round(el.scrollWidth - el.clientWidth) });
              }
            }
          }

          const clippedText = [];
          for (const el of document.querySelectorAll('.brief-wf-bar, .wf-bar, .bar-text, .pill, .badge, .tag, button')) {
            const r = el.getBoundingClientRect();
            if (r.width < 10 || r.height < 10) continue;
            const cs = getComputedStyle(el);
            if ((cs.overflowX === 'hidden' || cs.overflow === 'hidden') && el.scrollWidth > el.clientWidth + 3) {
              const txt = (el.textContent || '').trim().slice(0, 32);
              if (txt) clippedText.push({ text: txt, diff: Math.round(el.scrollWidth - el.clientWidth) });
            }
            if (clippedText.length >= 6) break;
          }

          // Rendered B01 SVG aspect ratio (canonical 495/80 = 6.1875), >=88px min-width, & chrome max-height (<=44px)
          const badLogos = [];
          const b01Nodes = [...document.querySelectorAll('svg[viewBox="90 58 495 80"]')];
          let visibleB01Count = 0;
          for (const svg of b01Nodes) {
            const r = svg.getBoundingClientRect();
            if (r.width < 1 || r.height < 1) continue;
            visibleB01Count++;
            const ar = r.width / r.height;
            const inChrome = Boolean(svg.closest('header, nav, .caelus-slide-head, .caelus-top-bar'));
            if (Math.abs(ar - 6.1875) > 0.35 || r.width < 86 || r.height < 13.5 || (inChrome && r.height > 44)) {
              badLogos.push({ w: Number(r.width.toFixed(1)), h: Number(r.height.toFixed(1)), ar: Number(ar.toFixed(2)), oversizedChrome: inChrome && r.height > 44 });
            }
          }

          // Live DOM SVG icon stroke check & computed pure-black shadow check
          let badLiveIconStrokes = 0;
          for (const svg of document.querySelectorAll('svg[viewBox="0 0 24 24"]')) {
            const r = svg.getBoundingClientRect();
            if (r.width < 4 || r.height < 4) continue;
            const sw = svg.getAttribute('stroke-width');
            if (sw && sw !== '1.5') badLiveIconStrokes++;
          }
          let blackComputedShadows = 0;
          for (const el of document.querySelectorAll('div, section, article, aside, header, nav, button')) {
            const bs = getComputedStyle(el).boxShadow;
            if (bs && bs !== 'none' && /rgba?\\(\\s*0\\s*,\\s*0\\s*,\\s*0\\s*[,)]/.test(bs)) {
              blackComputedShadows++;
              if (blackComputedShadows >= 3) break;
            }
          }

          // Check contrast + micro-font sizes
          const lowContrast = [];
          const microText = [];
          const textNodes = document.querySelectorAll('h1, h2, h3, h4, p, a, button, li, dt, dd, th, td, span');
          for (const el of textNodes) {
            const r = el.getBoundingClientRect();
            if (r.width < 4 || r.height < 4) continue;
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.05) continue;
            const ownText = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('');
            if (!ownText || ownText.length < 2) continue;
            const fontSize = parseFloat(cs.fontSize);
            if (window.innerWidth >= 1280 && fontSize < 10.5 && microText.length < 6) {
              microText.push({ text: ownText.slice(0, 28), px: Number(fontSize.toFixed(1)) });
            }
            // WCAG 2.1 SC 1.4.3 exempts inactive/disabled UI controls from minimum contrast
            if (el.matches(':disabled, [aria-disabled="true"]') || el.closest(':disabled, [aria-disabled="true"]')) continue;
            const resolved = resolveBg(el);
            if (resolved.skip) continue;
            const fg = toRgba(cs.color);
            const alpha = fg[3] * Number(cs.opacity);
            let worstCr = 99;
            for (const bg of resolved.bgStops) {
              const blendedFg = [
                fg[0] * alpha + bg[0] * (1 - alpha),
                fg[1] * alpha + bg[1] * (1 - alpha),
                fg[2] * alpha + bg[2] * (1 - alpha),
              ];
              worstCr = Math.min(worstCr, ratio(blendedFg, bg));
            }
            const minReq = fontSize >= 24 || (fontSize >= 18.66 && Number(cs.fontWeight) >= 600) ? 3.0 : 4.5;
            if (worstCr < minReq && lowContrast.length < 8) {
              lowContrast.push({ text: ownText.slice(0, 32), cr: Number(worstCr.toFixed(2)), req: minReq, size: Math.round(fontSize) });
            }
          }

          // Expanded mobile touch target check (BOTH height AND width >= 44px; 42px tolerance)
          const smallTargets = [];
          if (window.innerWidth <= 420) {
            for (const el of document.querySelectorAll('button, a[href], summary, input[type="submit"], [role="switch"], [role="tab"]')) {
              if (el.matches('.jargon-link, .jargon-btn, [data-term]')) continue;
              if (el.tagName === 'A' && el.closest('p, dd, td') && !el.closest('nav, header, footer')) continue;
              if (el.tagName === 'A' && el.closest('.a4-page, .page, .qsg-page')) continue;
              const r = el.getBoundingClientRect();
              if (r.width < 2 || r.height < 2) continue;
              if ((r.height < 42 || r.width < 42) && smallTargets.length < 8) {
                smallTargets.push({ tag: el.tagName.toLowerCase(), label: (el.textContent || el.getAttribute('aria-label') || el.className).trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) });
              }
            }
          }

          // Software UI checks (product_ui): duplicate .status-live pills, visible h1, out-of-range sliders, sticky occlusion
          const visibleLivePills = [...document.querySelectorAll('.status-live')].filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden';
          }).length;
          const visibleH1Count = [...document.querySelectorAll('h1')].filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden';
          }).length;
          const outOfRangeSliders = [...document.querySelectorAll('input[type="range"]')].filter(el => {
            const min = Number(el.min === '' ? 0 : el.min);
            const max = Number(el.max === '' ? 100 : el.max);
            const attrVal = el.getAttribute('value');
            if (attrVal === null) return false;
            const v = Number(attrVal);
            return v < min || v > max;
          }).map(el => ({ id: el.id || el.getAttribute('aria-label') || 'range', val: el.getAttribute('value'), min: el.min, max: el.max }));

          // WCAG 1.4.11 non-text input edge contrast check (>= 3:1 against surrounding surface)
          const lowInputBorders = [];
          for (const inp of document.querySelectorAll('input:not([type="range"]):not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select')) {
            const r = inp.getBoundingClientRect();
            if (r.width < 24 || r.height < 20) continue;
            const cs = getComputedStyle(inp);
            if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.1) continue;
            const bw = parseFloat(cs.borderTopWidth) || 0;
            if (bw < 0.5) continue;
            const bCol = toRgba(cs.borderTopColor);
            const pBg = resolveBg(inp.parentElement || document.body);
            if (pBg.skip || !pBg.bgStops?.length) continue;
            const parentBase = pBg.bgStops[0];
            const alpha = bCol[3];
            const blendedBorder = alpha < 1
              ? [
                  bCol[0] * alpha + parentBase[0] * (1 - alpha),
                  bCol[1] * alpha + parentBase[1] * (1 - alpha),
                  bCol[2] * alpha + parentBase[2] * (1 - alpha),
                  1,
                ]
              : bCol;
            const cr = ratio(blendedBorder, parentBase);
            if (cr < 2.95) {
              lowInputBorders.push({
                label: (inp.getAttribute('aria-label') || inp.getAttribute('placeholder') || inp.tagName).slice(0, 28),
                cr: Number(cr.toFixed(2)),
              });
              if (lowInputBorders.length >= 4) break;
            }
          }

          // Per-surface typography scale & canonical radius ladder telemetry (SPEC-01 / SPEC-02)
          const visibleH1Sizes = [...document.querySelectorAll('h1')]
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden';
            })
            .map((el) => Number(parseFloat(getComputedStyle(el).fontSize).toFixed(1)));
          const CANON_RADII = [0, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 30, 32, 34, 38];
          const offLadderCards = [];
          for (const card of document.querySelectorAll('article, .caelus-tile, .caelus-glass-card, .caelus-card')) {
            const r = card.getBoundingClientRect();
            if (r.width < 80 || r.height < 60) continue;
            const rad = Math.round(parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0);
            if (rad > 0 && rad < 900 && !CANON_RADII.includes(rad)) {
              offLadderCards.push({ cls: card.className.toString().slice(0, 32), rad });
              if (offLadderCards.length >= 4) break;
            }
          }

          let stickyOccludedHeading = null;
          const stickyHeader = [...document.querySelectorAll('header')].find(h => {
            const pos = getComputedStyle(h).position;
            const r = h.getBoundingClientRect();
            return (pos === 'sticky' || pos === 'fixed') && r.height > 20 && r.top <= 5;
          });
          if (stickyHeader) {
            const hb = stickyHeader.getBoundingClientRect().bottom;
            const firstH = [...document.querySelectorAll('main h1, main h2')].find(h => h.getBoundingClientRect().height > 10);
            if (firstH) {
              const fr = firstH.getBoundingClientRect();
              if (fr.top < hb - 4 && fr.bottom > stickyHeader.getBoundingClientRect().top) {
                stickyOccludedHeading = { text: (firstH.textContent || '').trim().slice(0, 30), top: Math.round(fr.top), headerBottom: Math.round(hb) };
              }
            }
          }

          const loadedFonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, ''));
          const codeFallbackCount = [...document.querySelectorAll('code')].filter(c => {
            const r = c.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return false;
            return !/IBM Plex Mono/i.test(getComputedStyle(c).fontFamily);
          }).length;

          let chapter2Bleed = null;
          const chapters = [...document.querySelectorAll('main > section')];
          if (chapters.length >= 2 && window.innerWidth >= 1024) {
            const c2Top = Math.round(chapters[1].getBoundingClientRect().top);
            chapter2Bleed = { c2Top, vh: window.innerHeight, bleeds: c2Top < window.innerHeight - 12 };
          }
          const railEl = document.querySelector('.brief-rail, .chapter-rail');
          const railVisible = railEl ? getComputedStyle(railEl).display !== 'none' : null;

          const pages = [...document.querySelectorAll('.page, .qsg-page, .a4-page')];
          const visiblePages = pages.filter(p => p.getBoundingClientRect().height > 100);
          const pageHeights = visiblePages.map(p => Math.round(p.getBoundingClientRect().height));
          const pageHeightSpread = pageHeights.length >= 2 ? Math.max(...pageHeights) - Math.min(...pageHeights) : 0;
          const clippedPages = visiblePages
            .filter(p => p.scrollHeight > p.clientHeight + 4)
            .map((p, idx) => ({ idx: idx + 1, overflowY: Math.round(p.scrollHeight - p.clientHeight) }));
          const a4Pages = [...document.querySelectorAll('.a4-page')].filter(p => p.getBoundingClientRect().height > 100);
          const a4WordCounts = a4Pages.map((p, idx) => {
            const txt = (p.innerText || '').trim();
            return { page: idx + 1, words: txt ? txt.split(/\\s+/).length : 0 };
          });
          let a4WebCards = 0;
          for (const p of a4Pages) {
            for (const child of p.querySelectorAll('div, section, article')) {
              const cs = getComputedStyle(child);
              if (parseFloat(cs.borderRadius) >= 12 && cs.boxShadow && cs.boxShadow !== 'none') a4WebCards++;
            }
          }

          const hydratedText = (document.body?.innerText || '').replace(/\\s+/g, ' ').trim();
          let nonOnsiteHydratedText = hydratedText;
          if (window.innerWidth >= 1440 && document.body) {
            if (
              document.documentElement.matches('[data-channel-mode="onsite"]') ||
              document.body.matches('[data-channel-mode="onsite"]')
            ) {
              nonOnsiteHydratedText = '';
            } else if (document.querySelector('[data-channel-mode="onsite"]')) {
              const clone = document.body.cloneNode(true);
              clone.querySelectorAll('[data-channel-mode="onsite"]').forEach((n) => n.remove());
              nonOnsiteHydratedText = (clone.innerText || clone.textContent || '').replace(/\\s+/g, ' ').trim();
            }
          }
          const liveFixtures = window.innerWidth >= 1440
            ? [...document.querySelectorAll('[data-fixture]')].map((el) => {
                const txt = (el.innerText || '').replace(/\\s+/g, ' ').trim();
                const anc = el.parentElement?.closest('[data-fixture]');
                const ancTxt = anc ? (anc.innerText || '').replace(/\\s+/g, ' ').trim() : '';
                return { txt, ancTxt };
              })
            : [];
          const liveLogoLabels = window.innerWidth >= 1440
            ? [
                ...[...document.querySelectorAll('img[alt]')].map((i) => ({ kind: 'img', val: (i.getAttribute('alt') || '').trim() })),
                ...[...document.querySelectorAll('svg[aria-label]')].map((s) => ({ kind: 'svg', val: (s.getAttribute('aria-label') || '').trim() })),
              ].filter((x) => x.val)
            : [];
          const shellEl = document.querySelector('[data-product-shell]');
          const productShellText = shellEl ? (shellEl.innerText || '').replace(/\\s+/g, ' ').trim() : null;

          return {
            docOverflow,
            brokenImgs,
            innerOverflows,
            clippedText,
            badLogos,
            visibleB01Count,
            badLiveIconStrokes,
            blackComputedShadows,
            lowContrast,
            microText,
            smallTargets,
            visibleLivePills,
            visibleH1Count,
            visibleH1Sizes,
            offLadderCards,
            outOfRangeSliders,
            lowInputBorders,
            stickyOccludedHeading,
            loadedFonts: [...new Set(loadedFonts)],
            codeFallbackCount,
            chapter2Bleed,
            railVisible,
            pageHeightSpread,
            clippedPages,
            a4WordCounts,
            a4WebCards,
            hydratedText: window.innerWidth >= 1440 ? hydratedText : '',
            nonOnsiteHydratedText: window.innerWidth >= 1440 ? nonOnsiteHydratedText : '',
            liveFixtures,
            liveLogoLabels,
            productShellText: window.innerWidth >= 1440 ? productShellText : null,
            scrollHeight: document.documentElement.scrollHeight,
            clsScore: Number(clsScore.toFixed(4)),
          };
        })()`,
      });

      if (evalRes.exceptionDetails) {
        throw new Error(`CDP eval error at ${vp.tag}: ${evalRes.exceptionDetails.exception?.description || evalRes.exceptionDetails.text}`);
      }
      const m = evalRes.result.value;
      // Avoid dumping giant hydrated text into returned metrics JSON
      const hydratedText = m.hydratedText;
      const nonOnsiteHydratedText = m.nonOnsiteHydratedText;
      const liveFixtures = m.liveFixtures || [];
      const liveLogoLabels = m.liveLogoLabels || [];
      const productShellText = m.productShellText;
      delete m.hydratedText;
      delete m.nonOnsiteHydratedText;
      delete m.liveFixtures;
      delete m.liveLogoLabels;
      delete m.productShellText;
      metrics[vp.tag] = m;

      if (m.docOverflow > 2) {
        findings.push({ severity: "FAIL", rule: "RENDER-01", message: `Horizontal page overflow (+${m.docOverflow}px) at ${vp.tag}.` });
      }
      if (typeof m.clsScore === "number" && m.clsScore > 0.1) {
        findings.push({ severity: "FAIL", rule: "RENDER-16", message: `High Cumulative Layout Shift (CLS=${m.clsScore} > 0.10) at ${vp.tag}.` });
      } else if (typeof m.clsScore === "number" && m.clsScore > 0.05) {
        findings.push({ severity: "WARN", rule: "RENDER-16", message: `Elevated Cumulative Layout Shift (CLS=${m.clsScore} > 0.05) at ${vp.tag}.` });
      }
      if (m.brokenImgs.length > 0) {
        findings.push({ severity: "FAIL", rule: "RENDER-02", message: `Broken image(s) at ${vp.tag}: ${m.brokenImgs.join(", ")}` });
      }
      if (m.innerOverflows.length > 0) {
        findings.push({ severity: "FAIL", rule: "RENDER-03", message: `Inner panel horizontal scrollbar at ${vp.tag}: ${JSON.stringify(m.innerOverflows)}` });
      }
      if (m.lowContrast.length > 0) {
        findings.push({
          severity: "FAIL",
          rule: "RENDER-04",
          message: `WCAG AA contrast failure(s) at ${vp.tag}: ${m.lowContrast.slice(0, 4).map((x) => `"${x.text}" (${x.cr}:1 < ${x.req}:1)`).join("; ")}`,
        });
      }
      if (m.clippedText.length > 0) {
        findings.push({
          severity: "FAIL",
          rule: "RENDER-08",
          message: `Clipped bar/button text at ${vp.tag}: ${m.clippedText.map((x) => `"${x.text}" (+${x.diff}px)`).join("; ")}`,
        });
      }
      if (m.badLogos.length > 0 && (vp.tag === "desktop-1440" || vp.tag === "mobile-375")) {
        findings.push({
          severity: "FAIL",
          rule: "RENDER-12",
          message: `Distorted or undersized rendered B01 SVG wordmark at ${vp.tag}: ${m.badLogos.map((x) => `${x.w}×${x.h}px (ratio ${x.ar}:1, min 88px wide, expected ~6.19:1)`).join("; ")}`,
        });
      }
      if (m.microText.length > 0) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-09",
          message: `Sub-10.5px micro-text at ${vp.tag}: ${m.microText.map((x) => `"${x.text}" (${x.px}px)`).join("; ")}`,
        });
      }
      if (m.smallTargets.length > 0) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-10",
          message: `Interactive control/link(s) below 44×44px touch target at ${vp.tag}: ${m.smallTargets.map((x) => `<${x.tag}> "${x.label}" (${x.w}×${x.h}px)`).join("; ")}`,
        });
      }
      if (vp.tag === "desktop-1440") {
        // Run full truth/pricing/jargon/demo-leak checks on hydrated SPA copy!
        const addRenderFinding = (severity, rule, message, detail = "") =>
          findings.push({ severity, rule, message, detail });
        auditVisibleCopy({
          visibleText: hydratedText,
          nonOnsiteText: nonOnsiteHydratedText,
          productShellText,
          surface,
          external,
          add: addRenderFinding,
        });
        for (const lf of liveFixtures) {
          if (FIXTURE_PRICE_RE.test(lf.txt)) {
            addRenderFinding(
              "FAIL",
              "FIXTURE-01",
              "Element with `data-fixture` must not contain retail prices (`$`, `¥`, `€`, `£`).",
              lf.txt.slice(0, 64)
            );
          }
          if (!FIXTURE_LABEL_RE.test(lf.txt) && !FIXTURE_LABEL_RE.test(lf.ancTxt)) {
            addRenderFinding(
              "FAIL",
              "FIXTURE-01",
              "Element with `data-fixture` must include a visible preview label (`Illustrative` / `Preview` / `示意` / `占位`).",
              lf.txt.slice(0, 64) || "<empty>"
            );
          }
        }
        if (external && normSurface !== "brief_report") {
          const liveLogoHits = liveLogoLabels
            .filter((x) => THIRD_PARTY_LOGO_BRAND_RE.test(x.val))
            .map((x) => `${x.kind}[${x.kind === "img" ? "alt" : "aria-label"}="${x.val.slice(0, 40)}"]`);
          if (liveLogoHits.length > 0) {
            addRenderFinding(
              "FAIL",
              "LOGO-01",
              `Unauthorized third-party ecosystem logo mark detected (${[...new Set(liveLogoHits)].slice(0, 4).join(", ")}) — use plain-text typographic wordmarks only per SOT v1.1–v1.4 (no Tuya/Xiaomi/Aqara/Matter/HomeKit/Home Assistant/Nabu Casa logos).`
            );
          }
        }
        if (m.visibleB01Count === 0) {
          findings.push({ severity: "WARN", rule: "VI-09", message: "No visible canonical `B01` SVG wordmark found in rendered DOM." });
        }
        if (m.badLiveIconStrokes > 0) {
          findings.push({ severity: "WARN", rule: "VI-12", message: `${m.badLiveIconStrokes} rendered 24×24 SVG icon(s) use non-canonical stroke-width (standard is \`1.5\`).` });
        }
        if (m.blackComputedShadows > 0) {
          findings.push({ severity: "WARN", rule: "VI-13", message: `Computed pure-black \`rgba(0,0,0,...)\` box-shadow found on ${m.blackComputedShadows} rendered element(s) — tint elevation with Dusk.` });
        }
        if (!m.loadedFonts.some((f) => /Plus Jakarta Sans/i.test(f))) {
          findings.push({
            severity: "WARN",
            rule: "RENDER-13",
            message: `Canonical Plus Jakarta Sans font did not load (loaded: ${m.loadedFonts.join(", ") || "none"}).`,
          });
        }
        if (m.codeFallbackCount > 0) {
          findings.push({
            severity: "WARN",
            rule: "RENDER-13",
            message: `${m.codeFallbackCount} visible <code> element(s) do not resolve to IBM Plex Mono (add \`code, pre { font-family: var(--caelus-font-mono); }\`).`,
          });
        }
        if (normSurface === "product_ui" && m.visibleLivePills > 1) {
          findings.push({
            severity: "WARN",
            rule: "UX-03",
            message: `${m.visibleLivePills} simultaneous visible \`.status-live\` pills at ${vp.tag} — Single Connectivity Pill Law requires at most 1 per viewport.`,
          });
        }
        if (m.outOfRangeSliders.length > 0) {
          findings.push({
            severity: "FAIL",
            rule: "UX-05",
            message: `Slider value outside [min, max] bounds: ${JSON.stringify(m.outOfRangeSliders)}`,
          });
        }
        if (m.lowInputBorders && m.lowInputBorders.length > 0) {
          findings.push({
            severity: "WARN",
            rule: "RENDER-15",
            message: `Input field border contrast below 3:1 (WCAG 1.4.11) at ${vp.tag}: ${m.lowInputBorders.map((x) => `"${x.label}" (${x.cr}:1)`).join("; ")} — use \`.caelus-input\` / \`--caelus-input-border\`.`,
          });
        }
      }
      if (normSurface === "product_ui" && vp.tag === "mobile-375" && m.visibleH1Count === 0) {
        findings.push({
          severity: "WARN",
          rule: "UX-04",
          message: "No visible semantic `<h1>` heading at mobile-375 viewport.",
        });
      }
      if (normSurface === "product_ui" && vp.tag === "mobile-375" && m.visibleH1Sizes?.length > 0) {
        const out = m.visibleH1Sizes.filter((px) => px < 20 || px > 32);
        if (out.length > 0) {
          findings.push({
            severity: "WARN",
            rule: "SPEC-01",
            message: `Mobile product_ui <h1> size (${out.join("px, ")}px) outside canonical App UI spec bounds (20–32px; target 24px).`,
          });
        }
      }
      if (normSurface === "product_ui" && vp.tag === "desktop-1440" && m.offLadderCards?.length > 0) {
        findings.push({
          severity: "WARN",
          rule: "SPEC-02",
          message: `Card/tile border-radius off canonical Caelus radius ladder: ${m.offLadderCards.map((x) => `${x.cls} (${x.rad}px)`).join("; ")}.`,
        });
      }
      if (normSurface === "product_ui" && m.stickyOccludedHeading) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-14",
          message: `Sticky header occludes heading "${m.stickyOccludedHeading.text}" at ${vp.tag} (top=${m.stickyOccludedHeading.top}px < headerBottom=${m.stickyOccludedHeading.headerBottom}px).`,
        });
      }
      if (normSurface === "brief_report" && vp.tag === "desktop-1440" && m.railVisible !== null && m.chapter2Bleed?.bleeds) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-05",
          message: `Brief Chapter 2 bleeds into initial 1440x900 viewport (top=${m.chapter2Bleed.c2Top}px < ${m.chapter2Bleed.vh}px).`,
        });
      }
      if (normSurface === "brief_report" && vp.tag === "laptop-1280" && m.railVisible === false) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-06",
          message: "Right-edge chapter rail is hidden at 1280px laptop width — make visible >= 75rem (1200px).",
        });
      }
      if (normSurface === "collateral_print" && vp.tag === "desktop-1440") {
        if (m.pageHeightSpread > 4) {
          findings.push({ severity: "FAIL", rule: "RENDER-07", message: `Collateral pages drift in height by ${m.pageHeightSpread}px — lock exact aspect-ratio on every page.` });
        }
        if (m.clippedPages.length > 0) {
          findings.push({ severity: "FAIL", rule: "RENDER-11", message: `Locked collateral page(s) clip vertically at desktop-1440: ${JSON.stringify(m.clippedPages)}` });
        }
        if (m.a4WebCards > 0) {
          findings.push({ severity: "WARN", rule: "PRINT-05", message: `${m.a4WebCards} rounded shadowed web card(s) detected inside A4 print sheet — use flat Swiss hairlines on uncoated paper.` });
        }
        for (const wc of m.a4WordCounts) {
          if (wc.words > 260) {
            findings.push({ severity: "FAIL", rule: "COPY-03", message: `A4 Page ${wc.page} severely exceeds <=220 words/side budget (${wc.words} words).` });
          } else if (wc.words > 220) {
            findings.push({ severity: "WARN", rule: "COPY-03", message: `A4 Page ${wc.page} exceeds <=220 words/side editorial cap (${wc.words} words).` });
          }
        }
      }

      if (normSurface === "collateral_print" && vp.tag === "laptop-1280") {
        const spreadRes = await cdp.send("Runtime.evaluate", {
          awaitPromise: true,
          returnByValue: true,
          expression: `(async () => {
            const btn = [...document.querySelectorAll('button')].find(b => /spread/i.test(b.textContent || '') && b.getBoundingClientRect().width > 10);
            if (!btn) return { tested: false };
            btn.click();
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
            const pages = [...document.querySelectorAll('.a4-page, .page')].filter(p => p.getBoundingClientRect().height > 100);
            const clipped = pages.filter(p => p.scrollHeight > p.clientHeight + 4).map((p, i) => ({ idx: i + 1, overflowY: Math.round(p.scrollHeight - p.clientHeight) }));
            return { tested: true, clipped };
          })()`,
        });
        if (spreadRes.result.value?.tested && spreadRes.result.value.clipped.length > 0) {
          findings.push({
            severity: "FAIL",
            rule: "RENDER-11",
            message: `Spread mode at laptop-1280 clips locked collateral pages vertically: ${JSON.stringify(spreadRes.result.value.clipped)} (restrict Spread Mode to >=1400px).`,
          });
        }
      }

      if (vp.saveShot) {
        const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
        const shotPath = join(outDir, `${slug}-${vp.tag}.png`);
        writeFileSync(shotPath, Buffer.from(shot.data, "base64"));
        screenshots.push({ viewport: vp.tag, path: shotPath });
      }

      if (vp.tag === "desktop-1440") {
        const fullHeight = Math.min(m.scrollHeight, 12000);
        const fullShot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: vp.width, height: fullHeight, scale: 1 },
        });
        const fullPath = join(outDir, `${slug}-desktop-1440-full.png`);
        writeFileSync(fullPath, Buffer.from(fullShot.data, "base64"));
        screenshots.push({ viewport: "desktop-1440-full", path: fullPath });

        if (normSurface === "collateral_print") {
          await cdp.send("Emulation.setEmulatedMedia", { media: "print" });
          await new Promise((r) => setTimeout(r, 250));
          const printCheck = await cdp.send("Runtime.evaluate", {
            returnByValue: true,
            expression: `(() => {
              const pages = [...document.querySelectorAll('.a4-page, .page, .qsg-page')].filter(p => p.getBoundingClientRect().height > 100);
              return pages.filter(p => p.scrollHeight > p.clientHeight + 4).map((p, i) => ({ idx: i + 1, overflowY: Math.round(p.scrollHeight - p.clientHeight) }));
            })()`,
          });
          if ((printCheck.result.value || []).length > 0) {
            findings.push({
              severity: "FAIL",
              rule: "PRINT-06",
              message: `@media print clips locked collateral page(s) vertically: ${JSON.stringify(printCheck.result.value)}`,
            });
          }
          await cdp.send("Emulation.setEmulatedMedia", { media: "screen" });
        }
      }
    }
  } finally {
    await cdp.close();
  }

  const fails = findings.filter((f) => f.severity === "FAIL").length;
  const warns = findings.filter((f) => f.severity === "WARN").length;
  return { ok: fails === 0, counts: { fail: fails, warn: warns }, findings, screenshots, metrics };
}

export async function runAudit({ target, html = "", css = "", surface = "website", external = true, render = false, shotDir = null }) {
  let contentHtml = html;
  let contentCss = css;
  let fileLabel = target || "inline";

  if (target && !/^https?:\/\//.test(target)) {
    const abs = resolve(target);
    if (!existsSync(abs) || !statSync(abs).isFile()) {
      throw new Error(`Target file not found: ${target}`);
    }
    const raw = readFileSync(abs, "utf8");
    const ext = extname(abs).toLowerCase();
    if (ext === ".css") contentCss = raw;
    else contentHtml = raw;
    fileLabel = abs;
  }

  const staticResult = auditStatic({ html: contentHtml, css: contentCss, surface, external, fileLabel });
  let renderResult = null;
  if (render && target) {
    renderResult = await auditRender({ target, surface, external, shotDir });
  }

  // Deduplicate identical rule+message between static HTML and hydrated DOM pass
  const seen = new Set();
  const allFindings = [];
  for (const f of [...staticResult.findings, ...(renderResult?.findings || [])]) {
    const key = `${f.severity}|${f.rule}|${f.message}`;
    if (!seen.has(key)) {
      seen.add(key);
      allFindings.push(f);
    }
  }
  const failCount = allFindings.filter((f) => f.severity === "FAIL").length;
  const warnCount = allFindings.filter((f) => f.severity === "WARN").length;
  return {
    ok: failCount === 0,
    verdict: failCount === 0 ? (warnCount === 0 ? "pass" : "pass_with_warnings") : "fail",
    surface,
    counts: { fail: failCount, warn: warnCount },
    findings: allFindings,
    screenshots: renderResult?.screenshots || [],
    render_metrics: renderResult?.metrics || null,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const args = process.argv.slice(2);
  let target = null;
  let surface = "website";
  let external = true;
  let render = false;
  let shotDir = null;
  let jsonOut = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--surface") surface = args[++i];
    else if (a === "--internal") external = false;
    else if (a === "--render") render = true;
    else if (a === "--shots") shotDir = args[++i];
    else if (a === "--json") jsonOut = true;
    else if (!a.startsWith("--")) target = a;
  }

  if (!target) {
    console.error("Usage: caelus-brand-audit <file-or-url> [--surface website|product_ui|app_mobile|app_desktop|brief_report|keynote|collateral_print|collateral_a4|collateral_pocket|packaging|lamp_maker|auto] [--internal] [--render] [--shots dir] [--json]");
    process.exit(2);
  }

  runAudit({ target, surface, external, render, shotDir })
    .then((res) => {
      if (jsonOut) {
        console.log(JSON.stringify(res, null, 2));
      } else {
        console.log(`[caelus-brand-audit] ${res.verdict.toUpperCase()} (surface=${res.surface}, fail=${res.counts.fail}, warn=${res.counts.warn})`);
        for (const f of res.findings) {
          console.log(`  ${f.severity} [${f.rule}] ${f.message}${f.detail ? ` (${f.detail})` : ""}`);
        }
        if (res.screenshots.length) {
          console.log("  Screenshots:");
          for (const s of res.screenshots) console.log(`    ${s.viewport}: ${s.path}`);
        }
      }
      process.exit(res.ok ? 0 : 1);
    })
    .catch((err) => {
      console.error(`[caelus-brand-audit] ERROR: ${err.message}`);
      process.exit(2);
    });
}
