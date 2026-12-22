#!/usr/bin/env node
// ui-ux-design-atomic photos: finds free photos, puts them on one numbered sheet, downloads the ones you pick.
// Usage: node photos.mjs "<search>" ["<search 2>" ...] --out <folder> [--n 12] [--any-shape]
//        node photos.mjs --get 3,7 --out <same folder> --to <project images folder> [--width 1280]
//   <folder>/sheet.png     every candidate, numbered (one image to open instead of twenty)
//   <folder>/photos.json   number, title, size, license, author, page
//   --n          candidates kept per search (default 12)
//   --any-shape  keep very wide or very tall pictures too
// Sources: Wikimedia Commons, then Openverse when Commons gives too little. Only CC0, public domain, CC BY, CC BY-SA.
// CC BY and BY-SA need a visible credit: --get prints the line to put on the page.
// Search in English, 2-3 concrete words ("wet clay hands"), not a mood. Two rounds at most, then draw or show the product (a refused search is not a round).
// Exit 1: nothing found, or a download failed. Without Playwright: no sheet, thumbnails are in <folder>/thumbs.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const argv = process.argv.slice(2), queries = [];
let out = null, n = 12, get = null, to = null, width = 1280, anyShape = false;
const stop = (m, code = 2) => { console.error(m); process.exit(code); };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--out") out = argv[++i];
  else if (a === "--n") n = +argv[++i] || n;
  else if (a === "--get") get = String(argv[++i]).split(",").map(Number);
  else if (a === "--to") to = argv[++i];
  else if (a === "--width") width = +argv[++i] || width;
  else if (a === "--any-shape") anyShape = true;
  else if (a === "--help" || a === "-h") { console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1).join("\n").split(/\n(?!\/\/)/)[0].replace(/^\/\/ ?/gm, "")); process.exit(0); }
  else if (a.startsWith("--")) stop(`Unknown option: ${a}`);
  else queries.push(a);
}
if (!out || (!queries.length && !get) || (get && !to)) stop('Usage: node photos.mjs "<search>" --out <folder>   then   node photos.mjs --get 3,7 --out <folder> --to <images folder>');
fs.mkdirSync(out, { recursive: true });
const listFile = path.join(out, "photos.json");

const UA = { "User-Agent": "photos-mjs/1.0 (design tool, node)" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Both services slow down hurried visitors: one request at a time, three tries, a minute of waiting at most each time.
async function ask(url, binary = false) {
  let why = "", pause = 0;
  for (let k = 0; k < 3; k++) {
    if (k) await wait(pause || 3000 * k);
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) });
      const asked = +r.headers.get("retry-after") || 0;
      if (asked > 60) { why = `asks to wait ${Math.ceil(asked / 60)} min`; break; }
      pause = asked * 1000;
      if (r.ok && binary) { if (!/^image\//.test(r.headers.get("content-type") || "")) { why = "not an image"; break; } return { data: Buffer.from(await r.arrayBuffer()) }; }
      const j = binary ? null : await r.json().catch(() => null);
      if (r.ok && j && !j.error) return { data: j };
      why = j?.error?.code || j?.["error-keys"]?.[0] || j?.detail || `HTTP ${r.status}`;
      if (/available in (\d{3,})/.test(why)) { why = "daily limit reached"; break; }
    } catch (e) { why = e.name === "TimeoutError" ? "no answer in 20 s" : e.cause?.code || e.message; }
  }
  return { why };
}
const text = (s) => String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();
const free = (l) => /^(cc0|public domain|pdm|cc by(-sa)?( |$))/i.test(l);

if (get) {
  if (!fs.existsSync(listFile)) stop(`No ${listFile}: search first.`);
  const all = JSON.parse(fs.readFileSync(listFile, "utf8"));
  fs.mkdirSync(to, { recursive: true });
  let failed = 0;
  for (const id of get) {
    const p = all.find((x) => x.id === id);
    if (!p) { console.error(`${id}: not in the list`); failed++; continue; }
    let url = p.full;
    if (p.source === "commons" && p.w > width) {
      const api = new URL("https://commons.wikimedia.org/w/api.php");
      for (const [k, v] of Object.entries({ action: "query", format: "json", titles: p.file, prop: "imageinfo", iiprop: "url", iiurlwidth: width })) api.searchParams.set(k, v);
      const r = await ask(api); url = Object.values(r.data?.query?.pages || {})[0]?.imageinfo?.[0]?.thumburl || url;
    }
    const r = await ask(url, true);
    if (!r.data) { console.error(`${id}: ${r.why}`); failed++; continue; }
    const b = r.data, ext = b[0] === 0x89 ? "png" : b.subarray(8, 12).toString() === "WEBP" ? "webp" : "jpg";
    const f = path.join(to, `${p.title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "photo"}-${id}.${ext}`);
    fs.writeFileSync(f, b);
    console.log(`${f} (${Math.round(b.length / 1024)} KB)\n  ${/^(cc0|public|pdm)/i.test(p.license) ? "no credit needed" : `credit to show: "${p.title}", ${p.author || "author on the page"}, ${p.license}`} · ${p.page}`);
  }
  process.exit(failed ? 1 : 0);
}

const found = [], seen = new Set(), problems = new Set();
const keep = (p) => {
  const ratio = p.w / p.h;
  if (!free(p.license) || Math.max(p.w, p.h) < 1000 || seen.has(p.page) || (!anyShape && (ratio > 2.4 || ratio < 0.5))) return false;
  seen.add(p.page); found.push({ id: found.length + 1, ...p }); return true;
};
// The file search is often "too busy" while the category search answers: take a few files from each of the closest
// categories, shortest name first (the general one, not one sculpture or one scanned book), mixed on the sheet.
async function byCategory(q, max) {
  const api = (o) => { const u = new URL("https://commons.wikimedia.org/w/api.php"); for (const [k, v] of Object.entries({ action: "query", format: "json", ...o })) u.searchParams.set(k, v); return ask(u); };
  const cats = (await api({ list: "search", srnamespace: 14, srsearch: q, srlimit: 12, srprop: "" })).data?.query?.search || [], lists = [];
  for (const c of cats.sort((a, b) => a.title.length - b.title.length).slice(0, 6)) {
    const m = await api({ list: "categorymembers", cmtitle: c.title, cmtype: "file", cmlimit: 12 });
    const files = (m.data?.query?.categorymembers || []).map((f) => f.title);
    if (files.length) lists.push(files);
    if (lists.length === 4) break;
  }
  const mixed = [];
  for (let k = 0; k < 12; k++) for (const l of lists) if (l[k] && !mixed.includes(l[k])) mixed.push(l[k]);
  return mixed.slice(0, max);
}

for (const q of queries) {
  let count = 0;
  // The light search answers when the main one says "too busy"; details are then asked by title.
  let c = await ask(`https://commons.wikimedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(`File: ${q}`)}&limit=${Math.min(50, n * 3)}`);
  let titles = (c.data?.pages || []).map((p) => p.title).filter((t) => t.startsWith("File:"));
  if (!titles.length) titles = await byCategory(q, Math.min(50, n * 3));
  if (titles.length) {
    const api = new URL("https://commons.wikimedia.org/w/api.php");
    for (const [k, v] of Object.entries({ action: "query", format: "json", titles: titles.join("|"), prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: 500, iiextmetadatafilter: "LicenseShortName|Artist" })) api.searchParams.set(k, v);
    c = await ask(api);
  }
  if (c.why) problems.add(`Wikimedia Commons: ${c.why}`);
  for (const p of Object.values(c.data?.query?.pages || {}).sort((a, b) => titles.indexOf(a.title) - titles.indexOf(b.title))) {
    const i = p.imageinfo?.[0]; if (!i || count >= n || !/jpeg|png|webp/.test(i.mime)) continue;
    if (keep({ q, source: "commons", file: p.title, title: text(p.title.replace(/^File:|\.\w+$/g, "")), w: i.width, h: i.height, license: text(i.extmetadata?.LicenseShortName?.value), author: text(i.extmetadata?.Artist?.value).slice(0, 80), thumb: i.thumburl, full: i.url, page: i.descriptionurl })) count++;
  }
  if (count < n / 2) {
    const o = await ask(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&license=cc0,pdm,by,by-sa&page_size=20`);
    if (o.why) problems.add(`Openverse: ${o.why}`);
    for (const p of o.data?.results || []) if (count < n && keep({ q, source: "openverse", title: text(p.title) || "photo", w: p.width || 0, h: p.height || 1, license: { cc0: "CC0", pdm: "Public domain", by: "CC BY", "by-sa": "CC BY-SA" }[p.license] + (/^by/.test(p.license) ? ` ${p.license_version}` : ""), author: text(p.creator), thumb: p.thumbnail, full: p.url, page: p.foreign_landing_url })) count++;
  }
  console.log(`"${q}": ${count} photos`);
}
for (const p of problems) console.log(p);
if (!found.length && problems.size) stop("The photo services refused or were busy: this says nothing about your words. Build the rest of the page with the photo's place kept, then search again, one search per command, at least twice, a few minutes apart. Still refused at the end: do without, and say in the report which photo is missing.", 1);
if (!found.length) stop("Nothing usable. One more search with simpler words, then do without: draw it, or show the product itself.", 1);

const thumbs = path.join(out, "thumbs");
fs.rmSync(thumbs, { recursive: true, force: true }); fs.mkdirSync(thumbs);
for (const p of found) { const r = await ask(p.thumb, true); if (r.data) { p.local = path.join(thumbs, `${p.id}.jpg`); fs.writeFileSync(p.local, r.data); } }
fs.writeFileSync(listFile, JSON.stringify(found, null, 1));
for (const p of found) console.log(`${String(p.id).padStart(3)}  ${p.w}×${p.h}  ${p.license}  ${p.title.slice(0, 70)}${p.local ? "" : "  (preview not loaded)"}`);

let pw = null;
const roots = [path.join(process.cwd(), "noop.js")];
try { roots.push(path.join(execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(), "noop.js")); } catch {}
for (const r of roots) { try { pw = createRequire(r)("playwright"); break; } catch {} }
let browser = null;
if (pw) for (const o of [{}, { channel: "chrome" }, { channel: "msedge" }]) { try { browser = await pw.chromium.launch(o); break; } catch {} }
if (!browser) { console.log(`\nNo browser for the sheet: open the files in ${thumbs}`); process.exit(0); }
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await page.setContent(`<style>body{margin:12px;background:#777;font:600 20px system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}figure{margin:0;position:relative;height:240px;background:#555}img{width:100%;height:100%;object-fit:contain}b{position:absolute;left:0;top:0;background:#111;color:#fff;padding:4px 10px}</style>${found.filter((p) => p.local).map((p) => `<figure><img src="data:image;base64,${fs.readFileSync(p.local).toString("base64")}"><b>${p.id}</b></figure>`).join("")}`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, "sheet.png"), fullPage: true });
  console.log(`\n${path.join(out, "sheet.png")}: open it, then --get <numbers> --to <images folder>`);
} finally { await browser.close(); }
