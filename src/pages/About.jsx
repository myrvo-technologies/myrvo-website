import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

const VALUES = [
  {
    icon: "lightbulb",
    title: "Plain and honest",
    desc: "Clear quotes, no jargon, and advice on what you actually need, even when that is less.",
  },
  {
    icon: "shield",
    title: "Built to last",
    desc: "Secure, reliable software that is easy to maintain long after launch.",
  },
  {
    icon: "users",
    title: "Partners, not vendors",
    desc: "You deal directly with the founder, from the first call to launch and beyond.",
  },
];

const FACTS = [
  { k: "2026", v: "Founded in Leamington Spa" },
  { k: "3", v: "Apps live on Google Play" },
  { k: "17034685", v: "UK company number" },
  { k: "MYRVO®", v: "Registered UK trade mark" },
];

export default function About() {
  usePageMeta("About", "About MYRVO® Technologies (pronounced as MEER-voh): a UK software studio in Leamington Spa, founded in 2026 by Hitesh Biyani, building AI, web and mobile products.");
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>A small studio that ships real products</h1>
          <p>
            MYRVO pronounced as <strong className="brand-text">MEER-voh</strong>. We help growing
            businesses turn ideas into software people enjoy using.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Founded to build, not just advise</h2>
            <p>
              MYRVO Technologies was founded in 2026 by Hitesh Biyani in Leamington Spa. We design,
              build and launch websites, apps and AI tools for growing businesses, end to end.
            </p>
            <p>
              We also build and publish our own apps, Mhare AI, FindResto and Life in 22 Taps, so
              the advice we give comes from shipping real products, not theory.
            </p>
            <Link to="/products" className="btn btn-outline">See our apps</Link>
          </div>
          <ul className="about-facts">
            {FACTS.map((f) => (
              <li key={f.v}>
                <strong>{f.k}</strong>
                <span>{f.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-muted reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How we work</span>
            <h2>What you can expect</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.title} style={{ background: "#ffffff" }}>
                <div className="icon-tile">
                  <Icon name={v.icon} size={22} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner reveal">
        <div className="container">
          <div className="cta-card">
            <div>
              <h2>Want to talk about your idea?</h2>
              <p>We reply within 24 hours, Monday to Friday.</p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
