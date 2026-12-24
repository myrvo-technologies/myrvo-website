// Runs after `vite build`. Writes one HTML file per public page into dist/,
// with the page's real content, title, description and canonical link.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE = "https://myrvo.tech";

// Public pages only. Login, signup and dashboard stay as the plain app.
const ROUTES = ["/", "/about", "/services", "/careers", "/products", "/contact", "/privacy", "/terms", "/cookies"];

const { render } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// Plain app shell for login, signup, dashboard and unknown links (see vercel.json).
fs.writeFileSync(path.join(dist, "app-shell.html"), template);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const route of ROUTES) {
  const { html, meta } = render(route);
  const url = SITE + (route === "/" ? "/" : route);
  let page = template.replace(/\s*<noscript>[\s\S]*?<\/noscript>/, "").replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (meta?.title) {
    page = page
      .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(meta.title)}"`)
      .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(meta.title)}"`);
  }
  if (meta?.description) {
    page = page
      .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(meta.description)}"`)
      .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(meta.description)}"`)
      .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${esc(meta.description)}"`);
  }
  page = page
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace("</head>", `  <link rel="canonical" href="${url}" />\n  </head>`);
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page);
  console.log(`prerendered ${route} -> dist/${file}`);
}

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
