#!/usr/bin/env node
// ui-ux-design-atomic check: static scan of UI source for floor defects and autopilot looks.
// Usage: node check.mjs [paths...] [--strict] [--fr] [--dash] [--max 20]
//   paths    files or folders (default: current folder). Reads .html .css .scss .jsx .tsx .vue .svelte .astro .js .mjs
//            (.js/.mjs: only string literals and template text count as visible text).
//   --strict exit 1 when anything is found. Default: report only, exit 0.
//   --fr     French typography rules on every file (also on automatically for a file with lang="fr").
//   --dash   flag em dashes in visible text.
//   --shop   shop list page rule (types/commerce.md): a sort control exists.
//   --max    lines shown per rule (default 20).
// Skip one line: put `design-check-ignore` on that line or the line above (say why next to it).
// Heuristic, no dependencies, read only. A clean report is not a design review: screenshots still decide.
import fs from "node:fs";
import path from "node:path";

const args = { paths: [], strict: false, fr: false, dash: false, shop: false, max: 20 };
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a === "--strict") args.strict = true;
  else if (a === "--fr") args.fr = true;
  else if (a === "--dash") args.dash = true;
  else if (a === "--shop") args.shop = true;
  else if (a === "--max") args.max = +process.argv[++i];
  else args.paths.push(a);
}
if (!args.paths.length) args.paths.push(".");

const EXT = new Set([".html", ".htm", ".css", ".scss", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".js", ".mjs"]);
const SCRIPT = new Set([".js", ".mjs"]);
const MARKUP = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro"]);
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", ".astro", ".svelte-kit", "out", "coverage", ".wrangler"]);

function walk(p, out) {
  let st;
  try { st = fs.statSync(p); } catch { console.error(`Not found: ${p}`); process.exitCode = 2; return; }
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(p)) if (!SKIP.has(e) && !e.startsWith(".")) walk(path.join(p, e), out);
  } else if (EXT.has(path.extname(p).toLowerCase())) out.push(p);
}
const files = [];
for (const p of args.paths) walk(p, files);
const skipMin = (f) => /\.min\.m?js$|(^|\/)(sw|service-worker)\.m?js$/.test(f); // minified code and service workers hold no UI text
for (let i = files.length - 1; i >= 0; i--) if (skipMin(files[i])) files.splice(i, 1);
// A .js file has no lang attribute: French rules follow the HTML pages scanned with it.
const anyFr = files.some((f) => /\.html?$/i.test(f) && /<html[^>]*\blang\s*=\s*["']fr/i.test(fs.readFileSync(f, "utf8")));

// Blank out a range but keep newlines, so indexes and line numbers stay true.
const blank = (s) => s.replace(/[^\n]/g, " ");
const stripBlocks = (s, rx) => s.replace(rx, blank);

// --- Colors, for the purple gradient rule.
function hue(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 0.15) return null; // grey-ish
  const x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (x * 60 + 360) % 360;
}
const NAMED = { purple: 280, violet: 270, fuchsia: 300, magenta: 300, indigo: 250, blue: 220, pink: 330, cyan: 190, sky: 200 };
function hues(s) {
  const out = [];
  for (const m of s.matchAll(/#[0-9a-f]{3,8}\b/gi)) { const h = hue(m[0]); if (h !== null) out.push(h); }
  for (const m of s.matchAll(/oklch\(\s*[\d.]+%?\s+([\d.]+)\s+([\d.]+)/gi)) if (+m[1] > 0.05) out.push(+m[2] - 25); // rough oklch → hsl hue
  for (const m of s.matchAll(/\b(purple|violet|fuchsia|magenta|indigo|blue|pink|cyan|sky)\b/gi)) out.push(NAMED[m[1].toLowerCase()]);
  return out;
}
const isPurple = (h) => h >= 255 && h <= 305;
const isPartner = (h) => (h >= 185 && h < 255) || (h > 305 && h <= 345);
const LONG_DASH = new RegExp(String.fromCharCode(8212), "g");

// --- Rules. kind "text" runs on visible text only; the others on the source without comments.
const re = (rx) => (s) => [...s.matchAll(rx)].map((m) => m.index);
// Reads full opening tags (<img ...>, <div ...>) without stopping at `>` inside JSX `{...}` expressions (like `=>`) or quotes.
function openTags(s, startRe) {
  const out = [];
  for (const m of s.matchAll(startRe)) {
    let i = m.index + m[0].length, brace = 0, q = null;
    while (i < s.length) {
      const c = s[i];
      if (q) {
        if (c === "\\" && i + 1 < s.length) { i += 2; continue; }
        if (c === q) q = null;
      } else if (c === '"' || c === "'" || c === "`") {
        q = c;
      } else if (c === "{") {
        brace++;
      } else if (c === "}" && brace > 0) {
        brace--;
      } else if (c === ">" && brace === 0) {
        out.push({ index: m.index, tag: s.slice(m.index, i + 1) });
        break;
      }
      i++;
    }
  }
  return out;
}
const RULES = [
  // Floor (core.md, vercel web interface guidelines)
  { id: "transition-all", group: "floor", fix: "list the properties (transform, opacity)", run: re(/transition(-property)?\s*:\s*all\b|\btransition-all\b/g) },
  { id: "outline-none", group: "floor", fix: "keep a visible focus: style :focus-visible in the same file", run: (s) => /focus-visible/.test(s) ? [] : re(/outline\s*:\s*(none|0)\b|\boutline-none\b/g)(s) },
  { id: "zoom-blocked", group: "floor", fix: "remove user-scalable=no / maximum-scale=1: people must be able to zoom", run: re(/user-scalable\s*=\s*(no|0)\b|maximum-scale\s*=\s*1(\.0)?\b/g) },
  { id: "click-on-div", group: "floor", fix: "<button> for an action, <a href> for a link", markup: true, run: (s) => openTags(s, /<(div|span|li|td|p|section)\b/g).filter((t) => { const m = t.tag.match(/\bon(click|Click)\s*=\s*([\s\S]{0,60})/); return m && !/stopPropagation/.test(m[2]); }).map((t) => t.index) },
  { id: "img-no-size", group: "floor", fix: "width and height on <img> (no layout shift)", markup: true, run: (s) => openTags(s, /<img\b/g).filter((t) => !/\bwidth\s*=/.test(t.tag) || !/\bheight\s*=/.test(t.tag)).map((t) => t.index) },
  { id: "img-no-alt", group: "floor", fix: 'alt text, or alt="" when decorative', markup: true, run: (s) => openTags(s, /<img\b/g).filter((t) => !/\balt\s*=/.test(t.tag)).map((t) => t.index) },
  { id: "href-hash", group: "floor", fix: "a real target, or a <button> for an action", markup: true, run: re(/href\s*=\s*["']#["']/g) },
  { id: "placeholder-left", group: "floor", fix: "fill it with the real content, or remove the element and list what is missing in the report", kind: "text", run: re(/\[[^\]\n<>]*[A-Za-zÀ-ÿ]{2,}[^\]\n<>]*\]|lorem ipsum|\b(TODO|TBD|FIXME)\b/gi) },
  { id: "three-dots", group: "floor", fix: "… (one character), not ...", kind: "text", run: re(/(?<!\.)\.\.\.(?!\.)/g) },
  // Autopilot looks (real-choices.md)
  { id: "gradient-text", group: "look", fix: "solid text color", run: re(/background-clip\s*:\s*text|\bbg-clip-text\b/g) },
  { id: "purple-gradient", group: "look", fix: "neutral surface; accent only where it means something", run: (s) => {
      const out = [];
      for (const m of s.matchAll(/(linear|radial|conic)-gradient\(([^;{}]*?)\)\s*[;,}"']/g)) { const h = hues(m[2]); if (h.some(isPurple) && h.some(isPartner)) out.push(m.index); }
      for (const m of s.matchAll(/\bfrom-(purple|violet|fuchsia|indigo)-\d+\b[^"'`]{0,80}\bto-(blue|pink|cyan|sky|fuchsia|indigo|violet|purple)-\d+/g)) out.push(m.index);
      for (const m of s.matchAll(/\bfrom-(blue|pink|cyan|sky|indigo)-\d+\b[^"'`]{0,80}\bto-(purple|violet|fuchsia)-\d+/g)) out.push(m.index);
      return out;
    } },
  { id: "heavy-heading", group: "look", fix: "400-600, size makes the hierarchy (brand: the chosen font's own weight)", run: (s) => re(/font-weight\s*:\s*(800|900)\b|\bfont-(extrabold|black)\b/g)(stripBlocks(s, /@font-face\s*\{[^}]*\}/g)) }, // a declared font face is not a choice
  { id: "spaced-caps", group: "look", fix: "sentence case", run: (s) => {
      const out = [];
      for (const m of s.matchAll(/\{[^{}]*\}/g)) {
        const b = m[0];
        if (!/text-transform\s*:\s*uppercase/.test(b)) continue;
        const ls = b.match(/letter-spacing\s*:\s*([\d.]+)(em|rem|px)/);
        if (ls && ((ls[2] !== "px" && +ls[1] >= 0.1) || (ls[2] === "px" && +ls[1] >= 2))) out.push(m.index + b.indexOf("text-transform"));
      }
      for (const m of s.matchAll(/class(Name)?\s*=\s*["'`][^"'`]*["'`]/g)) if (/\buppercase\b/.test(m[0]) && /\btracking-(wider|widest|\[0?\.[1-9])/.test(m[0])) out.push(m.index);
      return out;
    } },
  { id: "eyebrow", group: "look", fix: "remove the small line above the heading; say it in the heading or the lead (core.md)", markup: true, run: (s) => // short text element right before a heading
      [...s.matchAll(/<(small|span|p|div|strong|em)\b[^>]*>([^<]{1,60})<\/\1>\s*<h[1-3]\b/gi)].filter((m) => /[A-Za-zÀ-ÿ]{2,}/.test(m[2]) && !/crumb/i.test(m[0]) && !/[.!?…]\s*$/.test(m[2].trim())).map((m) => m.index) },
  { id: "edge-divider", group: "look", fix: "dividers only BETWEEN items: :not(:last-child), li + li, or reset on :last-child (core.md)", run: (s) => {
      // CSS: border-bottom on repeated items with no last-item reset anywhere in the file. Tables excluded: a closing rule under the last row is normal.
      const out = [];
      const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // Plain item selectors only: "li.marker" (one special row) and "li + li" are not the list's divider.
      const item = (sel) => sel.split(",").map((x) => x.trim()).filter((x) => { const t = x.split(/\s+|>/).pop(); return /^(li|dt|dd)$|^\.[\w-]*(item|row|entry|line)s?$/i.test(t) && !/:(not|last|first)|\+|~/.test(x); });
      // A list framed by its container (border-top or border-block on the parent) is a closed table, not an edge divider.
      const framed = (x) => { const parent = x.split(/\s+|>/).slice(0, -1).join(" ").trim(); return parent && new RegExp("(^|[},\\s])" + esc(parent) + "\\s*\\{[^}]*border-(top|block)\\s*:").test(s); };
      for (const m of s.matchAll(/(?<=^|[{};])([^{}@;<>]{1,300})\{([^{}]*)\}/g)) {
        if (!/border-bottom\s*:\s*(?!none|0\b)[^;}]*(solid|dashed|dotted|\dpx)/i.test(m[2])) continue;
        const tags = item(m[1]);
        if (!tags.length) continue;
        const open = tags.filter((x) => !framed(x) && !new RegExp(esc(x.split(/\s+|>/).pop()) + ":(last-child|last-of-type)").test(s));
        if (open.length) out.push(m.index + m[0].search(/\S/));
      }
      // Tailwind: border-b on a list item without last:border-0 / last:border-b-0.
      for (const m of s.matchAll(/<(li|dt|dd)\b[^>]*class(Name)?\s*=\s*["'`]([^"'`]*)["'`]/g)) if (/(^|\s)border-b(\s|-\d|$)/.test(m[3]) && !/\blast:border-(b-)?0\b/.test(m[3])) out.push(m.index);
      return out;
    } },
  { id: "offset-shadow", group: "look", fix: "remove, unless the whole world is neo-brutalist", run: re(/box-shadow\s*:\s*-?[1-9]\d*px\s+-?[1-9]\d*px\s+0(px)?\s+(?!-?\d)/g) },
  { id: "sparkle-emoji", group: "look", fix: "remove the sparkle / rocket; one icon set or nothing", kind: "text", run: re(/✨|\u{1F680}/gu) },
  // Typography of the language
  { id: "fr-space", group: "fr", fix: "narrow no-break space (U+202F) before ; ! ? and no-break space (U+00A0) before :", kind: "text", fr: true, run: (s) => [
      ...re(/[A-Za-zÀ-ÿ0-9»)] [:;!?](?=\s|$)/g)(s).map((i) => i + 1),
      ...re(/[A-Za-zÀ-ÿ][;!?](?=\s|$)/g)(s).map((i) => i + 1),
    ] },
  { id: "fr-apostrophe", group: "fr", fix: "typographic apostrophe ’ (U+2019), not '", kind: "text", fr: true, run: re(/[A-Za-zÀ-ÿ]'(?=[A-Za-zÀ-ÿ])/g) },
  { id: "fr-quotes", group: "fr", fix: "« » with no-break spaces inside", kind: "text", fr: true, run: re(/(^|[\s(>])"[A-Za-zÀ-ÿ][^"\n]{0,200}"/g) },
  // Shop rule: whole-file heuristic on markup and scripts. Filter counts are often rendered by JS: checked on screenshots, not here.
  { id: "no-sort", group: "shop", shop: true, markup: true, fix: "a sort control: price (both ways), newest", run: (s) => /\b(trier|tri par|sort|sort by|ordenar|sortieren)\b/i.test(s) ? [] : [Math.max(0, s.search(/<main|<body/i))] },
  { id: "long-dash", group: "dash", fix: "rewrite without it (comma, colon, parentheses)", kind: "text", dash: true, run: re(LONG_DASH) },
];

// Visible text: text nodes and visible attributes; everything else blanked.
function textOnly(src, ext) {
  const s = stripBlocks(src, /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi);
  const out = blank(s).split("");
  const code = ext === ".jsx" || ext === ".tsx";
  for (const m of s.matchAll(/>([^<>]+)</g)) {
    const t = m[1];
    if (!/[A-Za-zÀ-ÿ]{2,}/.test(t)) continue;
    if (code && /[=(){};]|=>/.test(t)) continue; // JS expression, not text
    for (let i = 0; i < t.length; i++) out[m.index + 1 + i] = t[i];
  }
  for (const m of s.matchAll(/\b(placeholder|title|alt|aria-label|label)\s*=\s*(["'])([^"']*)\2/g)) {
    const start = m.index + m[0].length - m[3].length - 1;
    for (let i = 0; i < m[3].length; i++) out[start + i] = m[3][i];
  }
  // HTML entities (&amp; &#160;) are one character on screen: blank them, their ";" is not punctuation.
  return out.join("").replace(/&(#\d+|#x[0-9a-f]+|[a-z]+\d*);/gi, (m) => " ".repeat(m.length));
}

// Visible text of a plain .js file: string literals and template text, minus HTML tags and ${…}.
// Small tokenizer (strings, template nesting, comments, regex literals); everything else blanked.
function jsText(src) {
  const out = new Array(src.length).fill(" ");
  for (let k = 0; k < src.length; k++) if (src[k] === "\n") out[k] = "\n";
  const stack = []; // brace depth of each open ${ … }
  let i = 0, prev = "";
  const keep = (a, b) => { // a..b exclusive: one piece of string text
    const t = src.slice(a, b);
    if (!/[A-Za-zÀ-ÿ]{2,}/.test(t) || (!/\s/.test(t) && !/[À-ÿ]/.test(t) && !/^[A-Z][a-z]/.test(t))) return; // identifiers, selectors, keys
    if (/^\s*[.#[]/.test(t) || /\[[a-z]+-[\w-]*[\]=~^$*|]/.test(t)) return; // CSS selector (querySelector, $)
    const vis = t.replace(/<[^<>]*>/g, blank).replace(/&(#\d+|#x[0-9a-f]+|[a-z]+\d*);/gi, blank);
    for (let k = 0; k < vis.length; k++) if (src[a + k] !== "\n") out[a + k] = vis[k];
  };
  const template = () => { // i just after a backtick or a closing } of ${
    let a = i;
    while (i < src.length) {
      const c = src[i];
      if (c === "\\") { i += 2; continue; }
      if (c === "`") { keep(a, i); i++; return "end"; }
      if (c === "$" && src[i + 1] === "{") { keep(a, i); i += 2; stack.push(0); return "expr"; }
      i++;
    }
    keep(a, i); return "end";
  };
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (c === "/" && n === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && n === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? src.length : e + 2; continue; }
    if (c === "'" || c === '"') {
      const a = ++i;
      while (i < src.length && src[i] !== c && src[i] !== "\n") i += src[i] === "\\" ? 2 : 1;
      keep(a, i); i++; prev = "a"; continue;
    }
    if (c === "`") { i++; template(); prev = "a"; continue; }
    if (c === "/" && (prev === "" || /[(,=:[!&|?{};+\-*%<>~^]/.test(prev))) { // regex literal
      i++; let cls = false;
      while (i < src.length && src[i] !== "\n") {
        if (src[i] === "\\") { i += 2; continue; }
        if (src[i] === "[") cls = true; else if (src[i] === "]") cls = false; else if (src[i] === "/" && !cls) break;
        i++;
      }
      i++; prev = "a"; continue;
    }
    if (stack.length) {
      if (c === "{") stack[stack.length - 1]++;
      else if (c === "}") {
        if (stack[stack.length - 1] === 0) { stack.pop(); i++; template(); prev = "a"; continue; }
        stack[stack.length - 1]--;
      }
    }
    if (!/\s/.test(c)) prev = c;
    i++;
  }
  return out.join("");
}

const lineOf = (s, i) => s.slice(0, i).split("\n").length;
const found = new Map(RULES.map((r) => [r.id, []]));
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const ext = path.extname(f).toLowerCase();
  const isMarkup = MARKUP.has(ext);
  const isScript = SCRIPT.has(ext);
  const fr = args.fr || /<html[^>]*\blang\s*=\s*["']fr/i.test(src) || (isScript && anyFr);
  const lines = src.split("\n");
  let codeView = stripBlocks(src, /\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g);
  if ([".scss", ".js", ".mjs", ".jsx", ".ts", ".tsx"].includes(ext)) codeView = stripBlocks(codeView, /(?<![:\w(])\/\/[^\n]*/g);
  const textView = isMarkup ? textOnly(src, ext) : isScript ? jsText(src) : "";
  for (const r of RULES) {
    if (r.markup && !isMarkup) continue;
    if (r.fr && !fr) continue;
    if (r.dash && !args.dash) continue;
    if (r.shop && !args.shop) continue;
    const view = r.kind === "text" ? textView : codeView;
    if (!view.trim()) continue;
    const seen = new Set();
    for (const i of r.run(view)) {
      const ln = lineOf(view, i);
      if (seen.has(ln)) continue;
      seen.add(ln);
      if (/design-check-ignore/.test(lines[ln - 1] || "") || /design-check-ignore/.test(lines[ln - 2] || "")) continue;
      found.get(r.id).push({ f, ln, code: (lines[ln - 1] || "").trim().slice(0, 100) });
    }
  }
}

let total = 0;
const GROUP = { floor: "Floor (core.md)", look: "Autopilot looks (real-choices.md)", fr: "French typography", dash: "Long dashes", shop: "Shop list page (types/commerce.md)" };
for (const g of Object.keys(GROUP)) {
  const rules = RULES.filter((r) => r.group === g && found.get(r.id).length);
  if (!rules.length) continue;
  console.log(`\n## ${GROUP[g]}`);
  for (const r of rules) {
    const hits = found.get(r.id);
    total += hits.length;
    console.log(`${r.id} (${hits.length}) → ${r.fix}`);
    for (const h of hits.slice(0, args.max)) { const rel = path.relative(process.cwd(), h.f); console.log(`  ${rel.startsWith("../..") ? path.resolve(h.f) : rel || h.f}:${h.ln}  ${h.code}`); }
    if (hits.length > args.max) console.log(`  … ${hits.length - args.max} more`);
  }
}
console.log(total ? `\n${total} finding(s) in ${files.length} file(s).` : `Nothing found in ${files.length} file(s).`);
if (args.strict && total) process.exitCode = 1;
