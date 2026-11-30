import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { FadeIn } from "../App.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SEO from "../components/SEO.jsx";
import { industries } from "../data/industries.js";
import { projects } from "../data/projects.js";

export default function IndustryPage() {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return <section className="not-found container"><span className="eyebrow">404 · Sector not found</span><h1>This industry page isn’t here.</h1><p>Browse the sectors we support or get in touch to discuss your business.</p><div className="hero-actions"><Link className="button" to="/industries">Explore industries <ArrowUpRight size={17} /></Link><Link className="button button-outline" to="/contact">Contact us</Link></div></section>;
  const relatedProjects = industry.projectTitles.map((title) => projects.find((project) => project.title === title)).filter(Boolean);

  return <>
    <SEO title={industry.title} description={industry.intro} />
    <section className="industry-hero"><div className="container"><div className="service-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/industries">Industries</Link><ChevronRight size={14} /><span>{industry.title}</span></div><span className="eyebrow">Technology for {industry.title}</span><h1>{industry.title}, with a clearer digital experience.</h1><p>{industry.intro}</p><Link className="button" to="/contact">Talk through your goals <ArrowUpRight size={17} /></Link></div></section>
    <section className="industry-challenges section-pad"><div className="container industry-two-column">
      <FadeIn><div className="section-heading"><span className="eyebrow">Common challenges</span><h2>Make everyday tasks easier for your customers and team.</h2><p>We start by understanding where people lose time, confidence or useful information.</p></div></FadeIn>
      <ul className="industry-list">{industry.problems.map((problem) => <FadeIn key={problem}><li><span><Check size={16} /></span>{problem}</li></FadeIn>)}</ul>
    </div></section>
    <section className="industry-solutions section-pad section-tint"><div className="container"><FadeIn><div className="section-heading"><span className="eyebrow">Recommended solutions</span><h2>Choose the right next step—not technology for its own sake.</h2></div></FadeIn><div className="industry-solution-grid">{industry.solutions.map((solution, index) => <FadeIn key={solution}><article><span>{String(index + 1).padStart(2, "0")}</span><h3>{solution}</h3><p>Scoped around your customers, current process and the outcome you want to improve.</p><Link to="/contact">Discuss this option <ArrowUpRight size={15} /></Link></article></FadeIn>)}</div></div></section>
    {relatedProjects.length > 0 && <section className="section-pad"><div className="container"><div className="section-heading"><span className="eyebrow">Related work</span><h2>Digital projects with relevant experience.</h2></div><div className="project-grid">{relatedProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div></div></section>}
    <section className="industry-cta"><div className="container industry-cta-inner"><div><span className="eyebrow eyebrow-light">A useful conversation</span><h2>Tell us what your business needs next.</h2><p>We’ll help you identify a practical scope and prepare a clear, itemised quote before work begins.</p></div><Link className="button button-light" to="/contact">Book a free consultation <ArrowUpRight size={17} /></Link></div></section>
  </>;
}
