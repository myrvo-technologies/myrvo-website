// Used only at build time by scripts/prerender.mjs to turn each page into
// ready-made HTML, so search engines and AI crawlers can read it without
// running JavaScript. Visitors still get the normal React app.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export function render(url) {
  globalThis.__PAGE_META__ = null;
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  return { html, meta: globalThis.__PAGE_META__ };
}
