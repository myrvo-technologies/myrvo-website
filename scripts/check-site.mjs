// Runs at the end of every build (npm run build). If anything below is wrong,
// the build fails, so Vercel keeps the last good version live and shows the
// reason in the build log.
//   1. Every internal link on every page goes to a page that exists.
//   2. Every page has a title (max 70 characters, Bing's limit) and a
//      description (25 to 160 characters).
//   3. All structured data (JSON-LD) is valid JSON.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const problems = [];

const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html") && f !== "app-shell.html") pages.push(p);
  }
})(dist);

const exists = (href) => {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "" || clean === "/") return fs.existsSync(path.join(dist, "index.html"));
  const p = clean.replace(/\/$/, "");
  return [p, `${p}.html`, `${p}/index.html`].some((c) => fs.existsSync(path.join(dist, c)));
};
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

for (const file of pages) {
  const name = "/" + path.relative(dist, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  for (const [, href] of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    if (href.startsWith("/") && !href.startsWith("//") && !exists(href)) problems.push(`${name}: broken link ${href}`);
  }

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!title) problems.push(`${name}: missing <title>`);
  else if (title.length > 70) problems.push(`${name}: title is ${title.length} characters (max 70): ${title}`);
  if (desc.length < 25 || desc.length > 160) problems.push(`${name}: description is ${desc.length} characters (needs 25 to 160)`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { problems.push(`${name}: invalid JSON-LD (${e.message})`); }
  }
}

if (problems.length) {
  console.error(`\nSite check failed (${problems.length}):\n - ` + problems.join("\n - ") + "\n");
  process.exit(1);
}
console.log(`Site check passed: ${pages.length} pages, links, titles, descriptions and structured data OK.`);
