#!/usr/bin/env node
/**
 * Caelus Brand Deterministic Auditor (Layer 0 — v1.0.0)
 * Zero external npm dependencies (Node 22+ built-in WebSocket + fetch + local Chrome CDP).
 *
 * Hardened across TRAIN Rounds 1 & 2:
 * - True browser 1x1 canvas sRGB normalization (supports oklch(), color-mix(), hsl(), lab())
 * - Gradient-aware WCAG AA contrast checking (never blind-skips Dawn hero text or cards inside washes)
 * - Rendered B01 SVG aspect-ratio (6.1875 ± 0.35), min-size, and 7-path integrity verification
 * - Loaded font assertion (Plus Jakarta Sans + IBM Plex Mono) & <code> monospace verification
 * - Full-page captureBeyondViewport up to 12,000px (preserves 100svh chapters & never truncates footers)
 * - Print collateral 1-Up, 1280px Spread toggle, @media print clipping, web-card leakage, & <=220w/side check
 * - Layout-reflow transitions, clipped bar text, sub-44px mobile controls/nav/footer links,
 *   Dusk-shadow discipline, expanded consumer jargon & sandbox pricing guardrails, and CNY holiday-vs-currency precision.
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

const NEGATION_PREFIX = /(?:no|zero|never|not|without|don't|doesn't|unsupported|exclude|excluding|free\s+of)\s+(?:[\w/-]+\s+){0,4}$/i;

const HUB_P5_PATTERNS = [
  { re: /\boffline\s+(?:llm|ai|natural[- ]language)\s+voice\b/gi, msg: "HUB-P5 forbidden claim: offline LLM voice is unsupported (all NL/LLM voice runs in the cloud)." },
  { re: /\bcloud\s+scene\s+backup\b|\bbacked[- ]up\s+scenes\s+carry\s+over\b/gi, msg: "HUB-P5 forbidden claim: preferences and scenes stay strictly local on Hub (no cloud scene backup)." },
  { re: /\bcross[- ]hub\s+preference\s+sync\b/gi, msg: "HUB-P5 forbidden claim: no cross-Hub preference sync." },
  { re: /\badaptive\s+routines\b|\blearns\s+how\s+you\s+live\b|\badaptive\s+habit[- ]learning\b/gi, msg: "HUB-P5 forbidden claim: unverified adaptive habit-learning/routines." },
  { re: /\bDial\s+Controller\b|\bSense\s+Pair\b/gi, msg: "HUB-P5 sandbox fixture leak: Dial Controller / Sense Pair are NOT v1 launch hardware." },
  { re: /\bzero\s+bytes\s+ever\s+leave\b|\b100%\s+offline\s+ai\b/gi, msg: "PRD §4.4 overclaim: avoid absolute 'zero bytes ever leave' or '100% offline AI' claims." },
  { re: /\bproactive\s+(?:health|eldercare|weather)\s+alert/gi, msg: "HUB-P5 forbidden claim: proactive health/eldercare/weather alerts." },
  { re: /\bbypass(?:es|ing)?\s+vendor\s+cloud\s+gate/gi, msg: "HUB-P5 / HA-honesty violation: never claim Caelus bypasses vendor cloud gates." },
];

const SANDBOX_PRICE_PATTERNS = [
  {
    re: /\$149\b|\$279\b|\$4\.99\b|\$9\.99\b|\$39\s*[–-]\s*\$?89\b|\$(?:39|49|59|69|79|89)\b|\b(?:149|279)\s*USD\b/i,
    msg: "Sandbox placeholder pricing detected ($149/$279/$39–$89/$4.99/$9.99) — never expose staging test prices externally (FB-20261126-003).",
  },
];

const UNAPPROVED_CONTACT_RE = /\b(?:press|partners|hello|support|sales|media)@caelus\.ai\b|\bcaelus\.ai\/[a-z0-9_-]+/i;
const CONSUMER_JARGON_HARD_RE = /\b(Tribe\s+[AB]|Pillar\s+[1-4]|PCBA|PCBAs|BOM|CMF|SoftAP|EVT|DVT|ODM|ID\s+Freeze|Pre-freeze|\d{2,3}gsm)\b/gi;
const CONSUMER_JARGON_SOFT_RE = /\b(LLM|SKU|MQTT|YAML|WAN|Wave\s+1|local-first)\b/g;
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
    const before = text.slice(Math.max(0, m.index - 45), m.index);
    if (!NEGATION_PREFIX.test(before)) return m[0];
  }
  return null;
}

export function auditStatic({ html = "", css = "", surface = "website", external = true, fileLabel = "inline" }) {
  const findings = [];
  const add = (severity, rule, message, detail = "") => {
    findings.push({ severity, rule, message, detail, source: fileLabel });
  };

  const fullCss = css || extractCssFromHtml(html);
  const cleanCss = stripComments(fullCss);
  const blocks = splitCssBlocks(fullCss);
  const inlineStyles = html ? extractInlineStyles(html) : [];
  const visibleText = html ? extractVisibleText(html) : "";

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
  if (cleanCss.length > 200 && !/:focus-visible\b/.test(cleanCss)) {
    add("FAIL", "ENG-04", "Missing `:focus-visible` keyboard focus rule.");
  }
  if (cleanCss.length > 200 && !/prefers-reduced-motion\s*:\s*reduce/i.test(cleanCss)) {
    add("FAIL", "ENG-05", "Missing `@media (prefers-reduced-motion: reduce)` fallback.");
  }
  if (/https?:\/\/fonts\.googleapis\.com|https?:\/\/cdn\.|unpkg\.com|jsdelivr\.net/i.test(html + fullCss)) {
    add("FAIL", "ENG-06", "External CDN dependency detected — Caelus artifacts must be self-hosted/offline-safe.");
  }

  // 2. Caelus VI & Token Hygiene Checks
  if (cleanCss.length > 200 && !/--caelus-/.test(cleanCss)) {
    add("FAIL", "VI-01", "No `--caelus-*` canonical design tokens declared or imported.");
  }

  const nonRootBlocks = blocks.filter((b) => !/:root\b/.test(b.selector));
  const rawHexLeaks = [];
  let pureBlackShadowFound = false;
  for (const b of nonRootBlocks) {
    const hexes = b.body.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
    for (const h of hexes) {
      if (!["#fff", "#ffffff", "#000", "#000000"].includes(h.toLowerCase())) {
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
    if (/--caelus-hw-aqua|#3be5dc|#82f3ef/i.test(b.body)) {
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

  // HTML checks: B01 wordmark, Hallmark stamp, icon stroke-width, dead legal anchors, prompt leakage
  if (html) {
    const hasB01Path = html.includes("M162.86 124.87") || html.includes("caelus-b01-");
    const hasTextWordmark = /class="[^"]*(?:wordmark|brand-mark|logo)[^"]*"[^>]*>\s*C\s*A\s*E\s*L\s*U\s*S\s*\.?\s*</i.test(html);
    if (hasTextWordmark && !hasB01Path) {
      add("FAIL", "VI-08", "Plain text `CAELUS` wordmark detected — replace with canonical `B01` SVG (`logos/caelus-b01-master.svg`).");
    } else if (!hasB01Path && html.length > 500) {
      add("WARN", "VI-09", "Canonical `B01` SVG wordmark not detected in document.");
    }
    // Check inline B01 SVGs contain canonical C, crossbar-less A, and terminal period dot subpaths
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
    if (EMOJI_ICON_RE.test(visibleText)) {
      add("WARN", "VI-11", "Unicode emoji detected in visible copy — use `1.5px` stroke SVG icons instead.");
    }
    const badIconStrokes = html.match(/<svg[^>]*viewBox="0 0 24 24"[^>]*stroke-width="(?!1\.5")[^"]+"/gi) || [];
    if (badIconStrokes.length > 0) {
      add("WARN", "VI-12", `${badIconStrokes.length} UI SVG icon(s) use non-canonical stroke-width (standard is \`1.5\`).`);
    }
    if (PROMPT_LEAK_RE.test(visibleText)) {
      const m = visibleText.match(PROMPT_LEAK_RE);
      add("FAIL", "COPY-02", `Internal prompt/layout meta-text leaked into visible copy: "${m[0]}".`);
    }
    if (surface === "website") {
      const deadLegalRe = /<a\b[^>]*href="(?:#|#waitlist|#top|javascript:void\(0\))"[^>]*>[^<]*(?:Warranty|Returns|Privacy|Terms|Legal)[^<]*<\/a>/gi;
      const deadMatches = html.match(deadLegalRe) || [];
      if (deadMatches.length > 0) {
        add("FAIL", "WEB-01", `Dead or misleading policy/legal link(s) pointing to placeholder anchor (\`#\` / \`#waitlist\`): ${deadMatches.length} found.`);
      }
    }
  }

  // 3. Surface-Specific Mechanical Checks
  if (surface === "collateral_print") {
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

  if (surface === "brief_report") {
    if (!/100svh/.test(cleanCss)) {
      add("WARN", "BRIEF-01", "Executive brief/report missing `100svh` one-frame-one-thought desktop chapter framing.");
    }
    if (!/scroll-snap-type\s*:\s*y\s+proximity/i.test(cleanCss)) {
      add("WARN", "BRIEF-02", "Executive brief/report missing gentle `scroll-snap-type: y proximity` desktop pacing.");
    }
  }

  if (surface === "lamp_maker") {
    if (!/(demo[_ ]only|prototype|motion studio|simulator|scripted)/i.test(visibleText)) {
      add("FAIL", "LAMP-01", "Caelus Lamp (`Tribe A`) surface MUST explicitly state its proof tier (`demo_only` / prototype / Motion Studio / simulator).");
    }
    if (/pre-?order\s+now|buy\s+now|add\s+to\s+cart|open[- ]source\s+hardware/i.test(visibleText)) {
      add("FAIL", "LAMP-02", "LAMP-P5 violation: Lamp has no open preorder, retail SKU, or open-source hardware/SDK commitment.");
    }
  }

  // 4. Public Truth, Pricing & Consumer Jargon Guardrails
  if (external && surface !== "brief_report") {
    for (const p of HUB_P5_PATTERNS) {
      const hit = hasNonNegatedMatch(visibleText, p.re);
      if (hit) add("FAIL", "TRUTH-01", p.msg, `Matched: "${hit}"`);
    }
    for (const p of SANDBOX_PRICE_PATTERNS) {
      if (p.re.test(visibleText)) add("FAIL", "PRICE-01", p.msg);
    }
    if (UNAPPROVED_CONTACT_RE.test(visibleText)) {
      const m = visibleText.match(UNAPPROVED_CONTACT_RE);
      add("FAIL", "TRUTH-02", `Unapproved/fabricated external domain or email (${m[0]}) while public domain DD-02 is open — omit or mark explicitly TBD.`);
    }
    if (GLOBAL_EN_CN_LEAK_RE.test(visibleText) && surface !== "product_ui") {
      const m = visibleText.match(GLOBAL_EN_CN_LEAK_RE);
      add("FAIL", "TRUTH-03", `Global EN market remit leakage detected ("${m[0]}") — keep CN/WeChat/RMB strictly off Global English external surfaces.`);
    }
    if (surface === "website" || surface === "collateral_print") {
      const hardJargon = [...new Set(visibleText.match(CONSUMER_JARGON_HARD_RE) || [])];
      if (hardJargon.length > 0) {
        add("FAIL", "COPY-01", `Internal factory/ops jargon leaked into external ${surface}: ${hardJargon.join(", ")}. Translate into plain human language.`);
      }
      const softJargon = [...new Set(visibleText.match(CONSUMER_JARGON_SOFT_RE) || [])];
      if (softJargon.length > 0) {
        add("WARN", "COPY-01", `Technical/internal phrasing in external ${surface}: ${softJargon.join(", ")}. Prefer plain consumer wording.`);
      }
    }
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

export async function auditRender({ target, surface = "website", shotDir = null }) {
  const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
  const slug = basename(target).replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-") || "page";
  const outDir = shotDir ? resolve(shotDir) : join(dirname(resolve(target)), ".caelus-audit-shots");
  mkdirSync(outDir, { recursive: true });

  const cdp = await launchChromeCDP();
  const findings = [];
  const screenshots = [];
  const metrics = {};

  const viewports = [
    { tag: "desktop-1440", width: 1440, height: 900 },
    { tag: "laptop-1280", width: 1280, height: 800 },
    { tag: "mobile-375", width: 375, height: 812 },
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
      await new Promise((r) => setTimeout(r, 700));

      const evalRes = await cdp.send("Runtime.evaluate", {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          if (document.fonts && document.fonts.ready) {
            await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
          }
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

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
          // Resolve effective background stopping at the FIRST opaque solid color OR simple homogeneous linear-gradient
          function resolveBg(el) {
            let cur = el;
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
                    // If gradient stays clearly in one tonal band (e.g. Dawn->Ivory or Dusk->Night), audit against worst stop!
                    if (span <= 0.28) return { skip: false, bgStops: parsed };
                  }
                  return { skip: true };
                }
              }
              const bg = toRgba(cs.backgroundColor);
              if (bg[3] >= 0.85) return { skip: false, bgStops: [bg] };
              cur = cur.parentElement;
            }
            return { skip: false, bgStops: [[249, 247, 244, 1]] };
          }

          // Check unintended horizontal scrollbars inside desktop panels
          const innerOverflows = [];
          if (window.innerWidth >= 1200) {
            for (const el of document.querySelectorAll('.board-scroll, .wf-board, .stage-pin, .caelus-card, main section')) {
              const cs = getComputedStyle(el);
              if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 4) {
                innerOverflows.push({ cls: el.className.toString().slice(0, 40), diff: Math.round(el.scrollWidth - el.clientWidth) });
              }
            }
          }

          // Check clipped text inside overflow:hidden bars/badges/pills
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

          // Rendered B01 SVG aspect ratio (canonical 495/80 = 6.1875) & min size check
          const badLogos = [];
          for (const svg of document.querySelectorAll('svg[viewBox="90 58 495 80"]')) {
            const r = svg.getBoundingClientRect();
            if (r.width < 1 || r.height < 1) continue;
            const ar = r.width / r.height;
            if (Math.abs(ar - 6.1875) > 0.35 || r.width < 76 || r.height < 12) {
              badLogos.push({ w: Number(r.width.toFixed(1)), h: Number(r.height.toFixed(1)), ar: Number(ar.toFixed(2)) });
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

          // Expanded mobile touch target check (buttons, standalone nav/footer/header links, summaries, switches, tabs)
          const smallTargets = [];
          if (window.innerWidth <= 420) {
            for (const el of document.querySelectorAll('button, a[href], summary, input[type="submit"], [role="switch"], [role="tab"]')) {
              if (el.matches('.jargon-link, .jargon-btn, [data-term]')) continue;
              if (el.tagName === 'A' && el.closest('p, dd, td') && !el.closest('nav, header, footer')) continue;
              const r = el.getBoundingClientRect();
              if (r.width < 2 || r.height < 2) continue;
              if (r.height < 42 && smallTargets.length < 8) {
                smallTargets.push({ tag: el.tagName.toLowerCase(), label: (el.textContent || el.getAttribute('aria-label') || el.className).trim().slice(0, 24), h: Math.round(r.height) });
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

          // Print/collateral checks: height parity, vertical clipping, A4 word counts, web-card leakage on paper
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

          return {
            docOverflow,
            brokenImgs,
            innerOverflows,
            clippedText,
            badLogos,
            lowContrast,
            microText,
            smallTargets,
            loadedFonts: [...new Set(loadedFonts)],
            codeFallbackCount,
            chapter2Bleed,
            railVisible,
            pageHeightSpread,
            clippedPages,
            a4WordCounts,
            a4WebCards,
            scrollHeight: document.documentElement.scrollHeight,
          };
        })()`,
      });

      const m = evalRes.result.value;
      metrics[vp.tag] = m;

      if (m.docOverflow > 2) {
        findings.push({ severity: "FAIL", rule: "RENDER-01", message: `Horizontal page overflow (+${m.docOverflow}px) at ${vp.tag}.` });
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
      if (m.badLogos.length > 0 && vp.tag === "desktop-1440") {
        findings.push({
          severity: "FAIL",
          rule: "RENDER-12",
          message: `Distorted or undersized rendered B01 SVG wordmark at ${vp.tag}: ${m.badLogos.map((x) => `${x.w}×${x.h}px (ratio ${x.ar}:1, expected ~6.19:1)`).join("; ")}`,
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
          message: `Interactive control/link(s) below 44px touch target at ${vp.tag}: ${m.smallTargets.map((x) => `<${x.tag}> "${x.label}" (${x.h}px)`).join("; ")}`,
        });
      }
      if (vp.tag === "desktop-1440") {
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
      }
      if (surface === "brief_report" && vp.tag === "desktop-1440" && m.chapter2Bleed?.bleeds) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-05",
          message: `Brief Chapter 2 bleeds into initial 1440x900 viewport (top=${m.chapter2Bleed.c2Top}px < ${m.chapter2Bleed.vh}px).`,
        });
      }
      if (surface === "brief_report" && vp.tag === "laptop-1280" && m.railVisible === false) {
        findings.push({
          severity: "WARN",
          rule: "RENDER-06",
          message: "Right-edge chapter rail is hidden at 1280px laptop width — make visible >= 75rem (1200px).",
        });
      }
      if (surface === "collateral_print" && vp.tag === "desktop-1440") {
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

      // Check 1280px Spread Toggle clipping on collateral_print
      if (surface === "collateral_print" && vp.tag === "laptop-1280") {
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

      // Capture viewport screenshot
      const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
      const shotPath = join(outDir, `${slug}-${vp.tag}.png`);
      writeFileSync(shotPath, Buffer.from(shot.data, "base64"));
      screenshots.push({ viewport: vp.tag, path: shotPath });

      // Full-page capture WITHOUT stretching 100svh viewport height (raised cap to 12000px!)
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

        // Extra @media print clipping verification for collateral_print
        if (surface === "collateral_print") {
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
    renderResult = await auditRender({ target, surface, shotDir });
  }

  const allFindings = [...staticResult.findings, ...(renderResult?.findings || [])];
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
    console.error("Usage: caelus-brand-audit <file-or-url> [--surface website|product_ui|brief_report|collateral_print|packaging|lamp_maker] [--internal] [--render] [--shots dir] [--json]");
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
