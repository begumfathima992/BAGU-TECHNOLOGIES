import { ArrowUpRight } from "lucide-react";
import { Mockup, isPhoneMockup } from "./Mockups.jsx";

export default function ProjectCard({ project }) {
  const phone = !project.image && isPhoneMockup(project.mockup);
  return (
    <article className="card card--hover project-card">
      <div className={`project-thumb ${phone ? "project-thumb--phone" : ""}`}>
        {project.image ? (
          <div className="project-thumb-shot">
            <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" width="1280" height="720" />
          </div>
        ) : (
          <Mockup type={project.mockup} variant={project.variant} />
        )}
      </div>
      <div className="project-body">
        <span className="project-cat">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Technologies and features">
          {project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
        </ul>
        {project.link && (
          <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">
            Visit website<span className="sr-only"> for {project.title} (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
