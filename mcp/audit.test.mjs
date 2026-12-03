import test from "node:test";
import assert from "node:assert/strict";
import { handleRpc } from "./server.mjs";
import { auditStatic } from "./audit.mjs";

const CANONICAL_B01_7 = `<svg viewBox="90 58 495 80"><path fill="currentColor" d="M162.86 124.87 M202.95 62 M568.12 127.87"/></svg>`;

test("MCP initialize + tools/list exposes all 7 deterministic brand tools at v1.0.0", async () => {
  const init = await handleRpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } });
  assert.equal(init.result.serverInfo.name, "caelus-brand");
  assert.equal(init.result.serverInfo.version, "1.0.0");

  const list = await handleRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  const names = list.result.tools.map((t) => t.name);
  for (const req of ["brand_status", "brand_get_tokens", "brand_get_logo", "brand_get_guidelines", "brand_get_pattern", "brand_get_asset_spec", "brand_audit"]) {
    assert.ok(names.includes(req), `Missing MCP tool ${req}`);
  }
  const patTool = list.result.tools.find((t) => t.name === "brand_get_pattern");
  assert.ok(patTool.description.includes("a4-swiss-spec-sheet"), "brand_get_pattern description should list a4-swiss-spec-sheet");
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

test("MCP brand_get_tokens returns CSS, Tailwind, JSON, CMYK, and embedded offline fonts with unified CMYK & v1.0.0", async () => {
  const payloads = {};
  for (const format of ["css", "tailwind", "json", "print_cmyk", "fonts_embedded_css"]) {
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
  assert.equal(tokens.version, "1.0.0");
  assert.equal(cmyk.version, "1.0.0");
  assert.equal(tokens.color.circadian.dawn.cmyk, cmyk.swatches.dawn_tint.cmyk);
  assert.equal(tokens.color.circadian.stone.cmyk, cmyk.swatches.warm_stone.cmyk);
  assert.equal(tokens.color.circadian.oled.$value, "#101824");
  assert.ok(payloads.css.includes("code, pre, kbd, samp"), "tokens.css should apply mono font to code/pre");
  assert.ok(payloads.tailwind.includes("data-secondary"), "tailwind preset should include data-secondary");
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
      <p>Buy now for $149 with cloud scene backup and offline LLM voice!</p>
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

test("Layer-0 brand_audit v1.0 catches R2 blind spots: hard consumer jargon, single $59 price, truncated B01 SVG, and distinguishes CNY holiday vs currency", () => {
  const mixed = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #3E629C; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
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
  assert.ok(rules.has("ENG-07"), "should catch layout-reflow left/width transition");
  assert.ok(rules.has("COPY-02"), "should catch Fits Single Screen prompt leak");
  assert.ok(rules.has("TRUTH-02"), "should catch fabricated press@caelus.ai");
  assert.ok(rules.has("WEB-01"), "should catch dead Warranty link pointing to #waitlist");
  assert.ok(rules.has("COPY-01"), "should fail on hard internal jargon (ID Freeze / 170gsm)");
  assert.ok(rules.has("PRICE-01"), "should catch individual sandbox $59 price");
  assert.ok(rules.has("VI-08"), "should catch truncated B01 SVG missing glyphs");
  assert.ok(!rules.has("TRUTH-01"), "should allow explicit negation 'Zero cloud scene backup'");
  assert.ok(!rules.has("TRUTH-03"), "should NOT false-positive on 'Feb 6 CNY' holiday");
});

test("Layer-0 brand_audit catches CNY/RMB currency leak while passing clean Caelus HTML", () => {
  const cnyLeak = `<!doctype html><html><head><style>:root{--caelus-ivory:#F9F7F4;} html,body{overflow-x:clip;} :focus-visible{outline:2px solid var(--caelus-ivory);} @media (prefers-reduced-motion:reduce){*{transition:none;}}</style></head><body>${CANONICAL_B01_7}<p>Retail price CNY 999.</p></body></html>`;
  const badRes = auditStatic({ html: cnyLeak, surface: "website", external: true });
  assert.ok(badRes.findings.some((f) => f.rule === "TRUTH-03"), "should catch CNY 999 currency leak");

  const goodHtml = `
    <!doctype html><html lang="en"><head><style>
      :root { --caelus-ivory: #F9F7F4; --caelus-ink: #1F3056; --caelus-focus: #3E629C; --caelus-font-sans: "Plus Jakarta Sans", sans-serif; }
      html, body { overflow-x: clip; }
      body { font-family: var(--caelus-font-sans); font-weight: 400; background: var(--caelus-ivory); color: var(--caelus-ink); }
      :focus-visible { outline: 2px solid var(--caelus-focus); }
      @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
    </style></head><body>
      ${CANONICAL_B01_7}
      <h1>Two quiet pieces, one box.</h1>
      <p>Local Web UI stays $0/mo forever.</p>
    </body></html>
  `;
  const res = auditStatic({ html: goodHtml, surface: "website", external: true });
  assert.equal(res.ok, true, JSON.stringify(res.findings));
  assert.equal(res.counts.warn, 0, JSON.stringify(res.findings));
});
