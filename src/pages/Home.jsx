import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import GUIDES from "../guides.js";

const SERVICES = [
  { icon: "code", title: "Websites", desc: "Fast, secure sites that are easy to find on Google." },
  { icon: "mobile", title: "Mobile apps", desc: "Android and iPhone apps, published for you." },
  { icon: "robot", title: "AI tools", desc: "Chatbots and automation that save hours." },
  { icon: "monitor", title: "Custom software", desc: "Portals and SaaS built around how you work." },
];

const APPS = [
  { folder: "mhare-ai", name: "Mhare AI", sub: "Shop Helper", desc: "AI replies, posters and bills for small shops." },
  { folder: "findresto", name: "FindResto™", sub: "Food Hygiene", desc: "Every place to eat nearby, with hygiene ratings." },
  { folder: "life-in-22-taps", name: "Life in 22 Taps", sub: "App Organiser", desc: "Every app on your phone in 22 simple tiles." },
];

const STEPS = [
  { n: "1", title: "Tell us your idea", desc: "A short message or call. No jargon." },
  { n: "2", title: "Get a clear quote", desc: "Price and timeline agreed before any work." },
  { n: "3", title: "We build and launch", desc: "Regular updates, then we stay to support you." },
];

export default function Home() {
  usePageMeta(null, "MYRVO® Technologies (pronounced as MEER-voh) builds business software, AI tools, web portals and mobile apps for growing businesses. Leamington Spa, UK.");
  return (
    <>
      {/* HERO: everything important fits on the first screen */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-text">
            <span className="eyebrow">Innovate. Build. Deliver.</span>
            <h1>
              Websites, apps and AI tools that <span className="accent">work as hard as you do</span>
            </h1>
            <p className="lead">
              MYRVO<sup className="tm">®</sup> Technologies is a UK studio that designs and builds
              software for growing businesses, from first idea to launch.
            </p>
            <div className="hero-cta">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Start a Project <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/products" className="btn btn-outline btn-lg">
                See our apps
              </Link>
            </div>
            <ul className="home-trust">
              <li><Icon name="check" size={16} /> 3 apps live on Google Play</li>
              <li><Icon name="check" size={16} /> UK registered company</li>
              <li><Icon name="check" size={16} /> Reply within 24 hours</li>
            </ul>
            <p className="pronounce-small">
              MYRVO pronounced as <strong>MEER-voh</strong>
            </p>
          </div>

          <div className="home-hero-visual" aria-hidden="true">
            <div className="hero-glow" />
            <div className="hero-phone">
              <img src="/home/mhare-ai-home.webp" alt="" width="560" height="1214" fetchpriority="high" />
            </div>
            {APPS.map((a, i) => (
              <div className={`hero-chip hero-chip-${i + 1}`} key={a.folder}>
                <img src={`/app-images/${a.folder}/icon.webp`} alt="" width="40" height="40" />
                <span>
                  <strong>{a.name}</strong>
                  <small>{a.sub}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="home-band reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Four things, done properly</h2>
          </div>
          <div className="home-tiles">
            {SERVICES.map((s) => (
              <Link to="/services" className="home-tile" key={s.title}>
                <div className="icon-tile">
                  <Icon name={s.icon} size={24} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF: OUR OWN APPS */}
      <section className="home-band home-band-dark reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Proof, not promises</span>
            <h2>We build and publish our own apps</h2>
          </div>
          <div className="home-apps">
            {APPS.map((a) => (
              <Link to="/products" className="home-app" key={a.folder}>
                <img src={`/app-images/${a.folder}/icon.webp`} alt={`${a.name} app icon`} width="64" height="64" loading="lazy" />
                <div>
                  <h3>{a.name}</h3>
                  <span className="home-app-sub">{a.sub}</span>
                  <p>{a.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-band reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Simple from the first message</h2>
          </div>
          <ol className="home-steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="home-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
          <p className="home-guides">
            Not sure yet? Read{" "}
            <Link to={`/guides/${GUIDES[0].slug}`}>what an app costs in the UK</Link> or{" "}
            <Link to={`/guides/${GUIDES[1].slug}`}>whether you need a website or an app</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner reveal">
        <div className="container">
          <div className="cta-card">
            <div>
              <h2>Let's build something great together</h2>
              <p>Tell us about your idea. We reply within 24 hours.</p>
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
