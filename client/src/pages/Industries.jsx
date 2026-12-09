import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { Reveal, stagger } from "../components/motion.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import { industries } from "../data/industries.js";

export default function Industries() {
  return (
    <>
      <SEO title="Industries" description="Websites, apps and custom software for restaurants, salons, healthcare, professional services, retail, property and charities." />
      <PageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Who we work with"
        title="Technology that understands your industry"
        text="Every organisation has its own customers, constraints and ways of working. See how the right digital tools can support yours."
      />
      <section className="section" aria-labelledby="industries-heading">
        <div className="container">
          <h2 id="industries-heading" className="sr-only">Industries we support</h2>
          <div className="grid grid-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={stagger(index)}>
                <article className="card card--hover industry-card">
                  <span className="icon-box"><Building2 size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                  <h3>{industry.title}</h3>
                  <p>{industry.intro}</p>
                  <Link className="text-link" to={`/industries/${industry.slug}`}>
                    Explore<span className="sr-only"> {industry.title}</span> <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
