import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

const LIFE_FEATURES = [
  "Sorts every app on the phone into 22 everyday tiles, such as Money, Transport and Health",
  "Search by need: type \"money\" and your money apps appear",
  "Guided setup for a parent's phone in a few minutes",
  "No internet access, no account and no tracking",
  "One small payment, no subscription, shareable through Google Play Family Library",
];

const FINDRESTO_FEATURES = [
  "Every place to eat nearby, from open data, with distance, opening hours and directions",
  "Official food hygiene ratings, with Google and Tripadvisor ratings side by side",
  "Vegetarian, vegan, halal and kosher filters, plus allergen checks that owners confirm",
  "Reviews count only after a receipt, order or staff scan is verified",
  "One loyalty card that works in every FindResto restaurant",
];

export default function Products() {
  usePageMeta(
    "Our Products",
    "Apps built and published by MYRVO® Technologies, including Life in 22 Taps and FindResto™ for Android."
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Built by Myrvo</span>
          <h1>Our Products</h1>
          <p className="pronounce">
            MYRVO pronounced as <strong>MEER-voh</strong>
          </p>
          <p>
            Alongside client work, we design, build and publish our own apps.
            They are made with the same care we bring to every project.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="service-detail product-card">
            <div className="icon-tile">
              <Icon name="mobile" size={24} />
            </div>
            <span className="eyebrow">Our own app · Android</span>
            <h2 className="as-h3">Life in 22 Taps</h2>
            <p>
              Every app on your phone, sorted by what you need it for. Life in
              22 Taps is made for people who can't remember app names, and for
              families setting up a phone for a parent.
            </p>
            <ul>
              {LIFE_FEATURES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="product-actions">
              <a
                href="https://lifein22taps.com/"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit lifein22taps.com
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.lifetaps.app"
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Google Play
              </a>
            </div>
          </div>

          <div className="service-detail product-card">
            <div className="icon-tile">
              <Icon name="mapPin" size={24} />
            </div>
            <span className="eyebrow">Our own app · Android</span>
            <h2 className="as-h3">FindResto™</h2>
            <p>
              Find somewhere good to eat, and know you can trust it. FindResto
              shows every restaurant, café, pub and takeaway near you with the
              official hygiene rating, diet filters and honest reviews from
              diners who proved they ate there.
            </p>
            <ul>
              {FINDRESTO_FEATURES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="product-actions">
              <a
                href="https://findresto.app/"
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit findresto.app
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.myrvo.findresto"
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Google Play
              </a>
            </div>
          </div>

          <p className="product-more">
            More apps are on the way. Have an idea for your own app?{" "}
            <Link to="/contact">Let's talk</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
