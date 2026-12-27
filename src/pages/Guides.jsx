import { Link } from "react-router-dom";
import usePageMeta from "../usePageMeta.js";
import GUIDES from "../guides.js";

const fmt = (d) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const LIST_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Guides",
  url: "https://myrvo.tech/guides",
  publisher: { "@id": "https://myrvo.tech/#organization" },
  hasPart: GUIDES.map((g) => ({
    "@type": "Article",
    headline: g.title,
    url: `https://myrvo.tech/guides/${g.slug}`,
  })),
});

export default function Guides() {
  usePageMeta(
    "Guides",
    "Plain guides for small businesses on app costs, websites vs apps, publishing on Google Play and using AI safely, from MYRVO® Technologies."
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides</span>
          <h1>Straight answers for small businesses</h1>
          <p>
            Practical guides on apps, websites and AI, written from what we have
            learned building and publishing our own products.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LIST_SCHEMA }} />
          <h2 className="sr-only">All guides</h2>
          <div className="guide-grid">
            {GUIDES.map((g) => (
              <Link to={`/guides/${g.slug}`} className="guide-card" key={g.slug}>
                <span className="guide-meta">
                  {fmt(g.date)} · {g.readMins} min read
                </span>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
                <span className="guide-more">Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
