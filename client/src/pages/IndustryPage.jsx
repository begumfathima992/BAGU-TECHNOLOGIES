import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, stagger } from "../components/motion.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import { industries } from "../data/industries.js";
import { projects } from "../data/projects.js";
import NotFound from "./NotFound.jsx";

export default function IndustryPage() {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return <NotFound />;
  const related = industry.projectTitles.map((title) => projects.find((project) => project.title === title)).filter(Boolean);

  return (
    <>
      <SEO title={industry.title} description={`${industry.intro} Websites, apps and software for ${industry.title.toLowerCase()} from Codexa.`} />
      <PageHero
        breadcrumbs={[{ label: "Industries", to: "/industries" }, { label: industry.title }]}
        eyebrow={`Technology for ${industry.title.toLowerCase()}`}
        title={`Digital solutions for ${industry.title.toLowerCase()}`}
        text={industry.intro}
        actions={<Link to="/contact" className="btn btn--primary">Get a Free Quote <ArrowRight size={18} /></Link>}
      />

      <section className="section" aria-labelledby="challenges-heading">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Common challenges</span>
            <h2 id="challenges-heading">Make everyday tasks easier for your customers and team</h2>
            <p className="lead">We start by understanding where people lose time, confidence or useful information.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="problem-list">
              {industry.problems.map((problem) => <li key={problem}><Check size={18} aria-hidden="true" />{problem}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="solutions-heading">
        <div className="container">
          <Reveal>
            <SectionHeading id="solutions-heading" eyebrow="Recommended solutions" title="The right next step, not technology for its own sake" />
          </Reveal>
          <div className="grid grid-3">
            {industry.solutions.map((solution, index) => (
              <Reveal key={solution} delay={stagger(index)}>
                <article className="card card--hover">
                  <span className="icon-box icon-box--orange icon-box--num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{solution}</h3>
                  <p>Scoped around your customers, your current process and the outcome you want to improve.</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="industry-work-heading">
          <div className="container">
            <Reveal>
              <SectionHeading id="industry-work-heading" eyebrow="Related work" title="Projects with relevant experience" />
            </Reveal>
            <div className="grid grid-3">
              {related.map((project, index) => <Reveal key={project.title} delay={stagger(index)}><ProjectCard project={project} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  );
}
