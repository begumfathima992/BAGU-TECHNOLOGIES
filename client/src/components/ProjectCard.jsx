import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  return <article className="project-card">
    <div className="project-image-wrap"><img src={project.image} alt={project.alt} loading="lazy" /><span className="project-category">{project.category}</span></div>
    <div className="project-card-body"><h3>{project.title}</h3><p>{project.description}</p>
      <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={16} /></a>}
    </div>
  </article>;
}
