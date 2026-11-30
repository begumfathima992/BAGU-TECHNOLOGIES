import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";
import { company, serviceNames } from "../data/site.js";
import { sendContactMessage } from "../lib/contactApi.js";

const initialForm = { name: "", email: "", phone: "", service: "", message: "" };
const topicLabels = {
  websites: "Web Development",
  "mobile-apps": "Mobile Applications",
  "social-media": "Social Media Management",
  software: "Custom Software & SaaS"
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const topic = searchParams.get("topic") || "";
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);
  useEffect(() => {
    setForm((current) => ({ ...current, service: topicLabels[topic] || (serviceNames.includes(topic) ? topic : "") }));
  }, [topic]);
  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (status.message) setStatus({ type: "", message: "" });
  };
  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      await sendContactMessage({ ...form, type: "contact" });
      setStatus({ type: "success", message: "Thanks for getting in touch. We’ll be in contact soon." });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "We couldn’t send your message. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return <>
    <SEO title="Contact" description="Contact Bagu Technologies for a project quote. Based at 393 Green Street, London E13 9AU, opposite Upton Park Station." />
    <PageHero eyebrow="Start a conversation" title="Let’s talk about what you need." text="Share a little about your project or challenge. We’ll get back to you with a useful next step." />
    <section className="contact-section section-pad"><div className="container contact-grid">
      <FadeIn><div className="contact-info"><span className="eyebrow">Get in touch</span><h2>A good project starts with a conversation.</h2><p>No pressure or jargon. Tell us where you are and what you’re hoping to do—we’ll take it from there.</p>
        <div className="contact-method"><span><MapPin size={19} /></span><div><strong>Visit us</strong><p>{company.name}<br />{company.address}<br />{company.addressNote}</p></div></div>
        <div className="contact-method"><span><Phone size={19} /></span><div><strong>Call us</strong><p>{company.phone}</p></div></div>
        <div className="contact-method"><span><Mail size={19} /></span><div><strong>Email us</strong><p>{company.email}</p></div></div>
        <div className="contact-method"><span><Clock3 size={19} /></span><div><strong>Based in London</strong><p>Working with businesses across the UK.</p></div></div>
        <a className="whatsapp-link" href={company.whatsapp || "https://wa.me/"} target="_blank" rel="noreferrer">Chat to us on WhatsApp <ArrowUpRight size={17} /></a>
      </div></FadeIn>
      <FadeIn><form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><h2>Send us a message</h2><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div>
        <div className="form-row">
          <label htmlFor="name">Your name <span>*</span><input id="name" name="name" autoComplete="name" value={form.name} onChange={update} required minLength="2" maxLength="100" /></label>
          <label htmlFor="email">Email address <span>*</span><input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required maxLength="254" /></label>
        </div>
        <div className="form-row">
          <label htmlFor="phone">Phone number<input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} maxLength="30" /></label>
          <label htmlFor="service">Service you’re interested in<select id="service" name="service" value={form.service} onChange={update}><option value="">Select a service</option>{serviceNames.map((name) => <option key={name}>{name}</option>)}</select></label>
        </div>
        <label htmlFor="message">How can we help? <span>*</span><textarea id="message" name="message" rows="5" value={form.message} onChange={update} required minLength="10" maxLength="5000" /></label>
        <button type="submit" className="button" disabled={sending}>{sending ? "Sending…" : "Send message"} <ArrowUpRight size={17} /></button>
        {status.message && <p className={`form-status ${status.type}`} role="status">{status.type === "success" && <CheckCircle2 size={18} />}{status.message}</p>}
        <p className="form-privacy">By sending this form, you agree to our <a href="/privacy">privacy policy</a>.</p>
      </form></FadeIn>
    </div></section>
    <section className="map-section"><div className="container"><div className="map-heading"><div><span className="eyebrow">Find us in East London</span><h2>393 Green Street, E13 9AU</h2></div><a className="text-link" href="https://maps.google.com/?q=393+Green+Street+London+E13+9AU" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={17} /></a></div>
      <iframe title="Map showing 393 Green Street, London E13 9AU" src="https://maps.google.com/maps?q=393%20Green%20Street%2C%20London%20E13%209AU&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div></section>
  </>;
}
