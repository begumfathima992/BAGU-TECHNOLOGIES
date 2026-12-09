import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, stagger } from "../motion.jsx";
import { Icon } from "../icons.jsx";
import SectionHeading from "../SectionHeading.jsx";
import { services } from "../../data/services.js";

export function ServiceCard({ service }) {
  return (
    <article className="card card--hover service-card">
      <span className="icon-box"><Icon name={service.icon} size={26} /></span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <ul className="service-list">
        {service.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
      </ul>
      <Link className="text-link" to={`/services/${service.slug}`}>
        Learn more<span className="sr-only"> about {service.title}</span> <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function ServicesGrid({ heading = true, className = "section" }) {
  return (
    <section className={className} aria-labelledby={heading ? "services-heading" : undefined}>
      <div className="container">
        {heading && (
          <Reveal>
            <SectionHeading
              id="services-heading"
              eyebrow="What we do"
              title="Digital services, built around your business"
              text="One experienced team for the websites, apps, systems and cloud infrastructure your business runs on."
              center
            />
          </Reveal>
        )}
        <div className="grid grid-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={stagger(index)}><ServiceCard service={service} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
