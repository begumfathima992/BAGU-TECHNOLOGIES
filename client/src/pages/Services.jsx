import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../components/motion.jsx";
import { Icon } from "../components/icons.jsx";
import { Mockup, isPhoneMockup } from "../components/Mockups.jsx";
import ProcessSection from "../components/sections/ProcessSection.jsx";
import TechStack from "../components/sections/TechStack.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import { services } from "../data/services.js";

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Web development, mobile app development, custom software, e-commerce, cloud hosting and social media management from Codexa, a London software company."
      />
      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title="End-to-end digital services for growing businesses"
        text="From a new website to a complete business platform, we plan, design, build, host and support the technology your business depends on."
        actions={<Link to="/contact" className="btn btn--primary">Get a Free Quote <ArrowRight size={18} /></Link>}
      />

      <section className="section" aria-label="Service details">
        <div className="container service-rows">
          {services.map((service) => (
            <article className="service-row" key={service.slug} id={service.slug}>
              <Reveal className="service-row-visual">
                <div className={`visual-panel ${isPhoneMockup(service.visual) ? "visual-panel--phone" : ""}`}>
                  <Mockup type={service.visual} />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="icon-box"><Icon name={service.icon} size={26} /></span>
                <h2>{service.title}</h2>
                <p className="lead">{service.short}</p>
                <ul className="check-list">
                  {service.features.map((feature) => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}
                </ul>
                <div className="hero-actions">
                  <Link to={`/services/${service.slug}`} className="btn btn--outline">
                    Learn more<span className="sr-only"> about {service.title}</span> <ArrowRight size={18} />
                  </Link>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <ProcessSection />
      <TechStack />
      <CTABanner />
    </>
  );
}
