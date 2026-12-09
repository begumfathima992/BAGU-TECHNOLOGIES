import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "../data/services.js";
import { sendContactMessage } from "../lib/contactApi.js";

export const OTHER_SERVICE = "Something else / not sure yet";
const serviceOptions = [...services.map((service) => service.title), OTHER_SERVICE];
const emptyForm = { name: "", email: "", phone: "", service: "", message: "", companyWebsite: "" };
const FIELD_ORDER = ["name", "email", "phone", "service", "message"];

function validate(field, value) {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2 || trimmed.length > 100) return "Name must be between 2 and 100 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Please enter a valid email address, e.g. name@company.co.uk.";
      return "";
    case "phone":
      if (trimmed && !/^\+?[\d\s()-]{7,20}$/.test(trimmed)) return "Please enter a valid phone number, or leave this blank.";
      return "";
    case "service":
      return trimmed ? "" : "Please choose the service you are interested in.";
    case "message":
      if (!trimmed) return "Please tell us a little about your project.";
      if (trimmed.length < 10) return "Please add a little more detail (at least 10 characters).";
      if (trimmed.length > 5000) return "Please keep your message under 5,000 characters.";
      return "";
    default:
      return "";
  }
}

export default function ContactForm({ initialService = "", initialMessage = "" }) {
  const [form, setForm] = useState({ ...emptyForm, service: initialService, message: initialMessage });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    setForm((current) => ({ ...current, service: initialService || current.service, message: initialMessage || current.message }));
  }, [initialService, initialMessage]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validate(name, value) }));
    if (status.message) setStatus({ type: "", message: "" });
  };

  const blur = (event) => {
    const { name, value } = event.target;
    if (value.trim() || errors[name] !== undefined) setErrors((current) => ({ ...current, [name]: validate(name, value) }));
  };

  async function submit(event) {
    event.preventDefault();
    const nextErrors = Object.fromEntries(FIELD_ORDER.map((field) => [field, validate(field, form[field])]));
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      await sendContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        message: form.message.trim(),
        companyWebsite: form.companyWebsite,
        type: "contact"
      });
      setForm(emptyForm);
      setErrors({});
      setStatus({ type: "success", message: "Thank you, your message has been sent. We will reply within one working day." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "We couldn’t send your message. Please try again." });
    } finally {
      setSending(false);
    }
  }

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: update,
    onBlur: blur,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined
  });
  const error = (name) => errors[name] && (
    <p className="field-error" id={`contact-${name}-error`}><AlertCircle size={15} aria-hidden="true" />{errors[name]}</p>
  );

  return (
    <form ref={formRef} className="form-card" onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">Tell us about your project</h3>
      <p>Fields marked <span className="req" aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">Full name <span className="req" aria-hidden="true">*</span></label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={100} placeholder="Jane Smith" />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address <span className="req" aria-hidden="true">*</span></label>
          <input {...fieldProps("email")} type="email" autoComplete="email" required maxLength={254} placeholder="jane@company.co.uk" />
          {error("email")}
        </div>
        <div className="field">
          <label htmlFor="contact-phone">Phone number <span className="opt">(optional)</span></label>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" maxLength={30} placeholder="07123 456789" />
          {error("phone")}
        </div>
        <div className="field">
          <label htmlFor="contact-service">Service <span className="req" aria-hidden="true">*</span></label>
          <select {...fieldProps("service")} required>
            <option value="">Select a service</option>
            {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          {error("service")}
        </div>
        <div className="field field--full">
          <label htmlFor="contact-message">Project details <span className="req" aria-hidden="true">*</span></label>
          <textarea {...fieldProps("message")} rows={6} required maxLength={5000} placeholder="What would you like to build or improve? Any deadlines or budget in mind?" />
          {error("message")}
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-company-website">Leave this field empty</label>
          <input id="contact-company-website" name="companyWebsite" value={form.companyWebsite} onChange={update} tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <div className="form-footer">
        <button type="submit" className="btn btn--primary" disabled={sending}>
          {sending ? <>Sending… <Loader2 size={18} className="spin" aria-hidden="true" /></> : <>Send message <ArrowRight size={18} /></>}
        </button>
        <p>By sending this form you agree to our <Link to="/privacy">privacy policy</Link>.</p>
      </div>
      <div aria-live="polite">
        {status.message && (
          <p className={`form-status form-status--${status.type}`} role={status.type === "error" ? "alert" : "status"}>
            {status.type === "success" ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertCircle size={18} aria-hidden="true" />}
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
