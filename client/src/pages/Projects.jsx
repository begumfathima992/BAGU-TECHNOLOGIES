import { useMemo, useState } from "react";
import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SEO from "../components/SEO.jsx";
import { projectFilters, projects } from "../data/projects.js";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter]);
  return <>
    <SEO title="Projects & Portfolio" description="Explore websites, mobile apps, software and social media projects by Bagu Technologies." />
    <PageHero eyebrow="Selected work" title="Digital work built around real businesses." text="A selection of websites, apps, platforms and digital support. Every project starts with understanding the people who will use it." />
    <section className="portfolio-section section-pad"><div className="container">
      <div className="filter-bar" role="group" aria-label="Filter projects">{projectFilters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter-button active" : "filter-button"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}</div>
      <p className="project-count" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
      <div className="project-grid portfolio-grid">{visibleProjects.map((project) => <FadeIn key={project.title}><ProjectCard project={project} /></FadeIn>)}</div>
    </div></section>
  </>;
}
