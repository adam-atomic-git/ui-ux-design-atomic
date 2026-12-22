#!/usr/bin/env node
// ui-ux-design-atomic photos: finds free photos, puts them on one numbered sheet, downloads the ones you pick.
// Usage: node photos.mjs "<search>" ["<search 2>" ...] --out <folder> [--n 16] [--any-shape]
//        node photos.mjs --get 3,7 --out <same folder> --to <project images folder> [--width 1280]
//   <folder>/sheet.png     every candidate, numbered (one image to open instead of twenty)
//   <folder>/photos.json   number, title, size, license, author, page
//   --n          candidates kept per search (default 16)
//   --any-shape  keep very wide or very tall pictures too
//   --width      1280 by default; 1920 for a photo that fills a desktop screen
// Sources: Wikimedia Commons (★ = picked by photographers as quality or featured, shown first), WordPress Photo Directory
// (CC0), then Openverse when they give too little. Only CC0, public domain, CC BY, CC BY-SA.
// CC BY and BY-SA need a visible credit: --get prints the line to put on the page.
// Search in English, 2-3 concrete words ("wet clay hands"), not a mood. Two rounds at most, then draw or show the product (a refused search is not a round).
// Exit 1: nothing found, or a download failed. Without Playwright: no sheet, thumbnails are in <folder>/thumbs.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const argv = process.argv.slice(2), queries = [];
let out = null, n = 16, get = null, to = null, width = 1280, anyShape = false;
const stop = (m, code = 2) => { console.error(m); process.exit(code); };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--out") out = argv[++i];
  else if (a === "--n") n = +argv[++i] || n;
  else if (a === "--get") { get = []; while (/^[\d,]+$/.test(argv[i + 1] || "")) get.push(...argv[++i].split(",").filter(Boolean).map(Number)); }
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

// Wikimedia allows 10 requests a minute to anonymous tools, 200 to tools that name a contact page. Only Wikimedia gets it.
// A fork must put its own address here.
const WIKI = "ui-ux-design-atomic-photos-bot/1.3 (https://github.com/adam-atomic-git/ui-ux-design-atomic) node";
const agent = (url) => ({ "User-Agent": /^https:\/\/[\w.]*wikimedia\.org\//.test(String(url)) ? WIKI : "photos-mjs/1.3 (design tool, node)" });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// The services slow down hurried visitors: one request at a time, three tries, a minute of waiting at most each time.
async function ask(url, binary = false, tries = 3) {
  let why = "", pause = 0;
  for (let k = 0; k < tries; k++) {
    if (k) await wait(pause || 3000 * k);
    try {
      const r = await fetch(url, { headers: agent(url), signal: AbortSignal.timeout(20000) });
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
const commons = (o, tries) => { const u = new URL("https://commons.wikimedia.org/w/api.php"); for (const [k, v] of Object.entries({ action: "query", format: "json", ...o })) u.searchParams.set(k, v); return ask(u, false, tries); };
const members = async (cat, max) => ((await commons({ list: "categorymembers", cmtitle: cat, cmtype: "file", cmlimit: max, cmsort: "timestamp", cmdir: "desc" })).data?.query?.categorymembers || []).map((f) => f.title);
// "Quality images of dogs", "Featured pictures of cats": lists kept by photographers, read without the search engine.
async function byQuality(q) {
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 2), files = [];
  for (const w of [...new Set([q.toLowerCase(), ...words])].slice(0, 4)) for (const kind of ["Featured pictures of ", "Quality images of "]) {
    const c = (await commons({ list: "allcategories", acprefix: kind + w, aclimit: 50, acprop: "size" })).data?.query?.allcategories || [];
    const hit = c.find((x) => x.files > 2 && [w, `${w}s`, `${w}es`].includes(x["*"].slice(kind.length).toLowerCase()));
    if (hit) files.push(...await members(`Category:${hit["*"]}`, 20));
  }
  return [...new Set(files)];
}
// The file search is often "too busy" while the category search answers: take a few files from each of the closest
// categories, shortest name first (the general one, not one sculpture or one scanned book), mixed on the sheet.
async function byCategory(q, max) {
  const cats = (await commons({ list: "search", srnamespace: 14, srsearch: q, srlimit: 12, srprop: "" })).data?.query?.search || [], lists = [];
  for (const c of cats.sort((a, b) => a.title.length - b.title.length).slice(0, 6)) {
    const files = await members(c.title, 12);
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
  let c = await ask(`https://commons.wikimedia.org/w/rest.php/v1/search/page?q=${encodeURIComponent(`File: ${q}`)}&limit=50`);
  let titles = (c.data?.pages || []).map((p) => p.title).filter((t) => t.startsWith("File:"));
  if (!titles.length) titles = await byCategory(q, 50);
  // The category that bears the name of the search ("Indoor climbing") is sorted by hand: often closer than the search.
  const named = await members(`Category:${q[0].toUpperCase()}${q.slice(1)}`, 50);
  if (named.length) titles = [...new Set(titles.slice(0, 50).flatMap((t, k) => [t, named[k]]).concat(named).filter(Boolean))];
  const best = await byQuality(q), infos = [], more = best.filter((t) => !titles.includes(t));
  for (const list of [titles.slice(0, 50), titles.slice(50, 100), more.slice(0, 50)]) {
    if (!list.length) continue;
    c = await commons({ titles: list.join("|"), prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: 500, iiextmetadatafilter: "LicenseShortName|Artist|Assessments" });
    infos.push(...Object.values(c.data?.query?.pages || {}).sort((a, b) => list.indexOf(a.title) - list.indexOf(b.title)));
  }
  if (c.why) problems.add(`Wikimedia Commons: ${c.why}`);
  const star = (p) => /quality|featured/i.test(p.imageinfo?.[0]?.extmetadata?.Assessments?.value || "") || best.includes(p.title);
  const add = (p) => {
    const i = p.imageinfo?.[0]; if (!i || !/jpeg|png|webp/.test(i.mime)) return false;
    return keep({ q, source: "commons", star: star(p), file: p.title, title: text(p.title.replace(/^File:|\.\w+$/g, "")), w: i.width, h: i.height, license: text(i.extmetadata?.LicenseShortName?.value), author: text(i.extmetadata?.Artist?.value).slice(0, 80), thumb: i.thumburl, full: i.url, page: i.descriptionurl });
  };
  // Half the sheet: starred photos that match the whole search, then the starred lists. The rest: what the search found.
  const asked = infos.filter((p) => titles.includes(p.title)), listed = infos.filter((p) => !titles.includes(p.title));
  for (const p of [...asked.filter(star), ...listed]) if (count < n / 2 && add(p)) count++;
  for (const p of asked.filter((p) => !star(p))) if (count < n * 0.75 && add(p)) count++;
  const wp = await ask(`https://wordpress.org/photos/wp-json/wp/v2/photos?search=${encodeURIComponent(q)}&per_page=20&orderby=relevance&_embed=wp:featuredmedia,author`);
  if (wp.why) problems.add(`WordPress Photo Directory: ${wp.why}`);
  for (const p of Array.isArray(wp.data) ? wp.data : []) {
    const m = p._embedded?.["wp:featuredmedia"]?.[0], d = m?.media_details, said = text(p.content?.rendered);
    if (count >= n || !d || !q.toLowerCase().split(/\s+/).every((w) => said.toLowerCase().split(/[^\p{L}\p{N}]+/u).some((x) => x === w || x === `${w}s` || `${x}s` === w))) continue;
    const big = Object.values(d.sizes || {}).filter((x) => x.width >= width).sort((a, b) => a.width - b.width)[0];
    if (keep({ q, source: "wordpress", title: said || "photo", w: d.width, h: d.height, license: "CC0", author: text(p._embedded?.author?.[0]?.name), thumb: d.sizes?.medium_large?.source_url || m.source_url, full: big?.source_url || m.source_url, page: p.link })) count++;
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
// Three at a time: the most Wikimedia accepts.
const queue = [...found];
await Promise.all([1, 2, 3].map(async () => { for (let p; (p = queue.shift());) { const r = await ask(p.thumb, true); if (r.data) { p.local = path.join(thumbs, `${p.id}.jpg`); fs.writeFileSync(p.local, r.data); } } }));
fs.writeFileSync(listFile, JSON.stringify(found, null, 1));
for (const p of found) console.log(`${String(p.id).padStart(3)}  ${p.w}×${p.h}  ${p.license}  ${p.star ? "★ " : ""}${p.title.slice(0, 70)}${p.local ? "" : "  (preview not loaded)"}`);

let pw = null;
const roots = [path.join(process.cwd(), "noop.js")];
try { roots.push(path.join(execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(), "noop.js")); } catch {}
for (const r of roots) { try { pw = createRequire(r)("playwright"); break; } catch {} }
let browser = null;
if (pw) for (const o of [{}, { channel: "chrome" }, { channel: "msedge" }]) { try { browser = await pw.chromium.launch(o); break; } catch {} }
if (!browser) { console.log(`\nNo browser for the sheet: open the files in ${thumbs}`); process.exit(0); }
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await page.setContent(`<style>body{margin:12px;background:#777;font:600 20px system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}figure{margin:0;position:relative;height:240px;background:#555}img{width:100%;height:100%;object-fit:contain}b{position:absolute;left:0;top:0;background:#111;color:#fff;padding:4px 10px}</style>${found.filter((p) => p.local).map((p) => `<figure><img src="data:image;base64,${fs.readFileSync(p.local).toString("base64")}"><b>${p.id}${p.star ? " ★" : ""}</b></figure>`).join("")}`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(out, "sheet.png"), fullPage: true });
  console.log(`\n${path.join(out, "sheet.png")}: open it, then --get <numbers> --to <images folder>`);
} finally { await browser.close(); }
