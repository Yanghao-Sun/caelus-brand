#!/usr/bin/env node
/**
 * Caelus Brand MCP Server — Zero-Dependency ESM JSON-RPC 2.0
 *
 * Transports:
 *   Default (stdio):        node mcp/server.mjs
 *   Optional HTTP endpoint: node mcp/server.mjs --http [port=8791]
 *
 * Strictly read-only, contractor/engineer-safe brand & VI source of truth:
 * tokens, B01 master SVG kit, surface guidelines, starter patterns,
 * art-direction specs, and Layer-0 deterministic brand_audit.
 */

import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import { dirname, join, resolve } from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { runAudit } from "./audit.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function readUtf8(relPath) {
  const abs = resolve(ROOT, relPath);
  if (!abs.startsWith(ROOT) || !existsSync(abs)) {
    throw new Error(`Resource not found: ${relPath}`);
  }
  return readFileSync(abs, "utf8");
}

function readJson(relPath) {
  return JSON.parse(readUtf8(relPath));
}

const GUIDELINE_MAP = {
  core: "guidelines/00-core-identity.md",
  color: "guidelines/01-color-and-atmosphere.md",
  typography: "guidelines/02-typography-and-copy.md",
  website: "guidelines/03-surface-website.md",
  product_ui: "guidelines/04-surface-product-ui.md",
  brief_report: "guidelines/05-surface-reports-briefs.md",
  collateral_print: "guidelines/06-surface-collaterals-print.md",
  packaging: "guidelines/07-surface-packaging.md",
  lamp_maker: "guidelines/08-dialect-lamp-maker.md",
};

const ASSET_SPEC_MAP = {
  photography: "assets-spec/photography.md",
  technical_line_art: "assets-spec/technical-line-art.md",
  iconography: "assets-spec/iconography.md",
  logo_usage: "logos/usage.md",
  anatomy_svg: "assets/hub-two-piece-anatomy.svg",
};

const LOGO_MAP = {
  master: "logos/caelus-b01-master.svg",
  dusk: "logos/caelus-b01-dusk.svg",
  ivory: "logos/caelus-b01-ivory.svg",
  black: "logos/caelus-b01-black.svg",
  monogram: "logos/caelus-b01-monogram.svg",
};

const TOOLS = [
  {
    name: "brand_status",
    description: "Get Caelus Brand system version, locked B01 logo spec, offline typography stack, supported surfaces, and evaluator architecture.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_tokens",
    description: "Fetch canonical Caelus design tokens in CSS (:root Light/Dark OKLCH+Hex), reusable surface components CSS (components_css), Tailwind preset, W3C JSON, Print CMYK, or offline embedded base64 fonts CSS.",
    inputSchema: {
      type: "object",
      properties: {
        format: {
          type: "string",
          enum: ["css", "components_css", "tailwind", "json", "print_cmyk", "fonts_embedded_css"],
          description: "Output token or component stylesheet format.",
        },
      },
      required: ["format"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_spec",
    description: "Fetch exact machine-readable Design System Specifications (per-surface typography scales, spacing grid, concentric radius ladder, 6-tier Light/Dark glass opacity & blur hierarchy, z-index strata, universal motion_laws, component anatomy, locked invariants, and permitted aesthetic tuning levers).",
    inputSchema: {
      type: "object",
      properties: {
        target: {
          type: "string",
          enum: [
            "all",
            "foundations",
            "app_mobile",
            "app_desktop",
            "website",
            "brief_report",
            "keynote",
            "collateral_pocket",
            "collateral_a4",
            "packaging",
            "lamp_maker",
          ],
          description: "Target specification slice ('foundations', a specific surface, or 'all').",
        },
      },
      required: ["target"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_logo",
    description: "Fetch the canonical B01 Flagship Balanced SVG wordmark or derived square monogram plus usage rules.",
    inputSchema: {
      type: "object",
      properties: {
        variant: {
          type: "string",
          enum: ["master", "dusk", "ivory", "black", "monogram"],
          description: "master uses fill='currentColor'; dusk=#1F3056; ivory=#F9F7F4; black=#111111; monogram=128x128 square app icon.",
        },
        include_usage: { type: "boolean", description: "Include clear-space and minimum-size rules." },
      },
      required: ["variant"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_guidelines",
    description: "Read authoritative Caelus brand guidelines by topic or surface (core, color, typography, website, product_ui, brief_report, collateral_print, packaging, lamp_maker).",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          enum: Object.keys(GUIDELINE_MAP),
          description: "Guideline section to read.",
        },
      },
      required: ["topic"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_pattern",
    description: "List or retrieve canonical Caelus starter HTML/CSS or React patterns (daylight-envelope-page, ceo-chapter-brief, keynote-deck, local-web-ui-dashboard, react-hub-console, react-mobile-companion, pocket-booklet-print, a4-swiss-spec-sheet, lamp-maker-sheet).",
    inputSchema: {
      type: "object",
      properties: {
        pattern_id: {
          type: "string",
          description: "Pattern ID to retrieve. Omit to list all available patterns.",
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_get_asset_spec",
    description: "Retrieve exact art-direction and asset integration rules for photography, technical_line_art, iconography, logo_usage, or the canonical two-piece anatomy_svg.",
    inputSchema: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: Object.keys(ASSET_SPEC_MAP),
        },
      },
      required: ["kind"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: "brand_audit",
    description: "Run Layer-0 deterministic Caelus Brand & Engineering Floor audit on a local HTML/CSS file, URL, or inline markup, with optional headless Chrome render & screenshot capture.",
    inputSchema: {
      type: "object",
      properties: {
        target: { type: "string", description: "Absolute path to local .html/.css file or http(s) URL." },
        html: { type: "string", description: "Inline HTML to audit (when target is omitted)." },
        css: { type: "string", description: "Inline CSS to audit (when target is omitted)." },
        surface: {
          type: "string",
          enum: [
            "website",
            "product_ui",
            "app_mobile",
            "app_desktop",
            "brief_report",
            "keynote",
            "collateral_print",
            "collateral_a4",
            "collateral_pocket",
            "packaging",
            "lamp_maker",
            "auto",
          ],
          description: "Target brand surface (canonical name or specs/surfaces.json alias).",
        },
        external: { type: "boolean", description: "Whether public pricing & HUB-P5 truth checks apply (default true)." },
        render: { type: "boolean", description: "Launch headless Chrome CDP to verify contrast/overflow and save 1440/1280/375 screenshots (requires target)." },
        shot_dir: { type: "string", description: "Optional directory for saved render screenshots." },
      },
      required: ["surface"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

async function executeTool(name, args = {}) {
  switch (name) {
    case "brand_status": {
      const manifest = readJson("manifest.json");
      const patterns = readJson("patterns/index.json").patterns.map((p) => ({ id: p.id, surface: p.surface, title: p.title }));
      const surfaceSpecs = Object.keys(readJson("specs/surfaces.json").surfaces);
      return {
        ...manifest,
        available_guidelines: Object.keys(GUIDELINE_MAP),
        available_specs: ["all", "foundations", ...surfaceSpecs],
        available_asset_specs: Object.keys(ASSET_SPEC_MAP),
        available_logos: Object.keys(LOGO_MAP),
        available_patterns: patterns,
      };
    }
    case "brand_get_tokens": {
      const map = {
        css: "tokens/tokens.css",
        components_css: "tokens/components.css",
        tailwind: "tokens/tailwind.preset.js",
        json: "tokens/tokens.json",
        print_cmyk: "tokens/print-cmyk.json",
        fonts_embedded_css: "fonts/fonts-embedded.css",
      };
      const file = map[args.format];
      if (!file) throw new Error(`Unknown token format: ${args.format}`);
      return { format: args.format, file, content: readUtf8(file) };
    }
    case "brand_get_spec": {
      const foundations = readJson("specs/foundations.json");
      const surfaces = readJson("specs/surfaces.json");
      if (args.target === "all") {
        return { target: "all", foundations, surfaces: surfaces.surfaces };
      }
      if (args.target === "foundations") {
        return { target: "foundations", file: "specs/foundations.json", spec: foundations };
      }
      const surf = surfaces.surfaces[args.target];
      if (!surf) throw new Error(`Unknown spec target: ${args.target}`);
      return {
        target: args.target,
        file: "specs/surfaces.json",
        spec: surf,
        foundations_summary: {
          spacing_grid: foundations.spacing_grid,
          radius_ladder: foundations.radius_ladder,
          z_index_strata: foundations.z_index_strata,
          motion_laws: foundations.motion_laws,
          production_model: foundations.production_model,
        },
      };
    }
    case "brand_get_logo": {
      const file = LOGO_MAP[args.variant];
      if (!file) throw new Error(`Unknown logo variant: ${args.variant}`);
      const out = { variant: args.variant, file, svg: readUtf8(file) };
      if (args.include_usage) out.usage = readUtf8("logos/usage.md");
      return out;
    }
    case "brand_get_guidelines": {
      const file = GUIDELINE_MAP[args.topic];
      if (!file) throw new Error(`Unknown guideline topic: ${args.topic}`);
      return { topic: args.topic, file, content: readUtf8(file) };
    }
    case "brand_get_pattern": {
      const index = readJson("patterns/index.json");
      if (!args.pattern_id) return { patterns: index.patterns };
      const match = index.patterns.find((p) => p.id === args.pattern_id);
      if (!match) throw new Error(`Unknown pattern_id: ${args.pattern_id}`);
      return { ...match, code: readUtf8(match.file) };
    }
    case "brand_get_asset_spec": {
      const file = ASSET_SPEC_MAP[args.kind];
      if (!file) throw new Error(`Unknown asset spec kind: ${args.kind}`);
      return { kind: args.kind, file, content: readUtf8(file) };
    }
    case "brand_audit": {
      return await runAudit({
        target: args.target,
        html: args.html || "",
        css: args.css || "",
        surface: args.surface || "website",
        external: args.external !== false,
        render: Boolean(args.render),
        shotDir: args.shot_dir || null,
      });
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export async function handleRpc(req) {
  if (!req || typeof req !== "object" || req.jsonrpc !== "2.0" || typeof req.method !== "string") {
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } };
  }
  if (!("id" in req)) return null; // Notification
  const { id, method, params = {} } = req;

  try {
    if (method === "initialize") {
      const requested = params.protocolVersion;
      const protocolVersion = ["2024-11-05", "2025-03-26", "2025-06-18"].includes(requested)
        ? requested
        : "2025-06-18";
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion,
          capabilities: { tools: {} },
          serverInfo: { name: "caelus-brand", version: readJson("manifest.json").version },
          instructions:
            "Query Caelus Brand tokens, B01 master logo SVG, surface guidelines, starter patterns, and asset specs BEFORE designing or coding any Caelus web page, UI, executive report, collateral, or packaging. Always run brand_audit before finalizing.",
        },
      };
    }
    if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
    if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    if (method === "tools/call") {
      const data = await executeTool(params.name, params.arguments || {});
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          isError: params.name === "brand_audit" ? !data.ok : false,
        },
      };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  } catch (err) {
    return { jsonrpc: "2.0", id, error: { code: -32602, message: err.message } };
  }
}

function startStdio() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let answer;
    try {
      answer = await handleRpc(JSON.parse(trimmed));
    } catch {
      answer = { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } };
    }
    if (answer !== null) process.stdout.write(JSON.stringify(answer) + "\n");
  });
}

function startHttp(port) {
  const server = http.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    if (req.url === "/health" && req.method === "GET") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, server: "caelus-brand", version: readJson("manifest.json").version }));
      return;
    }
    if (req.url !== "/mcp" || req.method !== "POST") {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "POST /mcp or GET /health" }));
      return;
    }
    let body = "";
    for await (const chunk of req) body += chunk;
    try {
      const answer = await handleRpc(JSON.parse(body));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(answer ? JSON.stringify(answer) : "");
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }));
    }
  });
  server.listen(port, "127.0.0.1", () => {
    console.error(`[caelus-brand] Streamable HTTP MCP listening on http://127.0.0.1:${port}/mcp`);
  });
}

if (import.meta.url === fileURLToPath(import.meta.url) || process.argv[1]?.endsWith("server.mjs")) {
  const httpIdx = process.argv.indexOf("--http");
  if (httpIdx !== -1) {
    const port = Number(process.argv[httpIdx + 1]) || 8791;
    startHttp(port);
  } else {
    startStdio();
  }
}
