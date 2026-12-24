import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

const SERVICES = [
  {
    icon: "code",
    title: "Web Development",
    desc: "Modern, fast, secure websites built with the latest frameworks. We deliver pixel-perfect designs that convert visitors into customers.",
    points: ["Built with React and modern frameworks", "SEO-ready and accessible by default", "Performance-optimised builds"],
  },
  {
    icon: "layout",
    title: "Web Portals & Platforms",
    desc: "Online portals that bring your content, services and people together in one place — for customers, members or your own team.",
    points: ["Customer, client and member portals", "Content, directory and listing platforms", "Secure sign-in with role-based access"],
  },
  {
    icon: "mobile",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps for iOS and Android. From a first version to an app that is ready to grow.",
    points: ["Cross-platform builds with React Native", "App Store and Play Store publishing", "Push notifications and offline support"],
  },
  {
    icon: "brain",
    title: "AI Systems",
    desc: "Custom AI integrations, chatbots, and automation tools that genuinely solve business problems — not buzzword-driven.",
    points: ["LLM integrations and RAG pipelines", "AI chatbots and copilots", "Workflow automation"],
  },
  {
    icon: "cloud",
    title: "Cloud SaaS",
    desc: "SaaS platforms with sign-in, subscriptions and dashboards planned in from day one, so they can grow with your customers.",
    points: ["Multi-tenant architecture", "Subscription billing integration", "Cloud hosting that scales with demand"],
  },
  {
    icon: "palette",
    title: "UI/UX Design",
    desc: "Beautiful, usable interfaces. From wireframes to design systems, we craft experiences that feel intentional.",
    points: ["Design systems in Figma", "User research and prototyping", "Brand and visual identity"],
  },
  {
    icon: "robot",
    title: "Automation Tools",
    desc: "Custom automation to remove busywork — internal tools, integrations, and pipelines that save hours every week.",
    points: ["Internal admin panels", "API integrations and webhooks", "Scheduled jobs and reporting"],
  },
  {
    icon: "gamepad",
    title: "Interactive & Entertainment Apps",
    desc: "Casual games and interactive experiences for web and mobile — built with the same engineering standards as our business software.",
    points: ["Browser and mobile casual games", "Interactive web experiences", "Gamified features for existing apps"],
  },
];

// Some icons in the array above use names not yet in our Icon set ("brain")
// We'll fall back to existing icons. Map non-existent ones to safe alternatives:
const ICON_FALLBACK = { brain: "robot" };

function safeIcon(name) {
  return ICON_FALLBACK[name] || name;
}

export default function Services() {
  usePageMeta("Services", "Web development, web portals, mobile apps, AI systems, SaaS platforms, UI/UX design, automation and interactive apps from MYRVO® Technologies.");
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">What we offer</span>
          <h1>Services built for shipping</h1>
          <p>
            From web, mobile and portals to AI, SaaS and interactive apps — every
            service ships with the same standard of craft, security, and
            reliability.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="sr-only">Our services</h2>
          <div className="service-detail-grid">
            {SERVICES.map((s) => (
              <div className="service-detail" key={s.title}>
                <div className="icon-tile">
                  <Icon name={safeIcon(s.icon)} size={24} />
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

      <section className="cta-banner">
        <div className="container">
          <div className="cta-card">
            <div>
              <h2>Ready to start a project?</h2>
              <p>Tell us about your idea — we usually respond within a day.</p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
