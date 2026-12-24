import { useEffect } from "react";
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


// Questions people ask Google and AI assistants. Shown on the page and
// added as FAQPage structured data, so the answers can appear in search.
const FAQS = [
  {
    q: "What does MYRVO Technologies do?",
    a: "MYRVO Technologies is a UK AI, SaaS and app engineering studio. We design and build websites, web portals, mobile apps for Android and iOS, AI chatbots and automation tools, cloud SaaS platforms and UI/UX designs for growing businesses.",
  },
  {
    q: "How do you pronounce MYRVO?",
    a: "MYRVO is pronounced as MEER-voh.",
  },
  {
    q: "Where is MYRVO Technologies based?",
    a: "MYRVO Technologies Ltd is a UK company registered in Leamington Spa, Warwickshire. We work with clients online, across the UK and internationally, so you can work with us wherever you are.",
  },
  {
    q: "How much does a website or mobile app cost?",
    a: "The cost depends on what you need: the number of pages or screens, features such as sign-in, payments or AI, and any integrations. Tell us about your project and we will give you a clear quote before any work starts.",
  },
  {
    q: "How long does it take to build a website or app?",
    a: "It depends on the size of the project. A simple business website is much quicker than a full app or SaaS platform. We agree a timeline with you before we start, so you know when to expect each stage.",
  },
  {
    q: "Do you build apps for both Android and iOS?",
    a: "Yes. We build cross-platform apps with React Native, so one app works on both Android and iOS, and we can publish it to Google Play and the App Store for you.",
  },
  {
    q: "Can you add AI to my existing website or software?",
    a: "Yes. We can add AI chatbots, connect your systems to large language models, and automate repetitive tasks such as answering common questions, sorting emails or creating reports.",
  },
  {
    q: "Which should I choose: a website, a web portal or an app?",
    a: "A website tells people about your business and helps them contact you. A web portal lets customers, members or staff sign in to use services or manage information. A mobile app suits something people use often on their phone. If you are not sure, we will help you choose.",
  },
  {
    q: "How do I start a project with MYRVO Technologies?",
    a: "Send us a message through the Contact page with a short description of your idea. We usually respond within a day to arrange a call and talk through what you need.",
  },
];

function useFaqSchema(faqs) {
  useEffect(() => {
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = "faq-schema";
    tag.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
    document.head.appendChild(tag);
    return () => tag.remove();
  }, [faqs]);
}

// Some icons in the array above use names not yet in our Icon set ("brain")
// We'll fall back to existing icons. Map non-existent ones to safe alternatives:
const ICON_FALLBACK = { brain: "robot" };

function safeIcon(name) {
  return ICON_FALLBACK[name] || name;
}

export default function Services() {
  useFaqSchema(FAQS);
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

      <section className="section section-muted faq-section" aria-labelledby="faq-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>
                  <h3 className="as-faq-q">{f.q}</h3>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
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
