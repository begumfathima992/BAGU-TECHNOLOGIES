import { useState } from "react";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/site.js";

export default function AskBagu() {
  const [open, setOpen] = useState(false);
  return <div className="ask-bagu">
    <section id="ask-bagu-panel" className="ask-bagu-panel" aria-label="Ask Bagu quick contact options" hidden={!open}>
      <div className="ask-bagu-heading"><div><span className="ask-bagu-status" />Here to help</div><button type="button" aria-label="Close Ask Bagu" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <p>Choose a way to start a conversation with our team.</p>
      <a href={company.whatsapp || "https://wa.me/"} target="_blank" rel="noreferrer"><MessageCircle size={18} /><span><strong>WhatsApp</strong><small>Send us a quick message</small></span><ArrowUpRight size={16} /></a>
      {company.phoneHref ? <a href={company.phoneHref}><Phone size={18} /><span><strong>Call us</strong><small>{company.phone}</small></span><ArrowUpRight size={16} /></a> : <Link to="/contact" onClick={() => setOpen(false)}><Phone size={18} /><span><strong>Call us</strong><small>View our contact details</small></span><ArrowUpRight size={16} /></Link>}
      <Link to="/contact" onClick={() => setOpen(false)}><span className="ask-bagu-calendar">↗</span><span><strong>Book consultation</strong><small>Tell us what you need</small></span><ArrowUpRight size={16} /></Link>
    </section>
    <button className="ask-bagu-trigger" type="button" aria-expanded={open} aria-controls="ask-bagu-panel" onClick={() => setOpen((current) => !current)}><MessageCircle size={20} />Ask Bagu</button>
  </div>;
}
