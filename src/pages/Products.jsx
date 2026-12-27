import usePageMeta from "../usePageMeta.js";
import { Link } from "react-router-dom";

// Our own apps. Each one has a card and a strip of pictures underneath.
// Pictures live in public/app-images/<folder>/ as 800 × 420 WebP files,
// with the app icon as icon.webp. Names match the Google Play listings.
const APPS = [
  {
    name: "Mhare AI: Shop Helper",
    folder: "mhare-ai",
    eyebrow: "Our own app · Android, iPhone and web",
    intro:
      "An AI helper for small shops and businesses in India and the UK. Mhare (said \"mhaa-ray\", meaning \"our\") writes customer replies, festival offers, posters, bills and price lists, so owners spend less time typing and more time selling.",
    features: [
      "3 ready replies to a customer's WhatsApp message: short, friendly and formal",
      "Festival offers and shop posters with the shop's name, phone number and WhatsApp QR",
      "Bills, receipts and UPI payment QRs with the amount filled in",
      "Replies in 12 languages, menus in English or Hindi, and voice instead of typing",
      "Locked with a PIN, fingerprint or Face ID, like a bank app",
    ],
    site: { href: "https://mhareai.com/", label: "Visit mhareai.com" },
    play: "https://play.google.com/store/apps/details?id=com.myrvo.mhareai",
    pictures: [
      ["01-your-shops-helper", "Mhare AI home screen with Messages, Posters, Bills, Lists, Reviews and Help"],
      ["02-three-replies", "Mhare AI writing three versions of a WhatsApp reply"],
      ["03-shop-posters", "A shop poster made in Mhare AI with a WhatsApp QR code"],
      ["04-bills-on-whatsapp", "A shop bill with items, total and a UPI QR in Mhare AI"],
      ["05-upi-qr", "A UPI payment QR with the amount filled in"],
      ["06-today", "Mhare AI's Today screen with a follow-up and a festival offer"],
      ["07-pin-lock", "Mhare AI's PIN lock screen"],
      ["08-hindi", "Mhare AI's home screen in Hindi"],
    ],
  },
  {
    name: "Life in 22 Taps: App Organiser",
    folder: "life-in-22-taps",
    eyebrow: "Our own app · Android",
    intro:
      "Every app on your phone, sorted by what you need it for. Life in 22 Taps is made for people who can't remember app names, and for families setting up a phone for a parent.",
    features: [
      "Sorts every app on the phone into 22 everyday tiles, such as Money, Transport and Health",
      "Search by need: type \"money\" and your money apps appear",
      "Guided setup for a parent's phone in a few minutes",
      "No internet access, no account and no tracking",
      "One small payment, no subscription, shareable through Google Play Family Library",
    ],
    site: { href: "https://lifein22taps.com/", label: "Visit lifein22taps.com" },
    play: "https://play.google.com/store/apps/details?id=com.lifetaps.app",
    pictures: [
      ["01-every-app-sorted", "Life in 22 Taps home screen with 22 coloured tiles"],
      ["02-your-people", "Calling or messaging favourite people in one tap"],
      ["03-search", "Searching for an app by name or need"],
      ["04-shortcuts", "A website pinned as a shortcut inside the Travel tile"],
      ["05-favourites-and-voice", "Favourite and recent apps with a voice search button"],
      ["06-your-favourites", "Choosing the order of favourite apps"],
      ["07-calm-colours", "Life in 22 Taps in calm, softer colours"],
      ["08-make-your-own-tile", "Making your own tile with a symbol and a name"],
    ],
  },
  {
    name: "FindResto™: Food Hygiene",
    folder: "findresto",
    eyebrow: "Our own app · Android",
    intro:
      "Find somewhere good to eat, and know you can trust it. FindResto shows every restaurant, café, pub and takeaway near you with the official hygiene rating, diet filters and honest reviews from diners who proved they ate there.",
    features: [
      "Every place to eat nearby, from open data, with distance, opening hours and directions",
      "Official food hygiene ratings, with Google and Tripadvisor ratings side by side",
      "Vegetarian, vegan, halal and kosher filters, plus allergen checks that owners confirm",
      "Reviews count only after a receipt, order or staff scan is verified",
      "One loyalty card that works at participating FindResto restaurants",
    ],
    site: { href: "https://findresto.app/", label: "Visit findresto.app" },
    play: "https://play.google.com/store/apps/details?id=com.myrvo.findresto",
    pictures: [
      ["01-every-place-nearby", "FindResto list of restaurants nearest first"],
      ["02-one-page-per-place", "A restaurant page with hygiene rating, directions and reviews"],
      ["03-diet-filters", "Diet filters for pure veg, vegan, halal and kosher"],
      ["04-must-try-gi-foods", "A must-try list of regional GI-tagged dishes"],
      ["05-india-ready", "A restaurant in India with Zomato, Swiggy, call and directions"],
      ["06-one-loyalty-card", "The FindResto loyalty card"],
    ],
  },
];

export default function Products() {
  usePageMeta(
    "Our Products",
    "Apps built and published by MYRVO® Technologies: Mhare AI: Shop Helper, Life in 22 Taps: App Organiser and FindResto™: Food Hygiene."
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Built by MYRVO</span>
          <h1>Our Products</h1>
          <p>Three apps we designed, built and published ourselves.</p>
          <nav className="jump-chips" aria-label="Jump to an app">
            {APPS.map((app) => (
              <a href={`#${app.folder}`} key={app.folder}>
                <img src={`/app-images/${app.folder}/icon.webp`} alt="" width="28" height="28" />
                {app.name.split(":")[0]}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          {APPS.map((app) => (
            <div className="service-detail product-card" id={app.folder} key={app.folder}>
              <img
                className="product-icon"
                src={`/app-images/${app.folder}/icon.webp`}
                alt={`${app.name} app icon`}
                width="64"
                height="64"
              />
              <span className="eyebrow">{app.eyebrow}</span>
              <h2 className="as-h3">{app.name}</h2>
              <p>{app.intro}</p>
              <ul>
                {app.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div
                className="product-gallery"
                tabIndex={0}
                aria-label={`${app.name} screenshots, scroll sideways for more`}
              >
                {app.pictures.map(([file, alt]) => (
                  <img
                    key={file}
                    src={`/app-images/${app.folder}/${file}.webp`}
                    alt={alt}
                    width="800"
                    height="420"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </div>
              <div className="product-actions">
                <a
                  href={app.site.href}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {app.site.label}
                </a>
                <a
                  href={app.play}
                  className="btn btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get it on Google Play
                </a>
              </div>
            </div>
          ))}

          <p className="product-more">
            More apps are on the way. Have an idea for your own app?{" "}
            <Link to="/contact">Let's talk</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
