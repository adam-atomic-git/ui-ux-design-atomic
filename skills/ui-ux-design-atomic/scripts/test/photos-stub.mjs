// Fake photo services, so photos.sh runs offline. MODE=busy: both refuse. MODE=category: only the category search answers.
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const json = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", ...headers } });
const info = (title, license, w = 2000, h = 1500, mime = "image/jpeg") => ({ title, imageinfo: [{ mime, width: w, height: h, url: "https://x/full.jpg", thumburl: "https://x/thumb.jpg", descriptionurl: `https://page/${title}`, extmetadata: { LicenseShortName: { value: license }, Artist: { value: "<b>Ann &amp; Co</b>" } } }] });
const pages = [info("File:Free one.jpg", "CC BY 4.0"), info("File:No commercial.jpg", "CC BY-NC 4.0"), info("File:All rights.jpg", "Fair use"), info("File:Tiny.jpg", "CC0", 300, 200), info("File:Strip.jpg", "CC0", 9000, 900), info("File:Public.jpg", "Public domain"), info("File:Doc.pdf", "CC0", 2000, 2000, "application/pdf")];
const wpPhoto = (said, link) => ({ link, content: { rendered: `<p>${said}</p>` }, _embedded: { author: [{ name: "Wim" }], "wp:featuredmedia": [{ source_url: "https://x/wp.jpg", media_details: { width: 3000, height: 2000, sizes: {} } }] } });
globalThis.fetch = async (u, o) => {
  u = String(u);
  // The contact page goes to Wikimedia, and to nobody else.
  if (/github\.com/.test(o?.headers?.["User-Agent"] || "") !== u.startsWith("https://commons.wikimedia.org/")) { console.log("CONTACT LEAK", u); }
  if (process.env.MODE === "star") {
    if (u.includes("allcategories")) return json({ query: { allcategories: u.includes("Quality") && u.includes("cat&") ? [{ "*": "Quality images of cathedrals", files: 90 }, { "*": "Quality images of cats", files: 9 }] : [] } });
    if (u.includes("categorymembers")) return json({ query: { categorymembers: u.includes("cats") ? [{ title: "File:Public.jpg" }] : u.includes("cathedrals") ? [{ title: "File:WRONG LIST.jpg" }] : [] } });
    if (u.includes("wordpress.org")) return json([wpPhoto("An intricate chapel", "https://wp/1"), wpPhoto("Two cats asleep", "https://wp/2")]);
  }
  if (process.env.MODE === "busy") return json({}, 429, { "retry-after": "600" });
  if (process.env.MODE === "category") {
    if (u.includes("rest.php")) return json({ "error-keys": ["cirrussearch-too-busy-error"] }, 500);
    if (u.includes("list=search")) return json({ query: { search: [{ title: "Category:Clay" }] } });
    if (u.includes("categorymembers")) return json({ query: { categorymembers: pages.map((p) => ({ title: p.title })) } });
  }
  if (u.includes("rest.php")) return json({ pages: pages.map((p) => ({ title: p.title })) });
  if (u.includes("api.php")) return json({ query: { pages: Object.fromEntries(pages.map((p, i) => [i, p])) } });
  if (u.includes("wordpress.org")) return json([]);
  if (u.includes("openverse")) return json({ results: [] });
  return new Response(png, { headers: { "content-type": "image/png" } });
};
