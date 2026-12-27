import { Link } from "react-router-dom";
import usePageMeta from "../usePageMeta.js";
import FAQS from "../faqs.js";

const FAQ_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export default function Faq() {
  usePageMeta(
    "FAQ",
    "Answers to common questions about MYRVO® Technologies: what we build, costs, timelines, Android and iPhone apps, AI and how to start a project."
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h1>Frequently asked questions</h1>
          <p>Quick answers. Tap a question to open it.</p>
        </div>
      </section>

      <section className="section">
        <div className="container faq-page">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_SCHEMA }} />
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>
                  <h2 className="as-faq-q">{f.q}</h2>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="faq-more">
            <p>
              Want more detail? Read our <Link to="/guides">guides</Link>, or{" "}
              <Link to="/contact">ask us directly</Link>. We reply within 24 hours.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
