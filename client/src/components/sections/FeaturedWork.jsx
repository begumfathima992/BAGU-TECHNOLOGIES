import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, stagger } from "../motion.jsx";
import ProjectCard from "../ProjectCard.jsx";
import { projects } from "../../data/projects.js";

export default function FeaturedWork() {
  const featured = projects.filter((project) => project.featured).slice(0, 6);
  return (
    <section className="section" aria-labelledby="work-heading">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <span className="eyebrow">Portfolio</span>
            <h2 id="work-heading">Recent projects and case studies</h2>
            <p>Websites, apps and business systems we have designed, built and launched for UK organisations.</p>
          </div>
          <Link to="/portfolio" className="btn btn--outline">View all projects <ArrowRight size={18} /></Link>
        </Reveal>
        <div className="grid grid-3">
          {featured.map((project, index) => (
            <Reveal key={project.title} delay={stagger(index)}><ProjectCard project={project} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
