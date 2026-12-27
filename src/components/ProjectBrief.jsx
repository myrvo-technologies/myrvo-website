import { useState } from "react";

// Project brief form for signed-in users (Your account page).
// Sends through Web3Forms, like the Contact page, to info@myrvo.tech.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const NEEDS = [
  "Website",
  "Web portal or platform",
  "Mobile app (Android or iPhone)",
  "AI tool or chatbot",
  "SaaS product",
  "UI/UX design",
  "Something else",
];
const STAGES = ["Just an idea", "I have a plan or designs", "Improving an existing product"];
const BUDGETS = [
  "Under £5,000",
  "£5,000 to £15,000",
  "£15,000 to £40,000",
  "£40,000 to £100,000",
  "Over £100,000",
  "Not sure yet",
];
const TIMELINES = ["As soon as possible", "Within 1 to 3 months", "In 3 to 6 months", "Flexible"];

export default function ProjectBrief({ user }) {
  const blank = {
    name: user?.displayName || "",
    email: user?.email || "",
    company: "",
    phone: "",
    needs: [],
    stage: "",
    budget: "",
    timeline: "",
    link: "",
    details: "",
  };
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: "" });
  };
  const toggleNeed = (n) => {
    const needs = form.needs.includes(n) ? form.needs.filter((x) => x !== n) : [...form.needs, n];
    setForm({ ...form, needs });
    setErrors({ ...errors, needs: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.needs.length) next.needs = "Choose at least one";
    if (!form.budget) next.budget = "Choose a budget range, or Not sure yet";
    if (!form.timeline) next.timeline = "Choose a timeline";
    if (form.details.trim().length < 30) next.details = "Tell us a little more (at least 30 characters)";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    if (!ACCESS_KEY) {
      setSubmitError("The form isn't set up yet. Please email us at info@myrvo.tech.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData(e.target);
      payload.set("needs", form.needs.join(", "));
      payload.append("access_key", ACCESS_KEY);
      payload.append("from_name", "MYRVO Website Project Brief");
      payload.append("subject", `Project brief from ${form.name} (${form.needs.join(", ")})`);
      payload.append("account", `Signed in as ${user?.email || "unknown"}`);
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: payload });
      const data = await res.json();
      if (data.success) {
        setSent(form);
        setForm(blank);
      } else {
        setSubmitError(data.message || "Something went wrong. Please try again, or email info@myrvo.tech.");
      }
    } catch {
      setSubmitError("Network error: your brief didn't send. Please try again, or email info@myrvo.tech.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="brief-card" role="status">
        <h2 className="account-sub">Thanks, your brief is with us</h2>
        <p>
          We have your brief for <strong>{sent.needs.join(", ")}</strong> ({sent.budget}, {sent.timeline.toLowerCase()}).
          It has gone straight to the MYRVO team.
        </p>
        <ol className="brief-steps">
          <li>We reply to {sent.email} within 24 hours, Monday to Friday.</li>
          <li>We arrange a short call to understand what you need.</li>
          <li>You get a clear quote and timeline before any work begins.</li>
        </ol>
        <button className="btn btn-outline" onClick={() => setSent(null)}>
          Send another brief
        </button>
      </div>
    );
  }

  return (
    <div className="brief-card">
      <h2 className="account-sub">Start a project</h2>
      <p className="brief-intro">
        Tell us what you need. It takes about two minutes, and we reply within 24 hours, Monday to Friday,
        with next steps. There is no obligation and no cost for a quote.
      </p>

      {submitError && (
        <div className="form-success brief-error" role="alert">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: 0, height: 0, opacity: 0 }}
        />

        <fieldset className="brief-fieldset" disabled={submitting}>
          <legend>What do you need?</legend>
          <div className="brief-chips">
            {NEEDS.map((n) => (
              <label key={n} className={"brief-chip" + (form.needs.includes(n) ? " on" : "")}>
                <input type="checkbox" checked={form.needs.includes(n)} onChange={() => toggleNeed(n)} />
                {n}
              </label>
            ))}
          </div>
          {errors.needs && <div className="form-error">{errors.needs}</div>}
        </fieldset>

        <div className="brief-grid">
          <div className="form-group">
            <label htmlFor="pb-stage">Where are you now?</label>
            <select id="pb-stage" name="stage" className="select" value={form.stage} onChange={set("stage")} disabled={submitting}>
              <option value="">Choose one (optional)</option>
              {STAGES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="pb-budget">Budget</label>
            <select id="pb-budget" name="budget" className="select" value={form.budget} onChange={set("budget")} disabled={submitting}>
              <option value="">Choose a range</option>
              {BUDGETS.map((s) => <option key={s}>{s}</option>)}
            </select>
            {errors.budget && <div className="form-error">{errors.budget}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="pb-timeline">When do you want to start?</label>
            <select id="pb-timeline" name="timeline" className="select" value={form.timeline} onChange={set("timeline")} disabled={submitting}>
              <option value="">Choose one</option>
              {TIMELINES.map((s) => <option key={s}>{s}</option>)}
            </select>
            {errors.timeline && <div className="form-error">{errors.timeline}</div>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="pb-details">Tell us about the project</label>
          <textarea
            id="pb-details"
            name="details"
            className="textarea"
            rows={6}
            placeholder="What should it do, who will use it, and what problem does it solve? Mention any must-have features or deadlines."
            value={form.details}
            onChange={set("details")}
            disabled={submitting}
          />
          {errors.details && <div className="form-error">{errors.details}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="pb-link">Current website or app (optional)</label>
          <input id="pb-link" name="link" type="url" className="input" placeholder="https://" value={form.link} onChange={set("link")} disabled={submitting} />
        </div>

        <div className="brief-grid">
          <div className="form-group">
            <label htmlFor="pb-name">Your name</label>
            <input id="pb-name" name="name" type="text" className="input" value={form.name} onChange={set("name")} disabled={submitting} autoComplete="name" />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="pb-email">Email for our reply</label>
            <input id="pb-email" name="email" type="email" className="input" value={form.email} onChange={set("email")} disabled={submitting} autoComplete="email" />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="pb-company">Company (optional)</label>
            <input id="pb-company" name="company" type="text" className="input" value={form.company} onChange={set("company")} disabled={submitting} autoComplete="organization" />
          </div>
          <div className="form-group">
            <label htmlFor="pb-phone">Phone (optional)</label>
            <input id="pb-phone" name="phone" type="tel" className="input" value={form.phone} onChange={set("phone")} disabled={submitting} autoComplete="tel" />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
          {submitting ? "Sending…" : "Send project brief"}
        </button>
        <p className="brief-note">
          We use these details only to reply about your project. See our <a href="/privacy">privacy policy</a>.
        </p>
      </form>
    </div>
  );
}
