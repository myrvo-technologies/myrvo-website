import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

// Four service groups, matching the Home page. Plain words, short lists.
const SERVICES = [
  {
    icon: "code",
    id: "websites",
    title: "Websites & portals",
    desc: "Fast, secure websites that are easy to find on Google, and portals where customers, members or staff sign in.",
    points: [
      "Business websites and landing pages",
      "Customer, member and staff portals",
      "Search-ready, accessible and quick to load",
      "Content, directory and listing platforms",
    ],
  },
  {
    icon: "mobile",
    id: "mobile-apps",
    title: "Mobile apps",
    desc: "Apps for Android and iPhone, from a first version to an app ready to grow, published to the stores for you.",
    points: [
      "One codebase for Android and iPhone, or fully native",
      "Google Play and App Store publishing",
      "Notifications, offline use and biometric lock",
      "Casual games and interactive apps",
    ],
  },
  {
    icon: "robot",
    id: "ai-automation",
    title: "AI & automation",
    desc: "AI that solves a real problem, and automation that removes the busywork your team repeats every week.",
    points: [
      "AI chatbots and assistants",
      "Connecting your data to AI models such as Gemini or GPT",
      "Automated emails, reports and workflows",
      "Admin tools and system integrations",
    ],
  },
  {
    icon: "monitor",
    id: "saas-design",
    title: "SaaS & design",
    desc: "Software products with sign-in, subscriptions and dashboards, designed to be clear and pleasant to use.",
    points: [
      "SaaS platforms with subscription billing",
      "Cloud hosting that grows with demand",
      "UI/UX design, prototypes and design systems",
      "Brand and visual identity",
    ],
  },
];

export default function Services() {
  usePageMeta("Services", "Websites and portals, Android and iPhone apps, AI and automation, SaaS platforms and UI/UX design from MYRVO® Technologies, a UK studio.");
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>What we build</h1>
          <p>Four things, done properly, from first idea to launch and beyond.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="sr-only">Our services</h2>
          <div className="service-detail-grid services-4">
            {SERVICES.map((s) => (
              <div className="service-detail" id={s.id} key={s.title}>
                <div className="icon-tile">
                  <Icon name={s.icon} size={24} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={18} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner reveal">
        <div className="container">
          <div className="cta-card">
            <div>
              <h2>Ready to start a project?</h2>
              <p>
                Tell us your idea and we reply within 24 hours. Questions first? Read the{" "}
                <Link to="/faq">FAQ</Link> or our <Link to="/guides">guides</Link>.
              </p>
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
