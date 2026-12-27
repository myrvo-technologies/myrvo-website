import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import InstallApp from "./InstallApp.jsx";
import SOCIALS from "../socials.js";
import REVIEW_SITES from "../reviews.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="nowrap">myrvo<sup className="tm">®</sup> technologies</span>
            </div>
            <p className="footer-say">MYRVO pronounced as MEER-voh</p>
            <p className="footer-tagline">
              AI, SaaS and app engineering studio for growing businesses. We
              build business software, AI tools, web portals and mobile apps.
            </p>
            <InstallApp />
          </div>

          <div className="footer-col">
            <h2 className="as-h4">Quick Links</h2>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/products">Our Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/guides">Guides</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="as-h4">Our Apps</h2>
            <ul>
              <li><a href="https://lifein22taps.com/">Life in 22 Taps</a></li>
              <li><a href="https://findresto.app/">FindResto</a></li>
              <li><a href="https://mhareai.com/">Mhare AI</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="as-h4">Legal</h2>
            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/cookies">Cookie Policy</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="as-h4">Follow Us</h2>
            <div className="socials">
              {SOCIALS.filter((s) => s.live).map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  className="social"
                  aria-label={`Myrvo Technologies on ${s.name}`}
                  title={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
              <a href="mailto:info@myrvo.tech" className="social" aria-label="Email Myrvo Technologies">
                <Icon name="mail" size={18} />
              </a>
            </div>
            <p className="footer-reviews">
              Review us on{" "}
              {REVIEW_SITES.map((r, i) => (
                <span key={r.name}>
                  {i > 0 && " · "}
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.name}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <div>© {new Date().getFullYear()} Myrvo Technologies Ltd. All rights reserved.</div>
            <div style={{ marginTop: "6px", fontSize: "0.8125rem", color: "var(--text-soft)" }}>
              MYRVO® is a registered trade mark (UK00004341520).
            </div>
            <div style={{ marginTop: "4px", fontSize: "0.8125rem", color: "var(--text-soft)" }}>
              Registered in England &amp; Wales · Company No. 17034685 · Chandos Business Centre, 87A Warwick Street, Leamington Spa, Warwickshire, CV32 4RJ
            </div>
          </div>
          <span>Built with care in the UK.</span>
        </div>
      </div>
    </footer>
  );
}
