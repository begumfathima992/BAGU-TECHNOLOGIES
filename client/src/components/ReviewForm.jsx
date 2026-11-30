import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { sendContactMessage } from "../lib/contactApi.js";

const emptyForm = {
  name: "",
  businessName: "",
  website: "",
  email: "",
  phone: "",
  message: "",
  companyWebsite: ""
};

export default function ReviewForm({ service }) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status.message) setStatus({ type: "", message: "" });
  }

  async function submit(event) {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      await sendContactMessage({
        ...form,
        service,
        type: "website-review",
        message: `Main challenge: ${form.message}`
      });
      setForm(emptyForm);
      setStatus({ type: "success", message: "Thanks — your review request has been sent. We’ll be in touch within one working day." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "We couldn’t send your request. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form review-form" onSubmit={submit}>
      <div className="form-heading">
        <h3>Request your free review</h3>
        <p>Tell us what you are working with and what is getting in the way.</p>
      </div>
      <div className="form-row">
        <label htmlFor="review-name">Full name <span>*</span><input id="review-name" name="name" autoComplete="name" value={form.name} onChange={update} required minLength="2" maxLength="100" /></label>
        <label htmlFor="review-business">Business name<input id="review-business" name="businessName" autoComplete="organization" value={form.businessName} onChange={update} maxLength="120" /></label>
      </div>
      <div className="form-row">
        <label htmlFor="review-website">Website or social handle<input id="review-website" name="website" value={form.website} onChange={update} maxLength="250" placeholder="https:// or @yourbusiness" /></label>
        <label htmlFor="review-email">Email address <span>*</span><input id="review-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required maxLength="254" /></label>
      </div>
      <div className="form-row">
        <label htmlFor="review-phone">Phone number<input id="review-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} maxLength="30" /></label>
        <label className="honeypot-field" htmlFor="review-company-website" aria-hidden="true">Leave this field empty<input id="review-company-website" name="companyWebsite" value={form.companyWebsite} onChange={update} tabIndex="-1" autoComplete="off" /></label>
      </div>
      <label htmlFor="review-message">What is your main challenge? <span>*</span><textarea id="review-message" name="message" rows="4" value={form.message} onChange={update} required minLength="10" maxLength="3000" /></label>
      <div className="review-submit-row">
        <button type="submit" className="button" disabled={sending}>{sending ? "Sending…" : "Request free review"} <ArrowUpRight size={17} /></button>
        <span>We reply within one working day.</span>
      </div>
      {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === "success" && <CheckCircle2 size={18} />}{status.message}</p>}
      <p className="form-privacy">By sending this form, you agree to our <a href="/privacy">privacy policy</a>.</p>
    </form>
  );
}
