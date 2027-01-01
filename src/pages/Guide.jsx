import { Link, useParams } from "react-router-dom";
import usePageMeta from "../usePageMeta.js";
import GUIDES from "../guides.js";
import NotFound from "./NotFound.jsx";

const SITE = "https://myrvo.tech";
const fmt = (d) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function schemaFor(g) {
  const url = `${SITE}/guides/${g.slug}`;
  return JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.date,
      dateModified: g.updated || g.date,
      url,
      mainEntityOfPage: url,
      inLanguage: "en-GB",
      author: { "@type": "Person", name: "Hitesh Biyani", jobTitle: "Founder & Director", worksFor: { "@id": `${SITE}/#organization` } },
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
        { "@type": "ListItem", position: 3, name: g.short, item: url },
      ],
    },
  ]);
}

export default function Guide() {
  const { slug } = useParams();
  const g = GUIDES.find((x) => x.slug === slug);
  usePageMeta(g ? g.seoTitle || g.title : "Guide not found", g ? g.metaDescription || g.description : undefined);
  if (!g) return <NotFound />;
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="guide-crumbs" aria-label="Breadcrumb">
            <Link to="/guides">Guides</Link> <span aria-hidden="true">/</span> {g.short}
          </nav>
          <h1>{g.title}</h1>
          <p className="guide-byline">
            By Hitesh Biyani, Founder of MYRVO Technologies · {fmt(g.date)}
            {g.updated && g.updated !== g.date ? <> · Updated {fmt(g.updated)}</> : null} · {g.readMins} min read
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container guide-doc">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaFor(g) }} />
          <p className="guide-lead">{g.intro}</p>

          {g.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {(s.p || []).map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((t) => (
                    <li key={t.slice(0, 40)}>{t}</li>
                  ))}
                </ul>
              )}
              {(s.after || []).map((t) => (
                <p key={t.slice(0, 40)}>{t}</p>
              ))}
            </div>
          ))}

          {g.related?.length > 0 && (
            <div className="guide-related">
              {g.related.map((r) => (
                <p key={r.to}>
                  {r.before}<Link to={r.to}>{r.label}</Link>{r.after}
                </p>
              ))}
            </div>
          )}

          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {g.faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>
                  <h3 className="as-faq-q">{f.q}</h3>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          {g.sources?.length > 0 && (
            <div className="guide-sources">
              <h2>Sources</h2>
              <ul>
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
                  </li>
                ))}
              </ul>
              {g.note && <p className="guide-note">{g.note}</p>}
            </div>
          )}

          <div className="guide-cta">
            <h2>Planning a website, app or AI tool?</h2>
            <p>
              Tell us what you need and we will reply within 24 hours with honest
              advice, a clear quote and a timeline.
            </p>
            <Link to="/contact" className="btn btn-primary">Start a Project</Link>
          </div>

          <div className="guide-more-list">
            <h2>More guides</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/guides/${o.slug}`}>{o.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
