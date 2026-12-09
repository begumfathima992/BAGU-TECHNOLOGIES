import { Clock3, Info, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "../motion.jsx";
import ContactForm from "../ContactForm.jsx";
import { company } from "../../data/site.js";

export default function ContactSection({ className = "section section--alt", initialService, initialMessage }) {
  return (
    <section className={className} id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <Reveal className="contact-info">
          <span className="eyebrow">Contact</span>
          <h2 id="contact-heading">Let’s talk about your project</h2>
          <p className="lead">Share a few details and we will get back to you within one working day with practical next steps.</p>
          <ul className="contact-list">
            <li className="contact-item">
              <span className="icon-box"><MapPin size={22} aria-hidden="true" /></span>
              <div>
                <strong>Visit us</strong>
                <p>
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer">{company.address}</a>
                  {company.addressNote && <><br />{company.addressNote}</>}
                </p>
              </div>
            </li>
            {company.email && (
              <li className="contact-item">
                <span className="icon-box"><Mail size={22} aria-hidden="true" /></span>
                <div><strong>Email us</strong><a href={`mailto:${company.email}`}>{company.email}</a></div>
              </li>
            )}
            {company.phone && (
              <li className="contact-item">
                <span className="icon-box"><Phone size={22} aria-hidden="true" /></span>
                <div><strong>Call us</strong><a href={company.phoneHref || undefined}>{company.phone}</a></div>
              </li>
            )}
            <li className="contact-item">
              <span className="icon-box"><Clock3 size={22} aria-hidden="true" /></span>
              <div><strong>Opening hours</strong><p>{company.openingHours}</p></div>
            </li>
          </ul>
          <p className="contact-note"><Info size={18} aria-hidden="true" />Every project starts with a free, no-obligation conversation and a fixed, itemised quote.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm initialService={initialService} initialMessage={initialMessage} />
        </Reveal>
      </div>
    </section>
  );
}
