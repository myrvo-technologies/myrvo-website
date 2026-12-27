import { Link, useLocation } from "react-router-dom";

// Always-visible "Start a Project" bar on phones, so the next step is one tap
// away on every page. Hidden on the Contact page and on desktop (see styles.css).
export default function MobileCta() {
  const { pathname } = useLocation();
  if (pathname === "/contact" || pathname === "/login" || pathname === "/signup" || pathname.startsWith("/dashboard")) return null;
  return (
    <div className="mobile-cta">
      <Link to="/contact" className="btn btn-primary btn-full">
        Start a Project
      </Link>
    </div>
  );
}
