import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { handleRpc } from "./server.mjs";
import { auditRender, auditStatic, auditVisibleCopy, normalizeSurface, resolveAuditTargetPaths } from "./audit.mjs";

const CANONICAL_B01_7 = `<svg viewBox="90 58 495 80"><path fill="currentColor" d="M162.86 124.87 M202.95 62 M568.12 127.87"/></svg>`;

test("MCP initialize + tools/list exposes all 8 deterministic brand tools at v1.5.0", async () => {
  const init = await handleRpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } });
  assert.equal(init.result.serverInfo.name, "caelus-brand");
  assert.equal(init.result.serverInfo.version, "1.5.0");

  const list = await handleRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  const names = list.result.tools.map((t) => t.name);
  for (const req of [
    "brand_status",
    "brand_get_tokens",
    "brand_get_spec",
    "brand_get_logo",
    "brand_get_guidelines",
    "brand_get_pattern",
    "brand_get_asset_spec",
    "brand_audit",
  ]) {
    assert.ok(names.includes(req), `Missing MCP tool ${req}`);
  }
  const patTool = list.result.tools.find((t) => t.name === "brand_get_pattern");
  assert.ok(patTool.description.includes("keynote-deck"), "brand_get_pattern should list keynote-deck");
  assert.ok(patTool.description.includes("react-hub-console"), "brand_get_pattern should list react-hub-console");
  assert.ok(patTool.description.includes("react-mobile-companion"), "brand_get_pattern should list react-mobile-companion");
});

test("MCP brand_get_spec returns formal foundations, universal motion_laws & per-surface numeric anatomy + aesthetic levers", async () => {
  const foundRes = await handleRpc({
    jsonrpc: "2.0",
    id: 21,
    method: "tools/call",
    params: { name: "brand_get_spec", arguments: { target: "foundations" } },
  });
  const found = JSON.parse(foundRes.result.content[0].text).spec;
  assert.equal(found.version, "1.5.0");
  assert.equal(found.glass_and_elevation_tiers.tiers.length, 6);
  assert.ok(found.production_model.formula.includes("Design System Spec"));
  assert.equal(found.motion_laws.press_in_ms, 85);
  assert.equal(found.motion_laws.reduced_motion_fade_ms, 140);
  assert.equal(found.motion_laws.spring_programmatic.damping_ratio, 1.0);
  assert.equal(found.motion_laws.spring_momentum.damping_ratio, 0.82);

  const knRes = await handleRpc({
    jsonrpc: "2.0",
    id: 23,
    method: "tools/call",
    params: { name: "brand_get_spec", arguments: { target: "keynote" } },
  });
  const kn = JSON.parse(knRes.result.content[0].text).spec;
  assert.equal(kn.layout.aspect_ratio, "16/9");

  const mobRes = await handleRpc({
    jsonrpc: "2.0",
    id: 22,
    method: "tools/call",
    params: { name: "brand_get_spec", arguments: { target: "app_mobile" } },
  });
  const mobPayload = JSON.parse(mobRes.result.content[0].text);
  const mob = mobPayload.spec;
  assert.equal(mob.components.device_tile.radius_px, 22);
  assert.ok(Array.isArray(mob.invariants) && mob.invariants.length >= 6);
  assert.ok(Array.isArray(mob.aesthetic_levers) && mob.aesthetic_levers.length >= 2);
  assert.equal(mobPayload.foundations_summary.motion_laws.press_in_ms, 85);
});

test("MCP brand_get_logo returns canonical B01 SVG with exact path", async () => {
  const res = await handleRpc({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "brand_get_logo", arguments: { variant: "master", include_usage: true } },
  });
  const payload = JSON.parse(res.result.content[0].text);
  assert.ok(payload.svg.includes("M162.86 124.87"));
  assert.ok(payload.svg.includes('fill="currentColor"'));
  assert.ok(payload.usage.includes("B01"));
});

test("MCP brand_get_tokens returns unified v1.5.0 Light/Dark CSS, components CSS, Tailwind preset, JSON, CMYK, and offline fonts", async () => {
  const payloads = {};
  for (const format of ["css", "components_css", "tailwind", "json", "print_cmyk", "fonts_embedded_css"]) {
    const res = await handleRpc({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "brand_get_tokens", arguments: { format } },
    });
    payloads[format] = JSON.parse(res.result.content[0].text).content;
    assert.ok(payloads[format].length > 100, `Empty token payload for ${format}`);
  }
  const tokens = JSON.parse(payloads.json);
  const cmyk = JSON.parse(payloads.print_cmyk);
  assert.equal(tokens.version, "1.5.0");
  assert.equal(cmyk.version, "1.5.0");
  assert.equal(tokens.color.accent.slate.$value, "#315288");
  assert.ok(payloads.css.includes("--caelus-dur-press: 85ms"), "tokens.css should expose --caelus-dur-press");
  assert.ok(payloads.css.includes("--caelus-dur-slow: 180ms"), "tokens.css reduced-motion should clamp --caelus-dur-slow");
  assert.ok(!payloads.css.includes("--caelus-dur-long"), "tokens.css should not contain typo --caelus-dur-long");
  assert.ok(payloads.components_css.includes(".caelus-floating-nav"), "components.css should ship canonical floating capsule nav");
  assert.ok(payloads.components_css.includes(".caelus-tile"), "components.css should ship canonical glass tile");
  assert.equal(tokens.color.circadian.dawn.cmyk, cmyk.swatches.dawn_tint.cmyk);
  assert.equal(tokens.color.circadian.stone.cmyk, cmyk.swatches.warm_stone.cmyk);
  assert.equal(tokens.color.circadian.oled.$value, "#101824");
  assert.ok(tokens.color.themes.dark.canvas === "#101824", "tokens.json should declare Nocturnal Velvet dark theme");
  assert.ok(payloads.css.includes('[data-caelus-theme="dark"]'), "tokens.css should expose one-button dark theme block");
  assert.ok(payloads.css.includes("--caelus-input-border"), "tokens.css should declare WCAG 3:1 input border token");
  assert.ok(payloads.css.includes("prefers-reduced-transparency: reduce"), "tokens.css should include matte porcelain fallback");
  assert.ok(payloads.css.includes(".caelus-scrubber-wrap"), "tokens.css should include volumetric tactile scrubber");
  assert.ok(payloads.css.includes("code, pre, kbd, samp"), "tokens.css should apply mono font to code/pre");
  assert.ok(payloads.tailwind.includes("borderColor"), "tailwind preset should override default borderColor");
  assert.ok(payloads.tailwind.includes("ink-muted"), "tailwind preset should expose ink hierarchy");
});

test("Zero-build React primitives ship standard ESM .js + .d.ts declarations with 'use client'", () => {
  assert.ok(existsSync(new URL("../react/index.js", import.meta.url)));
  assert.ok(existsSync(new URL("../react/index.d.ts", import.meta.url)));
  for (const name of [
    "CaelusWordmark",
    "CaelusSwitch",
    "CaelusSlider",
    "CaelusRotaryDial",
    "CaelusStatusPill",
    "CaelusDrawer",
    "CaelusModal",
    "CaelusToast",
    "CaelusThemeToggle",
  ]) {
    const src = readFileSync(new URL(`../react/${name}.js`, import.meta.url), "utf8");
    assert.ok(src.startsWith('"use client";'), `${name}.js should start with "use client"`);
    assert.ok(!src.includes("<svg") && !src.includes("<div"), `${name}.js must ship standard ESM JS (no raw JSX syntax)`);
  }
});

test("Layer-0 brand_audit catches corner-horn, transition:all, vignette mask, sandbox prices, and HUB-P5 leaks", () => {
  const badHtml = `
    <!doctype html><html><head><style>
      /* Hallmark · theme: random */
      :root { --caelus-ivory: #F9F7F4; }
      body { font-weight: 300; overflow-x: hidden; font-family: Inter, sans-serif; }
      .card { border-radius: 16px; border-top: 3px solid #1F3056; transition: all 0.2s; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); }
      .art img { mask-image: radial-gradient(ellipse, #000 70%, transparent 100%); }
      .btn { background: var(--caelus-hw-aqua); }
    </style></head><body>
      <span class="wordmark">CAELUS</span>
      <p>Buy now for $149 with cloud scene backup, Glow Light Kit, and Local Web UI!</p>
    </body></html>
  `;
  const res = auditStatic({ html: badHtml, surface: "collateral_print", external: true });
  assert.equal(res.ok, false);
  const rules = new Set(res.findings.map((f) => f.rule));
  assert.ok(rules.has("ENG-01"), "should catch transition:all");
  assert.ok(rules.has("ENG-02"), "should catch overflow-x:hidden");
  assert.ok(rules.has("VI-02"), "should catch border-top corner horn");
  assert.ok(rules.has("VI-03"), "should catch Inter font");
  assert.ok(rules.has("VI-04"), "should catch 300 body weight");
  assert.ok(rules.has("VI-06"), "should catch hardware aqua on .btn");
  assert.ok(rules.has("VI-08"), "should catch plain text wordmark");
  assert.ok(rules.has("VI-10"), "should catch Hallmark stamp");
  assert.ok(rules.has("VI-13"), "should warn on pure-black rgba(0,0,0) shadow");
  assert.ok(rules.has("PRINT-02"), "should catch radial vignette mask");
  assert.ok(rules.has("TRUTH-01"), "should catch HUB-P5 claims");
  assert.ok(rules.has("PRICE-01"), "should catch sandbox $149 price");
});

test("Layer-0 brand_audit v1.1 catches R2/R3 blind spots: SPA copy checks, product_ui demo leaks & jargon, WeChat on product_ui, and CNY holiday vs currency", () => {
  const mixed = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
      html, body { overflow-x: clip; }
      body { font-family: var(--caelus-font-sans); font-weight: 400; }
      .bar { transition: left 200ms ease, width 200ms ease; }
      :focus-visible { outline: 2px solid var(--caelus-focus); }
      @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
    </style></head><body>
      <svg viewBox="90 58 495 80"><path fill="currentColor" d="M162.86 124.87"/></svg>
      <p>Interactive Sandbox · Fits Single Screen. Zero cloud scene backup. Contact press@caelus.ai. Pre-freeze ID Freeze 170gsm for $59. Ships after Feb 6 CNY.</p>
      <a href="#waitlist">Warranty &amp; Returns Policy</a>
    </body></html>
  `;
  const res = auditStatic({ html: mixed, surface: "website", external: true });
  const rules = new Set(res.findings.map((f) => f.rule));
  assert.ok(rules.has("ENG-07"));
  assert.ok(rules.has("COPY-02"));
  assert.ok(rules.has("TRUTH-02"));
  assert.ok(rules.has("WEB-01"));
  assert.ok(rules.has("COPY-01"));
  assert.ok(rules.has("PRICE-01"));
  assert.ok(rules.has("VI-08"));
  assert.ok(!rules.has("TRUTH-01"));
  assert.ok(!rules.has("TRUTH-03"));

  // Hydrated product_ui checks catch demo leaks, EE jargon, invented wake phrase, and WeChat
  const uiFindings = [];
  auditVisibleCopy({
    visibleText: "Simulate Mic Mute. Relay state: Open. Hey Caelus. Connect WeChat.",
    surface: "product_ui",
    external: true,
    add: (severity, rule, message) => uiFindings.push({ severity, rule, message }),
  });
  const uiRules = new Set(uiFindings.map((f) => f.rule));
  assert.ok(uiRules.has("UX-01"), "should catch Simulate Mic Mute inside product UI");
  assert.ok(uiRules.has("UX-02"), "should catch Relay state / Hey Caelus inside product UI");
  assert.ok(uiRules.has("TRUTH-03"), "should catch WeChat leak on external Global EN product_ui");
});

test("Layer-0 brand_audit catches CNY currency leak while passing clean Caelus HTML", () => {
  const cnyLeak = `<!doctype html><html><head><style>:root{--caelus-ivory:#F9F7F4;} html,body{overflow-x:clip;} :focus-visible{outline:2px solid var(--caelus-ivory);} @media (prefers-reduced-motion:reduce){*{transition:none;}}</style></head><body>${CANONICAL_B01_7}<p>Retail price CNY 999.</p></body></html>`;
  const badRes = auditStatic({ html: cnyLeak, surface: "website", external: true });
  assert.ok(badRes.findings.some((f) => f.rule === "TRUTH-03"), "should catch CNY 999 currency leak");

  const goodHtml = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
      html, body { overflow-x: clip; }
      body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
      :focus-visible { outline: 2px solid var(--caelus-focus); }
      @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
    </style></head><body>
      ${CANONICAL_B01_7}
      <h1>Three focused pieces for a quiet home.</h1>
      <p>Caelus App, the 3-tier Agent Hub with optional Offline Edition edge model, and the portable dockless Fingerprint PTT Badge with personal preference learning.</p>
    </body></html>
  `;
  const res = auditStatic({ html: goodHtml, surface: "website", external: true });
  assert.equal(res.ok, true, JSON.stringify(res.findings));
  assert.equal(res.counts.warn, 0, JSON.stringify(res.findings));

  // Deprecated Local Web UI / $0/mo browser UI claims are rejected on external surfaces under SOT v1.0
  const deprecatedWebUiHtml = goodHtml.replace(
    "Caelus App, the 3-tier Agent Hub with optional Offline Edition edge model, and the portable dockless Fingerprint PTT Badge with personal preference learning.",
    "Browser dashboard stays $0/mo forever."
  );
  const depRes = auditStatic({ html: deprecatedWebUiHtml, surface: "website", external: true });
  assert.equal(depRes.ok, false);
  assert.ok(depRes.findings.some((f) => f.rule === "TRUTH-01"), "should flag retired $0/mo browser dashboard claim");

  // Theme blocks ([data-caelus-theme="dark"]) produce 0 VI-07 false positives, and product_ui checks :active (VI-14)
  const themedUi = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
      [data-caelus-theme="dark"] { --caelus-ivory: #101824; --caelus-ink: #F4F1EC; }
      html, body { overflow-x: clip; }
      body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
      .caelus-press:active { transform: scale(0.975); }
      :focus-visible { outline: 2px solid var(--caelus-focus); }
      @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
    </style></head><body>${CANONICAL_B01_7}<h1>Your Home</h1></body></html>
  `;
  const themedRes = auditStatic({ html: themedUi, surface: "product_ui", external: true });
  assert.equal(themedRes.ok, true, JSON.stringify(themedRes.findings));
  assert.equal(themedRes.counts.warn, 0, JSON.stringify(themedRes.findings));

  const missingActiveUi = themedUi.replace(".caelus-press:active { transform: scale(0.975); }", "");
  const missingActiveRes = auditStatic({ html: missingActiveUi, surface: "product_ui", external: true });
  assert.ok(missingActiveRes.findings.some((f) => f.rule === "VI-14"), "should warn on missing :active on product_ui");
});

test("RSI R4 subtraction: non-scrollytelling brief_report memos pass without fake 100svh/scroll-snap rules", () => {
  const memoHtml = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
      html, body { overflow-x: clip; }
      body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
      :focus-visible { outline: 2px solid var(--caelus-focus); }
      @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
    </style></head><body>${CANONICAL_B01_7}<h1>1-Page Decision Memo</h1><p>Caelus App is the sole software surface across the 3-tier Agent Hub lineup.</p></body></html>
  `;
  const res = auditStatic({ html: memoHtml, surface: "brief_report", external: false });
  assert.equal(res.ok, true);
  assert.equal(res.counts.warn, 0, JSON.stringify(res.findings));
});

test("RSI-M1 surface alias normalization, keynote COPY-01, and MCP brand_audit enum sync", async () => {
  assert.equal(normalizeSurface("app_mobile"), "product_ui");
  assert.equal(normalizeSurface("app_desktop"), "product_ui");
  assert.equal(normalizeSurface("collateral_a4"), "collateral_print");
  assert.equal(normalizeSurface("collateral_pocket"), "collateral_print");
  assert.equal(normalizeSurface("auto"), "website");
  assert.equal(normalizeSurface("keynote"), "keynote");

  const baseCss = `:root{--caelus-ivory:#F9F7F4;--caelus-ink:#1F3056;--caelus-focus:#315288;--caelus-font-sans:"Plus Jakarta Sans",sans-serif;} html,body{overflow-x:clip;} body{font-family:var(--caelus-font-sans);font-weight:400;} :focus-visible{outline:2px solid var(--caelus-focus);} @media (prefers-reduced-motion:reduce){*{transition:none;}}`;

  // app_mobile routes to product_ui checks (VI-14 + UX-01) while preserving original label
  const mobHtml = `<!doctype html><html><head><style>${baseCss}</style></head><body>${CANONICAL_B01_7}<h1>Home</h1><button>Simulate Mic Mute</button></body></html>`;
  const mobRes = auditStatic({ html: mobHtml, surface: "app_mobile", external: true });
  assert.equal(mobRes.surface, "app_mobile");
  assert.ok(mobRes.findings.some((f) => f.rule === "VI-14"), "app_mobile should trigger product_ui VI-14");
  assert.ok(mobRes.findings.some((f) => f.rule === "UX-01"), "app_mobile should trigger product_ui UX-01");

  // collateral_a4 routes to collateral_print checks (PRINT-01 + COPY-01) while preserving original label
  const a4Html = `<!doctype html><html><head><style>${baseCss}</style></head><body>${CANONICAL_B01_7}<p>PCBA BOM ready.</p></body></html>`;
  const a4Res = auditStatic({ html: a4Html, surface: "collateral_a4", external: true });
  assert.equal(a4Res.surface, "collateral_a4");
  assert.ok(a4Res.findings.some((f) => f.rule === "PRINT-01"), "collateral_a4 should trigger collateral_print PRINT-01");
  assert.ok(a4Res.findings.some((f) => f.rule === "COPY-01"), "collateral_a4 should trigger external COPY-01");

  // keynote includes external COPY-01 jargon enforcement
  const knHtml = `<!doctype html><html><head><style>${baseCss}</style></head><body>${CANONICAL_B01_7}<h1>Launch Keynote</h1><p>Shrunk PCBA and BOM for Tribe B.</p></body></html>`;
  const knRes = auditStatic({ html: knHtml, surface: "keynote", external: true });
  assert.equal(knRes.surface, "keynote");
  assert.ok(knRes.findings.some((f) => f.rule === "COPY-01" && f.severity === "FAIL"), "keynote should fail COPY-01 on internal jargon");

  // MCP tools/list brand_audit surface enum exposes all canonical + surfaces.json aliases
  const list = await handleRpc({ jsonrpc: "2.0", id: 99, method: "tools/list" });
  const auditTool = list.result.tools.find((t) => t.name === "brand_audit");
  const surfEnum = auditTool.inputSchema.properties.surface.enum;
  for (const s of [
    "app_mobile",
    "app_desktop",
    "collateral_a4",
    "collateral_pocket",
    "keynote",
    "brief_report",
    "website",
    "lamp_maker",
    "product_ui",
    "collateral_print",
    "auto",
  ]) {
    assert.ok(surfEnum.includes(s), `brand_audit surface enum missing ${s}`);
  }
});

test("RSI-M2 WCAG 2.1 SC 1.4.3: disabled .caelus-deck-btn does not false-fail RENDER-04 contrast", async () => {
  const dir = mkdtempSync(join(tmpdir(), "caelus-audit-m2-"));
  try {
    const fonts = readFileSync(new URL("../fonts/fonts-embedded.css", import.meta.url), "utf8");
    const tokens = readFileSync(new URL("../tokens/tokens.css", import.meta.url), "utf8");
    const components = readFileSync(new URL("../tokens/components.css", import.meta.url), "utf8");
    const b01 = readFileSync(new URL("../logos/caelus-b01-master.svg", import.meta.url), "utf8");
    const file = join(dir, "deck.html");
    writeFileSync(
      file,
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${fonts}\n${tokens}\n${components}</style></head><body>
        <main class="caelus-deck-stage">
          <section class="caelus-slide is-active tone-night">
            <div class="caelus-slide-head"><span class="caelus-wordmark" style="height:22px;">${b01}</span></div>
            <div class="caelus-slide-body"><h1>Caelus Hub Keynote</h1></div>
            <div class="caelus-slide-foot"><span>Global English</span><span>01 / 04</span></div>
          </section>
          <div class="caelus-deck-bar">
            <span>01 / 04</span>
            <div class="caelus-deck-actions">
              <button type="button" class="caelus-deck-btn" disabled>Previous</button>
              <button type="button" class="caelus-deck-btn is-primary">Next</button>
            </div>
          </div>
        </main>
      </body></html>`,
      "utf8"
    );
    const res = await auditRender({ target: file, surface: "keynote", external: true, shotDir: join(dir, "shots") });
    const render04 = res.findings.filter((f) => f.rule === "RENDER-04");
    assert.equal(render04.length, 0, `Disabled .caelus-deck-btn triggered RENDER-04: ${JSON.stringify(render04)}`);
    assert.equal(res.metrics["desktop-1440"].clsScore, 0, "Clean keynote deck must report CLS = 0");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("Kowalski E1/E4: auditStatic catches ENG-08 ungated :hover, ENG-09 bare 100vh, ENG-10 0.01ms reduced-motion nuke — and passes fixed Caelus tokens", () => {
  const badCss = `
    :root { --caelus-ink: #1F3056; }
    .shell { min-height: 100vh; }
    .btn:hover { opacity: 0.8; }
    :focus-visible { outline: 2px solid var(--caelus-ink); }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
  `;
  const badRes = auditStatic({ css: badCss, surface: "product_ui" });
  const badRules = new Set(badRes.findings.map((f) => f.rule));
  assert.ok(badRules.has("ENG-08"), "Expected ENG-08 ungated :hover");
  assert.ok(badRules.has("ENG-09"), "Expected ENG-09 bare 100vh");
  assert.ok(badRules.has("ENG-10"), "Expected ENG-10 0.01ms reduced-motion wipe");

  const tokensCss = readFileSync(new URL("../tokens/tokens.css", import.meta.url), "utf8");
  const componentsCss = readFileSync(new URL("../tokens/components.css", import.meta.url), "utf8");
  const cleanRes = auditStatic({ css: `${tokensCss}\n${componentsCss}`, surface: "product_ui" });
  const kowFindings = cleanRes.findings.filter((f) => /^ENG-0[89]|^ENG-10/.test(f.rule));
  assert.equal(kowFindings.length, 0, `Fixed tokens/components still failed Kowalski checks: ${JSON.stringify(kowFindings)}`);
});

test("v1.5.0 lifecycle parity: uniform versions across manifests/specs/tokens and zero-warning docs/index.html hygiene", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const manifest = JSON.parse(readFileSync(new URL("../manifest.json", import.meta.url), "utf8"));
  const foundations = JSON.parse(readFileSync(new URL("../specs/foundations.json", import.meta.url), "utf8"));
  const surfaces = JSON.parse(readFileSync(new URL("../specs/surfaces.json", import.meta.url), "utf8"));
  const tokens = JSON.parse(readFileSync(new URL("../tokens/tokens.json", import.meta.url), "utf8"));
  const cmyk = JSON.parse(readFileSync(new URL("../tokens/print-cmyk.json", import.meta.url), "utf8"));
  const patterns = JSON.parse(readFileSync(new URL("../patterns/index.json", import.meta.url), "utf8"));

  for (const [label, ver] of [
    ["package.json", pkg.version],
    ["manifest.json", manifest.version],
    ["specs/foundations.json", foundations.version],
    ["specs/surfaces.json", surfaces.version],
    ["tokens/tokens.json", tokens.version],
    ["tokens/print-cmyk.json", cmyk.version],
    ["patterns/index.json", patterns.version],
  ]) {
    assert.equal(ver, "1.5.0", `${label} version drift: expected 1.5.0, got ${ver}`);
  }

  const docsHtml = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
  assert.ok(!/#3E629C/i.test(docsHtml), "docs/index.html must not contain stale pre-WCAG #3E629C");
  const docsRes = auditStatic({ html: docsHtml, surface: "website", external: false });
  assert.equal(docsRes.ok, true, JSON.stringify(docsRes.findings));
  assert.equal(docsRes.counts.warn, 0, `docs/index.html warnings: ${JSON.stringify(docsRes.findings)}`);
});

test("SOT v1.1 caelus-brand gates: $99/¥680 PRICE-01, zero-DTC DTC-01, Hub mic/mute TRUTH-01, B2B Goose/CSLH TRUTH-04, Quality LED TRUTH-05, cert/endorsement TRUTH-06, FIXTURE-01, and LOGO-01", () => {
  const baseCss = `
    :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
    html, body { overflow-x: clip; }
    body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
    :focus-visible { outline: 2px solid var(--caelus-focus); }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  `;
  const wrap = (body, bodyAttr = "") =>
    `<!doctype html><html lang="en"><head><style>${baseCss}</style></head><body ${bodyAttr}>${CANONICAL_B01_7}${body}</body></html>`;

  // 1a. $99 and ¥680 unapproved paywall prices trigger PRICE-01
  const price99 = auditStatic({ html: wrap("<p>Annual Pro tier $99 per year.</p>"), surface: "website", external: true });
  assert.ok(price99.findings.some((f) => f.rule === "PRICE-01"), "should flag $99 paywall price");
  const price680 = auditStatic({ html: wrap("<p>Annual membership ¥680.</p>"), surface: "website", external: true });
  assert.ok(price680.findings.some((f) => f.rule === "PRICE-01"), "should flag ¥680 paywall price");

  // 1b. Zero-DTC hardware enforcement on external website surfaces (DTC-01)
  const dtcBad = auditStatic({ html: wrap("<h1>Agent Hub</h1><button>Add to cart</button>"), surface: "website", external: true });
  assert.ok(dtcBad.findings.some((f) => f.rule === "DTC-01"), "should flag Add to cart on external website");
  const dtcBuyNow = auditStatic({ html: wrap("<a href='/buy'>Buy now</a>"), surface: "website", external: true });
  assert.ok(dtcBuyNow.findings.some((f) => f.rule === "DTC-01"), "should flag Buy now on external website");
  const dtcCheckout = auditStatic({ html: wrap("<a href='/checkout'>Checkout</a>"), surface: "website", external: true });
  assert.ok(dtcCheckout.findings.some((f) => f.rule === "DTC-01"), "should flag Checkout on external website");

  // Allowed when explicitly inside [data-channel-mode="onsite"] or properly negated
  const dtcOnsiteContainer = auditStatic({
    html: wrap(`<div data-channel-mode="onsite"><button>Add to cart</button><a href="/checkout">Checkout</a></div>`),
    surface: "website",
    external: true,
  });
  assert.ok(!dtcOnsiteContainer.findings.some((f) => f.rule === "DTC-01"), "onsite container should allow checkout CTA");
  const dtcOnsiteBody = auditStatic({
    html: wrap(`<button>Buy now</button>`, `data-channel-mode="onsite"`),
    surface: "website",
    external: true,
  });
  assert.ok(!dtcOnsiteBody.findings.some((f) => f.rule === "DTC-01"), "onsite body should allow Buy now");
  const dtcNegated = auditStatic({
    html: wrap(`<p>Zero add to cart or onsite checkout — order through regional dealers.</p>`),
    surface: "website",
    external: true,
  });
  assert.equal(dtcNegated.ok, true, JSON.stringify(dtcNegated.findings));

  // 1c-1. Hub mute switch / built-in mic / physical mute (TRUTH-01), with negation exemption
  for (const leak of ["Side mute switch on the gateway.", "Hub includes a built-in mic.", "Tap the physical mute toggle."]) {
    const r = auditStatic({ html: wrap(`<p>${leak}</p>`), surface: "website", external: true });
    assert.ok(r.findings.some((f) => f.rule === "TRUTH-01"), `Expected TRUTH-01 for: ${leak}`);
  }
  const cleanZeroMic = auditStatic({
    html: wrap(`<p>Agent Hub is a pure gateway with zero built-in mic, speaker, or physical mute switch.</p>`),
    surface: "website",
    external: true,
  });
  assert.equal(cleanZeroMic.ok, true, JSON.stringify(cleanZeroMic.findings));

  // 1c-2. B2B Goose / CSLH licensing prose leak on Caelus consumer surfaces (TRUTH-04)
  for (const b2bLeak of [
    "Retains the Goose Agent Kernel boot splash.",
    "Built on the CSLH platform.",
    "采用承时利和内核方案。",
    "支持付费去标高阶服务。",
    "Optional deep-custom unbranded tier.",
  ]) {
    const r = auditStatic({ html: wrap(`<p>${b2bLeak}</p>`), surface: "website", external: true });
    assert.ok(r.findings.some((f) => f.rule === "TRUTH-04"), `Expected TRUTH-04 for: ${b2bLeak}`);
  }

  // 1c-3. Quality LED public affiliation leak (TRUTH-05) without false-matching "high-quality LED"
  const qledBad = auditStatic({ html: wrap(`<p>A consumer brand backed by Quality LED.</p>`), surface: "website", external: true });
  assert.ok(qledBad.findings.some((f) => f.rule === "TRUTH-05"), "should flag Quality LED affiliation leak");
  const qledClean = auditStatic({
    html: wrap(`<p>Pairs cleanly with high-quality LED architectural downlights.</p>`),
    surface: "website",
    external: true,
  });
  assert.equal(qledClean.ok, true, JSON.stringify(qledClean.findings));

  // 1c-4. Certification-mark & unauthorized endorsement misuse (TRUTH-06) + disclaimer negation exemption
  for (const certLeak of [
    "Certified Works with Alexa out of the box.",
    "Official Works with Matter badge.",
    "Caelus is an official partner of OpenAI and Meta Muse.",
    "Xiaomi and Aqara official ecosystem partner.",
  ]) {
    const r = auditStatic({ html: wrap(`<p>${certLeak}</p>`), surface: "website", external: true });
    assert.ok(r.findings.some((f) => f.rule === "TRUTH-06"), `Expected TRUTH-06 for: ${certLeak}`);
  }
  const legalDisclaimer = auditStatic({
    html: wrap(
      `<p>Compatible with Xiaomi, Midea, Alexa, Aqara, Tuya, OpenAI, Meta Muse, and Claude (Planned). Caelus is not endorsed by, affiliated with, or an official partner of OpenAI or Xiaomi. Become a regional dealer or official partner in Europe.</p>`
    ),
    surface: "website",
    external: true,
  });
  assert.equal(legalDisclaimer.ok, true, JSON.stringify(legalDisclaimer.findings));

  // 1d. FIXTURE-01: visible preview label required + zero retail prices
  const fixtureNoLabel = auditStatic({
    html: wrap(`<article data-fixture><h3>Partner Brand A — Tunable Light</h3></article>`),
    surface: "website",
    external: true,
  });
  assert.ok(fixtureNoLabel.findings.some((f) => f.rule === "FIXTURE-01"), "fixture without label must fail FIXTURE-01");

  const fixtureHiddenLabel = auditStatic({
    html: wrap(`<article data-fixture><span style="display:none">Illustrative Preview</span><h3>Partner Brand A</h3></article>`),
    surface: "website",
    external: true,
  });
  assert.ok(fixtureHiddenLabel.findings.some((f) => f.rule === "FIXTURE-01"), "fixture with hidden label must fail FIXTURE-01");

  for (const badPrice of ["$45", "¥299", "€55", "£39"]) {
    const fp = auditStatic({
      html: wrap(`<article data-fixture><span>Illustrative Preview</span><p>Partner Light ${badPrice}</p></article>`),
      surface: "website",
      external: true,
    });
    assert.ok(fp.findings.some((f) => f.rule === "FIXTURE-01"), `fixture with ${badPrice} must fail FIXTURE-01`);
  }

  const fixtureClean = auditStatic({
    html: wrap(
      `<section data-fixture data-nosnippet><span>Illustrative Preview</span><article data-fixture><h3>Partner Brand A — Architectural Light</h3><p>2–3s pure local response</p></article></section>`
    ),
    surface: "website",
    external: true,
  });
  assert.equal(fixtureClean.ok, true, JSON.stringify(fixtureClean.findings));

  // 1e. LOGO-01: 3rd-party ecosystem names in <img alt> or <svg aria-label>
  const logoImgBad = auditStatic({
    html: wrap(`<img src="/icons/badge.svg" alt="Xiaomi Smart Home" width="32" height="32">`),
    surface: "website",
    external: true,
  });
  assert.ok(logoImgBad.findings.some((f) => f.rule === "LOGO-01"), "should flag Xiaomi in <img alt>");

  const logoSvgBad = auditStatic({
    html: wrap(`<svg viewBox="0 0 24 24" stroke-width="1.5" aria-label="OpenAI logo"><circle cx="12" cy="12" r="9"/></svg>`),
    surface: "website",
    external: true,
  });
  assert.ok(logoSvgBad.findings.some((f) => f.rule === "LOGO-01"), "should flag OpenAI in <svg aria-label>");

  const logoMetadataClean = auditStatic({
    html: wrap(`<img src="/room.webp" alt="Warm daylight room metadata diagram" width="400" height="300">`),
    surface: "website",
    external: true,
  });
  assert.equal(logoMetadataClean.ok, true, JSON.stringify(logoMetadataClean.findings));
});

test("SOT v1.4 caelus-brand Two-Channel HA Legal Firewall & URL outDir gates: allows slimmed HA Core (Apache 2.0) + Channel A/B + Crypto-Erase, rejects unauthorized HomeKit/HA/Nabu Casa logos & endorsements, white-labeled Official Add Tuya/Xiaomi, Nabu Casa piggybacking, autonomous Agent plugin installs, pre-installed HACS, and Bucket-1 retirements (static + auditRender)", async () => {
  // 0. Verify http(s):// URL targets resolve outDir to /tmp/caelus-audit-shots (never creating a stray local `https:` folder!)
  const urlPaths = resolveAuditTargetPaths("https://caelusagent.com/products/hub");
  assert.equal(urlPaths.isHttp, true);
  assert.equal(urlPaths.outDir, "/tmp/caelus-audit-shots");
  assert.equal(urlPaths.slug, "caelusagent-com-products-hub");
  const localPaths = resolveAuditTargetPaths("/tmp/sample/index.html");
  assert.equal(localPaths.isHttp, false);
  assert.equal(localPaths.outDir, "/tmp/sample/.caelus-audit-shots");
  assert.equal(localPaths.slug, "index");

  const baseCss = `
    :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #315288; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
    html, body { overflow-x: clip; }
    body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
    :focus-visible { outline: 2px solid var(--caelus-focus); }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  `;
  const wrap = (body) =>
    `<!doctype html><html lang="en"><head><style>${baseCss}</style></head><body>${CANONICAL_B01_7}${body}</body></html>`;

  // 1. Verify cloud scene backup / cloud-stored personal memory fails TRUTH-01 with SOT v1.4 Home Agent Hub message
  for (const cloudBad of [
    "Automatic cloud scene backup included.",
    "Cloud-stored personal memory follows you everywhere.",
    "Caelus stores your personal preferences in the cloud.",
    "支持云端存储个人记忆与场景偏好。",
  ]) {
    const cloudRes = auditStatic({
      html: wrap(`<p>${cloudBad}</p>`),
      surface: "website",
      external: true,
    });
    const cloudFinding = cloudRes.findings.find((f) => f.rule === "TRUTH-01");
    assert.ok(cloudFinding, `Expected TRUTH-01 on cloud memory/scene claim: "${cloudBad}"`);
    assert.ok(
      cloudFinding.message.includes("live strictly locally on the user's Home Agent Hub") &&
        cloudFinding.message.includes("Crypto-Erase"),
      `Unexpected HUB-P5 cloud message: ${cloudFinding.message}`
    );
  }

  // 2. Bucket-1 permanent retirements + SOT v1.4 Legal Firewall & Iron Law violations MUST fail TRUTH-01 on external surfaces
  const bucket1Violations = [
    "Press PTT for 多人一机 isolated family routing.",
    "Parents and kids can share one Badge in the kitchen.",
    "One multi-member Badge recognizes everyone in the house.",
    "Built with shared-device multi-user memory routing.",
    "Simultaneous scan enables dynamic biometric routing across users.",
    "The Household Admin can revoke family members.",
    "Scan family_invite_qr to add household sub-accounts.",
    "Ships with pre-installed Tuya, Xiaomi, Aqara, and Shelly plugins.",
    "Pre-installed Xiaomi and Midea plugins work right away.",
    "Unofficial third-party plugins come pre-installed on the gateway.",
    "Ships with pre-installed HACS and custom_components out of the box.",
    "Bundled localtuya and xiaomi_miot integrations work automatically.",
    "Mirrored HACS repositories hosted on Caelus servers.",
    "网关出厂预装涂鸦与小米非官方第三方插件。",
    "Use Caelus Official Add Tuya inside the native app.",
    "Native App UI to add Xiaomi Mi Home cloud devices.",
    "One-tap official connect to Tuya Smart Life Cloud.",
    "在 Caelus App 内官方一键添加涂鸦与米家云端设备。",
    "Seamless login piggybacking Nabu Casa Account Linking.",
    "Cloud setup via Home Assistant community OAuth credentials.",
    "通过蹭用 Nabu Casa 账号链接快速接入第三方云。",
    "Caelus Agent automatically installs third-party plugins whenever you ask.",
    "Autonomous Agent plugin installation handles HACS setup for you.",
    "AI Agent accepts OEM ToS and OAuth consent screens on your behalf.",
    "AI Agent 自动下载安装第三方插件并代用户接受服务条款。",
    "Remote cloud-proxied Home Assistant setup through Caelus Cloud.",
    "App downloads executable plugin code onto iOS and Android phones.",
    "Matches the physical Gen-1 Wall Voice Module OLED seamlessly.",
    "Snap the Wall Voice Module onto the magnetic plate.",
    "Badge connects directly to Hub over home Wi-Fi.",
    "Badge connects to Hub LAN for instant room control.",
    "Offline Edition supports offline voice out of the box.",
    "Powered by a multimodal local edge LLM inside the gateway.",
    "A quieter smart home. Without another app.",
  ];
  for (const badCopy of bucket1Violations) {
    const r = auditStatic({ html: wrap(`<p>${badCopy}</p>`), surface: "website", external: true });
    assert.equal(r.ok, false, `Expected Bucket-1 / SOT v1.4 rejection for: "${badCopy}"`);
    assert.ok(
      r.findings.some((f) => f.rule === "TRUTH-01"),
      `Expected TRUTH-01 for "${badCopy}", got: ${JSON.stringify(r.findings)}`
    );
  }

  // 2b. Unauthorized HomeKit / Home Assistant / Nabu Casa / Matter / Shelly / Tuya / Xiaomi logos MUST fail LOGO-01
  const badLogoTags = [
    `<img src="/icons/matter.svg" alt="Matter logo" width="32" height="32">`,
    `<svg viewBox="0 0 24 24" stroke-width="1.5" aria-label="Shelly logo"><circle cx="12" cy="12" r="9"/></svg>`,
    `<img src="/icons/homekit.svg" alt="Apple HomeKit badge" width="32" height="32">`,
    `<svg viewBox="0 0 24 24" stroke-width="1.5" aria-label="Home Assistant logo"><circle cx="12" cy="12" r="9"/></svg>`,
    `<img src="/icons/nabu.svg" alt="Nabu Casa partner" width="32" height="32">`,
    `<img src="/icons/mihome.svg" alt="Xiaomi Mi Home" width="32" height="32">`,
    `<svg viewBox="0 0 24 24" stroke-width="1.5" aria-label="Tuya Smart Life"><circle cx="12" cy="12" r="9"/></svg>`,
  ];
  for (const tag of badLogoTags) {
    const res = auditStatic({ html: wrap(tag), surface: "website", external: true });
    assert.ok(res.findings.some((f) => f.rule === "LOGO-01"), `Expected LOGO-01 for: ${tag}`);
  }

  // 2c. Unauthorized HomeKit / Home Assistant / Nabu Casa / Matter endorsement claims MUST fail TRUTH-06
  const badEndorsements = [
    "Every retail carton displays the Matter box logo.",
    "Works with HomeKit out of the box.",
    "Apple HomeKit Certified smart gateway.",
    "Powered by Home Assistant inside.",
    "Works with Home Assistant badge on packaging.",
    "Includes Nabu Casa Account Linking for cloud devices.",
    "Caelus is an official partner of Home Assistant and Nabu Casa.",
    "Caelus is an official partner of Apple HomeKit.",
  ];
  for (const prose of badEndorsements) {
    const res = auditStatic({ html: wrap(`<p>${prose}</p>`), surface: "website", external: true });
    assert.ok(res.findings.some((f) => f.rule === "TRUTH-06"), `Expected TRUTH-06 for: "${prose}"`);
  }

  // 3. SOT v1.4 compliant copy (slimmed embedded HA Core Apache 2.0 + Iron Law + Channel A Native/Zigbee & open LAN JIT + Channel B LAN-only local HA Open-Bridge + Apple 2.5.2/5.1.2 + honest non-affiliation) MUST pass with fail=0, warn=0
  const bucket2V14CleanCopy = `
    <h1>24/7 home intelligence and personal memory, kept locally on your Home Agent Hub.</h1>
    <p>Agent Hub runs Caelus Agent System alongside a slimmed embedded Home Assistant Core (Apache 2.0) 24/7 locally at home, keeping personal memory and learned preferences strictly on your Home Agent Hub — zero third-party cloud storage, zero cloud-stored personal memory, and full cryptographic erase on factory reset.</p>
    <p>Each family member connects their own Phone and optional Personal BLE Badge as peers to the same Home Agent Hub, keeping memories isolated per member locally on the Hub with zero Household Admin.</p>
    <p>Factory firmware pre-installs only Caelus Native Protocol and Standard Local Zigbee (ZHA / Zigbee2MQTT), so standard Zigbee lights and sensors pair directly locally with zero cloud auth. Open local LAN APIs (Shelly, Philips Hue Bridge Local API, WLED, ESPHome) install on demand onto your Hub only after your explicit one-step consent in Caelus App — with zero executable plugin code downloaded onto iOS or Android, never letting the Agent automatically install plugins or accept OEM terms, and Matter enabled only after official CSA certification.</p>
    <p>For additional ecosystems, a separated section ("More 3rd-party brands — configure via built-in open-source Home Assistant") opens a LAN-only system browser session directly to your local Hub (never cloud-proxied, never piggybacking Nabu Casa Account Linking, and never white-labeling Tuya or Xiaomi as native Caelus Official Add flows). Once you manually bind devices, Caelus Agent discovers entities over the local WebSocket API and controls them autonomously every day.</p>
    <p>Caelus is not affiliated with, endorsed by, or an official partner of Home Assistant, Nabu Casa, Apple HomeKit, Matter, Tuya, Xiaomi, or Aqara, and displays zero uncertified Matter, HomeKit, or Home Assistant logos. Your dockless Personal BLE Badge pairs over Bluetooth exclusively to your phone: discreet near-field volume, Match-on-Chip fail-closed fingerprint lock, recessed pinhole pairing and reset, and completely inert out of Bluetooth range. Offline Edition preserves local outage continuity (lightweight local ASR / offline voice on the R&amp;D roadmap), while upstream Personal Agent integrations (Planned) stay gated behind a reserved safety valve.</p>
  `;
  const cleanRes = auditStatic({ html: wrap(bucket2V14CleanCopy), surface: "website", external: true });
  assert.equal(cleanRes.ok, true, `SOT v1.4 copy failed: ${JSON.stringify(cleanRes.findings)}`);
  assert.equal(cleanRes.counts.warn, 0, `SOT v1.4 copy warned: ${JSON.stringify(cleanRes.findings)}`);

  // 4. Hydrated SPA auditRender catches SOT v1.4 Bucket-1 & Legal Firewall violations injected dynamically via JS
  const dir = mkdtempSync(join(tmpdir(), "caelus-audit-v14-"));
  try {
    const fonts = readFileSync(new URL("../fonts/fonts-embedded.css", import.meta.url), "utf8");
    const tokens = readFileSync(new URL("../tokens/tokens.css", import.meta.url), "utf8");
    const b01 = readFileSync(new URL("../logos/caelus-b01-master.svg", import.meta.url), "utf8");
    const spaFile = join(dir, "spa.html");
    writeFileSync(
      spaFile,
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${fonts}\n${tokens}</style></head><body>
        <header style="padding:20px"><span class="caelus-wordmark" style="display:inline-block;height:18px">${b01}</span></header>
        <div id="root"></div>
        <script>
          document.getElementById("root").innerHTML = "<h1>Smart Home</h1><p>Powered by Home Assistant with Works with HomeKit, Caelus Official Add Tuya, and autonomous Agent plugin installation.</p>";
        </script>
      </body></html>`,
      "utf8"
    );
    const renderRes = await auditRender({ target: spaFile, surface: "website", external: true, shotDir: join(dir, "shots") });
    assert.equal(renderRes.ok, false, "auditRender must reject hydrated SPA SOT v1.4 violations");
    const rules = new Set(renderRes.findings.map((f) => f.rule));
    assert.ok(rules.has("TRUTH-01"), `Expected TRUTH-01 in auditRender: ${JSON.stringify(renderRes.findings)}`);
    assert.ok(rules.has("TRUTH-06"), `Expected TRUTH-06 in auditRender: ${JSON.stringify(renderRes.findings)}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  // 5. Every canonical HTML starter pattern in patterns/ passes auditStatic with fail=0, warn=0
  const patternChecks = [
    ["../patterns/daylight-envelope-page.html", "website"],
    ["../patterns/ceo-chapter-brief.html", "brief_report"],
    ["../patterns/keynote-deck.html", "keynote"],
    ["../patterns/local-web-ui-dashboard.html", "product_ui"],
    ["../patterns/pocket-booklet-print.html", "collateral_pocket"],
    ["../patterns/a4-swiss-spec-sheet.html", "collateral_a4"],
    ["../patterns/lamp-maker-sheet.html", "lamp_maker"],
  ];
  for (const [rel, surface] of patternChecks) {
    const html = readFileSync(new URL(rel, import.meta.url), "utf8");
    const r = auditStatic({ html, surface, external: true, fileLabel: rel });
    assert.equal(r.ok, true, `${rel} failed: ${JSON.stringify(r.findings)}`);
    assert.equal(r.counts.warn, 0, `${rel} warned: ${JSON.stringify(r.findings)}`);
  }
});
