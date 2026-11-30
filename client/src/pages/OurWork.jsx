import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Boxes, Code2 } from "lucide-react";
import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SEO from "../components/SEO.jsx";
import { projectFilters, projects } from "../data/projects.js";
import { readyMadeProducts } from "../data/products.js";

export default function OurWork() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get("view") === "products" ? "products" : "projects";
  const filter = searchParams.get("category") || "All";
  const visibleProjects = useMemo(() => filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter || project.categories?.includes(filter)), [filter]);

  function selectView(nextView) {
    const next = new URLSearchParams(searchParams);
    next.set("view", nextView);
    next.delete("category");
    setSearchParams(next);
  }

  function selectFilter(nextFilter) {
    const next = new URLSearchParams(searchParams);
    next.set("view", "projects");
    if (nextFilter === "All") next.delete("category");
    else next.set("category", nextFilter);
    setSearchParams(next);
  }

  return <>
    <SEO title="Our Work" description="Explore selected websites, mobile applications, software and ready-made products from Bagu Technologies." />
    <PageHero eyebrow="Selected work" title="Digital work shaped around real business needs." text="Explore the websites, applications and systems we have built, alongside products ready to demonstrate and adapt." />
    <section className="portfolio-section section-pad"><div className="container">
      <div className="work-tabs" role="tablist" aria-label="Our work">
        <button role="tab" id="projects-tab" aria-selected={view === "projects"} aria-controls="projects-panel" className={view === "projects" ? "work-tab active" : "work-tab"} onClick={() => selectView("projects")}><Code2 size={17} />Projects</button>
        <button role="tab" id="products-tab" aria-selected={view === "products"} aria-controls="products-panel" className={view === "products" ? "work-tab active" : "work-tab"} onClick={() => selectView("products")}><Boxes size={17} />Ready-made products</button>
      </div>
      {view === "projects" ? <div id="projects-panel" role="tabpanel" aria-labelledby="projects-tab">
        <div className="filter-bar" role="group" aria-label="Filter projects">{projectFilters.map((category) => <button key={category} className={filter === category ? "filter-button active" : "filter-button"} onClick={() => selectFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div>
        <p className="project-count" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
        <div className="project-grid portfolio-grid">{visibleProjects.map((project) => <FadeIn key={project.title}><ProjectCard project={project} /></FadeIn>)}</div>
      </div> : <div id="products-panel" role="tabpanel" aria-labelledby="products-tab">
        <div className="product-intro"><span className="eyebrow">Ready to explore</span><h2>Start with a working product concept.</h2><p>These products are available for demonstration and discussion. We can review your requirements and agree what adaptation would be needed.</p></div>
        <div className="product-grid">{readyMadeProducts.map((product) => <FadeIn key={product.title}><article className="product-card"><span className="product-icon"><Boxes size={22} /></span><span className="product-category">{product.category}</span><h3>{product.title}</h3><p>{product.description}</p><div className="tag-list">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link className="project-link" to={`/contact?topic=software&product=${encodeURIComponent(product.title)}`}>Ask about this product <ArrowUpRight size={16} /></Link></article></FadeIn>)}</div>
      </div>}
    </div></section>
  </>;
}
