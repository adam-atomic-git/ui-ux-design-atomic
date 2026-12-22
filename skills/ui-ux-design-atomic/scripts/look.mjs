#!/usr/bin/env node
// ui-ux-design-atomic look: opens a page in a real browser, takes screenshots, walks it with the keyboard and the mouse.
// Usage: node look.mjs <url or .html file...> --out <folder> [--widths 1440,768,390,320] [--theme light|dark|both]
//                      [--section "<css selector>"] [--no-states] [--max 40] [--strict]
//   <folder>/<page>-<width>[-dark].png   full page at each width, lazy images loaded, animations finished
//   <folder>/<page>-states[-dark].png    one sheet: each control at rest, under the mouse, with keyboard focus (widest size)
//   <folder>/<page>-states-<width>.png   same on the narrowest phone width, keyboard only
//   --section   screenshot of the window scrolled to that element, instead of the full page
//   --no-states screenshots only
//   --max       controls tested per page (default 40)
//   --strict    exit 1 when a defect is found. Default: report only, exit 0. Exit 2: the page could not be checked.
// Defects: page wider than the window, control the Tab key never reaches, focus that shows nothing, keyboard trap,
//          element with an onclick attribute that is not a button or a link (listeners added in JS: only the hand cursor shows, as a note).
// Notes (you decide): no change under the mouse, control covered by something else, hand cursor on plain text.
// Limits: it sees that focus or hover changes something, not that the change is strong enough: look at the sheet.
//         Controls inside closed menus, iframes and shadow roots are not tested. A canvas that never stops moving hides a missing focus.
// Needs Playwright: npm i -D playwright && npx playwright install chromium
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const argv = process.argv.slice(2);
const targets = [];
let out = null, widths = [1440, 768, 390, 320], theme = "light", section = null, states = true, max = 40, strict = false;
const stop = (m) => { console.error(m); process.exit(2); };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--out") out = argv[++i];
  else if (a === "--widths") widths = String(argv[++i]).split(",").map(Number).filter((w) => w > 0);
  else if (a === "--theme") theme = argv[++i];
  else if (a === "--section") section = argv[++i];
  else if (a === "--no-states") states = false;
  else if (a === "--max") max = +argv[++i] || max;
  else if (a === "--strict") strict = true;
  else if (a === "--help" || a === "-h") { console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1).join("\n").split(/\n(?!\/\/)/)[0].replace(/^\/\/ ?/gm, "")); process.exit(0); }
  else if (/^(https?|file):\/\//.test(a)) targets.push(a);
  else if (fs.existsSync(a) && fs.statSync(a).isFile()) targets.push(pathToFileURL(path.resolve(a)).href);
  else stop(`Not a URL, a file or an option: ${a}`);
}
if (!targets.length || !out || !widths.length) stop('Usage: node look.mjs <url or .html file...> --out <folder> [--theme light|dark|both] [--section "<selector>"]');
if (!["light", "dark", "both"].includes(theme)) stop("--theme takes light, dark or both.");
const themes = theme === "both" ? ["light", "dark"] : [theme];
const nameOf = (u) => { const x = new URL(u); const p = x.protocol === "file:" ? path.basename(x.pathname).replace(/\.html?$/, "") : x.pathname + x.search; return (p.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "") || "home").toLowerCase(); };
const names = targets.map(nameOf);
const dup = names.find((n, i) => names.indexOf(n) !== i);
if (dup) stop(`Two pages give the same name "${dup}": run them into different folders.`);

function loadPlaywright() {
  const roots = [path.join(process.cwd(), "noop.js")];
  try { roots.push(path.join(execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(), "noop.js")); } catch {}
  for (const r of roots) { try { return createRequire(r)("playwright"); } catch {} }
  return null;
}
const pw = loadPlaywright();
if (!pw) stop("Playwright not found. Install: npm i -D playwright && npx playwright install chromium");
let browser = null;
for (const o of [{}, { channel: "chrome" }, { channel: "msedge" }]) { try { browser = await pw.chromium.launch(o); break; } catch {} }
if (!browser) stop("No browser. Run: npx playwright install chromium");
fs.mkdirSync(out, { recursive: true });

// Durations at zero rather than animations off: an entrance that starts invisible still reaches its end.
const SETTLE = "*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}";
const CONTROLS = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex],[role=button],[role=link],[role=tab],[role=switch],[role=checkbox],[role=menuitem],[contenteditable=true]';

const defects = [], notes = [];
async function open(ctx, url) {
  const page = await ctx.newPage();
  const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {}); // a page that never stops loading is still checked
  if (res && res.status() >= 400) throw new Error(`${url}: HTTP ${res.status()}`);
  await page.addStyleTag({ content: SETTLE });
  await page.evaluate(async () => { for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 16000); y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); await document.fonts.ready; });
  await page.waitForTimeout(400);
  return page;
}

async function walk(page, where, sheet, mouse = true) {
  // Number every visible control, and spot clickable things that are not controls.
  const { list, fake, total } = await page.evaluate(([sel, max]) => {
    const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 1 && e.getBoundingClientRect().height > 1 && !e.closest("[inert],[aria-hidden=true]");
    const label = (e) => { const t = (e.getAttribute("aria-label") || e.innerText || e.getAttribute("placeholder") || e.getAttribute("name") || e.querySelector("img[alt]")?.alt || "").trim().replace(/\s+/g, " ").slice(0, 32); return `${e.tagName.toLowerCase()} "${t}"`; };
    const all = [...document.querySelectorAll(sel)].filter((e) => seen(e) && !e.matches(":disabled"));
    all.forEach((e, i) => e.setAttribute("data-look", i));
    // Reached by arrow keys, not by Tab, by design: unchecked radios, roving tabs, menu items and options.
    const byTab = (e) => {
      if (e.type === "radio") return e.checked || ![...document.querySelectorAll('input[type=radio]')].some((r) => r.name === e.name && r.form === e.form && r.checked);
      if (/^(tab|menuitem|option|radio|treeitem|gridcell)$/.test(e.getAttribute("role") || "") && e.tabIndex < 0) return false;
      return !(e.tabIndex < 0 && !e.matches("a[href],button,input,select,textarea,summary,[role]"));
    };
    const list = all.map((e, i) => ({ i, label: label(e), byTab: byTab(e), group: e.type === "radio" ? `radio ${e.name}` : null, href: e.tagName === "A" ? e.href : null }));
    const real = (e) => e.matches(sel) && !(e.tabIndex < 0 && !e.matches("a,button,input,select,textarea,summary,[role]"));
    const inReal = (e) => { for (let p = e; p && p !== document.body; p = p.parentElement) if (real(p) || p.tagName === "LABEL") return true; return false; };
    const pointer = (e) => getComputedStyle(e).cursor === "pointer" && getComputedStyle(e.parentElement).cursor !== "pointer";
    // "!" = defect. A clickable card that holds a real link still works with the keyboard: a note.
    const fake = [...document.querySelectorAll("body *")].filter((e) => seen(e) && !inReal(e) && (e.hasAttribute("onclick") || (pointer(e) && !e.querySelector(sel)))).map((e) => (e.hasAttribute("onclick") && !e.querySelector(sel) ? "!" : "?") + label(e));
    return { list: list.slice(0, max), fake: [...new Set(fake)].slice(0, 10), total: all.length };
  }, [CONTROLS, max]);
  for (const f of fake) f[0] === "!" ? defects.push(`${where}: clickable but not a button or a link: ${f.slice(1)}`) : notes.push(`${where}: clickable or hand cursor, but not a button or a link: ${f.slice(1)}`);
  if (total > max) notes.push(`${where}: ${total} controls, the first ${max} tested (--max ${total} for all)`);
  const known = new Map(list.map((c) => [String(c.i), c]));
  const vp = page.viewportSize();
  const clipOf = (id) => page.evaluate(([id, vw, vh]) => {
    const e = document.querySelector(`[data-look="${id}"]`); if (!e) return null;
    const r = e.getBoundingClientRect(), m = 10;
    const x = Math.max(0, r.left - m), y = Math.max(0, r.top - m);
    const width = Math.min(vw, r.right + m) - x, height = Math.min(vh, r.bottom + m) - y;
    return width > 1 && height > 1 ? { x, y, width, height } : null;
  }, [id, vp.width, vp.height]);
  const shot = (clip) => page.screenshot({ clip });
  const pics = new Map(list.map((c) => [c.i, { label: c.label }]));

  // Keyboard: Tab from the top. Focused shot, then the same spot without focus: identical pixels = invisible focus.
  // Start from the very top, even if the page put the focus in a field.
  await page.mouse.move(0, 0);
  await page.evaluate(() => { const s = document.createElement("span"); s.tabIndex = -1; document.body.prepend(s); s.focus({ preventScroll: true }); s.remove(); scrollTo(0, 0); });
  const reached = new Set(), groups = new Set();
  let same = 0, last = null;
  for (let n = 0; n < total + 300; n++) {
    await page.keyboard.press("Tab");
    const id = await page.evaluate(() => { const a = document.activeElement; if (!a || a === document.body || a === document.documentElement) return null; if (a.tagName === "IFRAME") return "iframe"; if (!a.hasAttribute("data-look")) a.setAttribute("data-look", "x" + Math.random().toString(36).slice(2)); a.scrollIntoView({ block: "center", inline: "nearest" }); return a.getAttribute("data-look"); });
    if (id === null) { if (reached.size) break; continue; }
    if (id === "iframe") continue;
    if (id === last) { const many = await page.evaluate(() => { const a = document.activeElement; return a.shadowRoot ? 60 : a.matches("input[type=date],input[type=time],input[type=datetime-local],input[type=month],input[type=week],audio,video") || a.tagName.includes("-") ? 15 : 2; }); // several stops inside one control
      if (++same >= many) { defects.push(`${where}: keyboard trap, Tab stays on ${known.get(id)?.label || "a control"}`); break; } continue; }
    if (reached.has(id)) break;
    same = 0; last = id; reached.add(id);
    const c = known.get(id);
    if (c?.group) groups.add(c.group);
    // Focus can reveal a control (skip link): it has no number but still needs a visible focus.
    const name = c?.label || await page.evaluate(() => { const a = document.activeElement; return `${a.tagName.toLowerCase()} "${(a.getAttribute("aria-label") || a.labels?.[0]?.innerText || a.innerText || a.name || a.id || "").trim().slice(0, 32)}"`; });
    const again = () => page.evaluate((id) => document.querySelector(`[data-look="${id}"]`)?.focus({ preventScroll: true }), id);
    const clip = await clipOf(id);
    const on = clip && await shot(clip);
    await page.evaluate(() => document.activeElement.blur());
    const off = clip && await shot(clip);
    if (!clip || on.equals(off)) {
      // The ring may be drawn elsewhere (label of a hidden checkbox): compare the whole window before saying anything.
      const far = await page.screenshot(); await again();
      if (far.equals(await page.screenshot())) defects.push(`${where}: ${clip ? "focus shows nothing on" : "focus goes to something off screen:"} ${name}`);
    }
    if (c && clip) { pics.get(c.i).focus = on; pics.get(c.i).rest = off; }
    // Focus again where it was, so the next Tab goes on from here even if blur moved it.
    await page.evaluate((id) => document.querySelector(`[data-look="${id}"]`)?.focus({ preventScroll: true }), id);
  }
  // A second link to a place Tab already reaches (picture beside its title) may stay out of the Tab order.
  const hrefs = new Set(list.filter((c) => c.href && reached.has(String(c.i))).map((c) => c.href));
  for (const c of list) if (c.byTab && !hrefs.has(c.href) && !reached.has(String(c.i)) && !(c.group && groups.has(c.group))) defects.push(`${where}: Tab never reaches ${c.label}`);
  await page.evaluate(() => document.activeElement?.blur());

  // Mouse.
  if (mouse) for (const c of list) {
    await page.mouse.move(0, 0);
    const box = await page.evaluate((id) => { const e = document.querySelector(`[data-look="${id}"]`); if (!e || !e.checkVisibility()) return null; e.scrollIntoView({ block: "center", inline: "nearest" }); const r = e.getClientRects()[0]; if (!r) return null; const x = r.left + r.width / 2, y = r.top + r.height / 2; const top = document.elementFromPoint(x, y); return { x, y, free: !!top && (e === top || e.contains(top) || !!top.closest("label")?.contains(e) || top.contains(e) && top.tagName === "LABEL") }; }, c.i);
    if (!box) continue;
    if (!box.free) { if (!pics.get(c.i).focus) notes.push(`${where}: covered by something else, or off screen: ${c.label}`); continue; }
    const clip = await clipOf(c.i); if (!clip) continue;
    const rest = await shot(clip);
    await page.mouse.move(box.x, box.y);
    const hover = await shot(clip);
    const p = pics.get(c.i); p.rest = rest; p.hover = hover;
    const typed = /^(input|select|textarea)/.test(c.label);
    if (!typed && rest.equals(hover)) notes.push(`${where}: nothing changes under the mouse on ${c.label}`);
  }

  // One sheet to look at.
  const rows = [...pics.values()].filter((p) => p.rest || p.focus);
  if (!rows.length) return null;
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const img = (b) => (b ? `<img src="data:image/png;base64,${b.toString("base64")}">` : "<i>not seen</i>");
  const s = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  await s.setContent(`<style>body{font:14px system-ui;margin:16px;background:#808080}table{border-spacing:0 8px;width:100%}td,th{text-align:left;padding:8px;vertical-align:middle;color:#111;background:#e8e8e8;width:27%}td:first-child,th:first-child{width:19%}img{max-width:100%;max-height:260px;display:block}</style><table><tr><th>control</th><th>rest</th><th>mouse over</th><th>keyboard focus</th></tr>${rows.map((p) => `<tr><td>${esc(p.label)}</td><td>${img(p.rest)}</td><td>${img(p.hover)}</td><td>${img(p.focus)}</td></tr>`).join("")}</table>`);
  await s.screenshot({ path: sheet, fullPage: true });
  await s.close();
  return { count: rows.length, reached: reached.size };
}

try {
  for (const [t, url] of targets.entries()) for (const th of themes) {
    const tag = th === "dark" ? "-dark" : "";
    for (const w of widths) {
      const phone = w < 600;
      const ctx = await browser.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: th, reducedMotion: "reduce", bypassCSP: true });
      const page = await open(ctx, url);
      const wide = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth, sw = document.documentElement.scrollWidth;
        if (sw <= vw && innerWidth <= screen.width) return null;
        const limit = Math.min(vw, screen.width);
        const cut = (e) => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") return true; return false; }; // inside a carousel: not the culprit
        const e = [...document.querySelectorAll("body *")].filter((e) => !cut(e) && e.getBoundingClientRect().right > limit + 1).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0];
        return { by: Math.round(Math.max(sw, innerWidth) - limit), who: e ? e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (e.classList.length ? "." + [...e.classList].join(".") : "") : "?" };
      });
      if (wide) defects.push(`${names[t]}-${w}${tag}: page ${wide.by}px wider than the window, widest: ${wide.who}`);
      const file = path.join(out, `${names[t]}-${w}${tag}.png`);
      if (section) {
        const el = page.locator(section).first();
        if (!(await el.count())) throw new Error(`--section: nothing matches ${section} on ${url}`);
        await el.evaluate((e) => e.scrollIntoView({ block: "start" }));
        await page.waitForTimeout(200);
        await page.screenshot({ path: file });
      } else {
        // App layout: the page is one window tall and a panel scrolls inside. A taller window shows it all.
        const more = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll("body, body *")].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > innerHeight * 0.5 && e.clientWidth > innerWidth * 0.5).map((e) => e.scrollHeight - e.clientHeight)));
        if (more > 20) { await page.setViewportSize({ width: w, height: Math.min(16000, (phone ? 844 : 900) + more) }); await page.waitForTimeout(300); }
        const h = await page.evaluate(() => Math.min(16000, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)));
        await page.screenshot({ path: file, fullPage: true, clip: { x: 0, y: 0, width: w, height: h } });
      }
      console.log(file);
      await ctx.close();
    }
    // Controls on the widest screen, then on the narrowest phone (its menu button exists only there).
    const big = Math.max(...widths), small = Math.min(...widths);
    if (states) for (const w of small < 600 && small !== big ? [big, small] : [big]) {
      const extra = w !== big;
      const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, colorScheme: th, reducedMotion: "reduce", bypassCSP: true });
      const page = await open(ctx, url);
      const where = `${names[t]}${tag}`, sheet = path.join(out, `${names[t]}-states${extra ? "-" + w : ""}${tag}.png`);
      const from = defects.length;
      const r = await walk(page, extra ? `${where} at ${w}px` : where, sheet, w >= 600);
      if (extra) { // say once what both sizes share
        const known = new Set(defects.slice(0, from).map((d) => d.replace(/^[^:]*: /, "")));
        const fresh = defects.splice(from).filter((d) => !known.has(d.replace(/^[^:]*: /, "")));
        defects.push(...fresh);
      }
      console.log(r ? `${sheet} (${r.count} controls, ${r.reached} reached with Tab)` : `${where}: no control to test at ${w}px`);
      await ctx.close();
    }
  }
  const show = (title, l) => { if (l.length) console.log(`\n${title} (${l.length})\n` + l.map((x) => "  " + x).join("\n")); };
  show("Defects", defects); show("Notes", notes);
  if (!defects.length) console.log("\nNo defect found. Now look at the images: they decide.");
  process.exitCode = strict && defects.length ? 1 : 0;
} catch (e) {
  console.error(e.message.split("\n")[0]);
  process.exitCode = 2;
} finally {
  await browser.close();
}
