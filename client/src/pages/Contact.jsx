import { useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../components/motion.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";
import { company } from "../data/site.js";
import { getService } from "../data/services.js";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const service = getService(searchParams.get("topic") || "");
  const product = (searchParams.get("product") || "").slice(0, 120);

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Contact Codexa for a free, no-obligation quote on your website, app or software project. Visit us at ${company.address}.`}
      />
      <PageHero
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Get in touch"
        title="Get a free quote for your project"
        text="Tell us what you need. We will reply within one working day with practical next steps and a clear, fixed quote."
      />
      <ContactSection
        className="section"
        initialService={service?.title || ""}
        initialMessage={product ? `I’m interested in the ${product} product.` : ""}
      />
      <section className="section section--alt" aria-labelledby="map-heading">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <span className="eyebrow">Find us</span>
              <h2 id="map-heading">{company.address}</h2>
              <p>{company.addressNote}</p>
            </div>
            <a className="btn btn--outline" href={company.mapUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="map-frame">
            <iframe
              title={`Map showing ${company.address}`}
              src="https://maps.google.com/maps?q=393%20Green%20Street%2C%20London%20E13%209AU&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
