import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Gently fades sections marked "reveal" in as they scroll into view.
// Content is fully visible without JavaScript and for people who prefer
// reduced motion; the effect only switches on once this runs in a browser.
export default function Reveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = [...document.querySelectorAll(".reveal:not(.is-in)")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
      else {
        el.classList.add("will-reveal");
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
