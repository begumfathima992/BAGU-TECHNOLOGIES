import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, stagger } from "../components/motion.jsx";
import { Icon } from "../components/icons.jsx";
import { Mockup, isPhoneMockup } from "../components/Mockups.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ProcessSection from "../components/sections/ProcessSection.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import { ServiceCard } from "../components/sections/ServicesGrid.jsx";
import { getService, services } from "../data/services.js";
import { projects } from "../data/projects.js";
import NotFound from "./NotFound.jsx";

export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const related = projects.filter((project) => project.services?.includes(service.slug)).slice(0, 3);
  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const phone = isPhoneMockup(service.visual);

  return (
    <>
      <SEO title={service.title} description={`${service.short} ${service.title} from Codexa, London.`} />
      <PageHero
        breadcrumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
        eyebrow={service.title}
        title={service.heroTitle}
        text={service.heroText}
        actions={<>
          <Link to={`/contact?topic=${service.slug}`} className="btn btn--primary">Get a Free Quote <ArrowRight size={18} /></Link>
          <Link to="/portfolio" className="btn btn--outline-light">View Our Work</Link>
        </>}
        visual={<div className={`hero-mock ${phone ? "hero-mock--phone" : ""}`}><Mockup type={service.visual} /></div>}
      />

      <section className="section" aria-labelledby="builds-heading">
        <div className="container">
          <Reveal>
            <SectionHeading id="builds-heading" eyebrow="What we deliver" title="What’s included" text="Every engagement is scoped around the outcome you need. These are the most common things we build." />
          </Reveal>
          <div className="grid grid-3">
            {service.builds.map((build, index) => (
              <Reveal key={build.title} delay={stagger(index)}>
                <article className="card card--hover">
                  <span className="icon-box"><Icon name={build.icon} size={24} /></span>
                  <h3>{build.title}</h3>
                  <p>{build.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="problems-heading">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Problems we solve</span>
            <h2 id="problems-heading">Sound familiar?</h2>
            <p className="lead">These are the issues clients most often bring to us. We find the cause, agree the fix and deliver it properly.</p>
            <Link to={`/contact?topic=${service.slug}`} className="text-link">Talk to us about your project <ArrowRight size={18} /></Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="problem-list">
              {service.problems.map((problem) => <li key={problem}><Check size={18} aria-hidden="true" />{problem}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <ProcessSection className="section" />

      {related.length > 0 && (
        <section className="section section--alt" aria-labelledby="related-heading">
          <div className="container">
            <Reveal className="section-head section-head--split">
              <div>
                <span className="eyebrow">Related work</span>
                <h2 id="related-heading">Projects we have delivered</h2>
              </div>
              <Link to="/portfolio" className="btn btn--outline">View full portfolio <ArrowRight size={18} /></Link>
            </Reveal>
            <div className="grid grid-3">
              {related.map((project, index) => <Reveal key={project.title} delay={stagger(index)}><ProjectCard project={project} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="other-heading">
        <div className="container">
          <Reveal>
            <SectionHeading id="other-heading" eyebrow="More services" title="Other ways we can help" />
          </Reveal>
          <div className="grid grid-3">
            {others.map((item, index) => <Reveal key={item.slug} delay={stagger(index)}><ServiceCard service={item} /></Reveal>)}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
