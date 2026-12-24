import { useEffect } from "react";

const SITE = "MYRVO® Technologies";

export function pageTitle(title) {
  return title ? `${title} | ${SITE}` : `${SITE} — AI, SaaS and app engineering studio`;
}

// Sets the browser tab title and the meta description for each page.
// During the build-time prerender there is no browser, so the values are
// recorded for scripts/prerender.mjs to write into each page's HTML.
export default function usePageMeta(title, description) {
  if (typeof window === "undefined") {
    globalThis.__PAGE_META__ = { title: pageTitle(title), description };
  }
  useEffect(() => {
    document.title = pageTitle(title);
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}
