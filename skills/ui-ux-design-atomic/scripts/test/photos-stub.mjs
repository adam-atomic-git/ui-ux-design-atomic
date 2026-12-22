// Fake photo services, so photos.sh runs offline. MODE=busy: both refuse. MODE=category: only the category search answers.
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const json = (o, status = 200, headers = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", ...headers } });
const info = (title, license, w = 2000, h = 1500, mime = "image/jpeg") => ({ title, imageinfo: [{ mime, width: w, height: h, url: "https://x/full.jpg", thumburl: "https://x/thumb.jpg", descriptionurl: `https://page/${title}`, extmetadata: { LicenseShortName: { value: license }, Artist: { value: "<b>Ann &amp; Co</b>" } } }] });
const pages = [info("File:Free one.jpg", "CC BY 4.0"), info("File:No commercial.jpg", "CC BY-NC 4.0"), info("File:All rights.jpg", "Fair use"), info("File:Tiny.jpg", "CC0", 300, 200), info("File:Strip.jpg", "CC0", 9000, 900), info("File:Public.jpg", "Public domain"), info("File:Doc.pdf", "CC0", 2000, 2000, "application/pdf")];
globalThis.fetch = async (u) => {
  u = String(u);
  if (process.env.MODE === "busy") return json({}, 429, { "retry-after": "600" });
  if (process.env.MODE === "category") {
    if (u.includes("rest.php")) return json({ "error-keys": ["cirrussearch-too-busy-error"] }, 500);
    if (u.includes("list=search")) return json({ query: { search: [{ title: "Category:Clay" }] } });
    if (u.includes("categorymembers")) return json({ query: { categorymembers: pages.map((p) => ({ title: p.title })) } });
  }
  if (u.includes("rest.php")) return json({ pages: pages.map((p) => ({ title: p.title })) });
  if (u.includes("api.php")) return json({ query: { pages: Object.fromEntries(pages.map((p, i) => [i, p])) } });
  if (u.includes("openverse")) return json({ results: [] });
  return new Response(png, { headers: { "content-type": "image/png" } });
};
