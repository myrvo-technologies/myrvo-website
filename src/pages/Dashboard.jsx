import { Link, useNavigate } from "react-router-dom";
import usePageMeta from "../usePageMeta.js";
import { useAuth } from "../AuthContext.jsx";

const fmt = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null;

const PROVIDERS = { "google.com": "Google", "apple.com": "Apple", password: "Email and password" };

const NEXT = [
  {
    to: "/contact",
    title: "Start a project",
    text: "Tell us about the website, app or AI tool you need. We reply within 24 hours, Monday to Friday.",
    more: "Start a Project →",
  },
  {
    to: "/products",
    title: "Try our apps",
    text: "Mhare AI, Life in 22 Taps and FindResto™, built and published by MYRVO.",
    more: "See our apps →",
  },
  {
    to: "/guides",
    title: "Read the guides",
    text: "Straight answers on app costs, websites or apps, Google Play and using AI safely.",
    more: "Browse guides →",
  },
];

export default function Dashboard() {
  usePageMeta("Your account");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const name = user?.displayName || "there";
  const provider = PROVIDERS[user?.providerData?.[0]?.providerId] || "Email";
  const since = fmt(user?.metadata?.creationTime);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <section className="section">
      <div className="container">
        <div className="account-head">
          <div>
            <span className="eyebrow">Your account</span>
            <h1>Welcome back, {name}.</h1>
          </div>
          <button onClick={handleLogout} className="btn btn-outline">
            Log out
          </button>
        </div>

        <dl className="account-details">
          <div>
            <dt>Name</dt>
            <dd>{user?.displayName || "Not set"}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user?.email || "Not set"}</dd>
          </div>
          <div>
            <dt>Signed in with</dt>
            <dd>{provider}</dd>
          </div>
          {since && (
            <div>
              <dt>Member since</dt>
              <dd>{since}</dd>
            </div>
          )}
        </dl>

        <h2 className="account-sub">What would you like to do?</h2>
        <div className="guide-grid">
          {NEXT.map((n) => (
            <Link to={n.to} className="guide-card" key={n.to}>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
              <span className="guide-more">{n.more}</span>
            </Link>
          ))}
        </div>

        <p className="account-help">
          Need to change your details or delete your account? Email{" "}
          <a href="mailto:info@myrvo.tech">info@myrvo.tech</a> and we will sort it within 5 working days.
        </p>
      </div>
    </section>
  );
}
