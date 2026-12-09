import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Boxes } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, stagger } from "../components/motion.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import { projectFilters, projects } from "../data/projects.js";
import { readyMadeProducts } from "../data/products.js";

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("category");
  const filter = projectFilters.includes(requested) ? requested : "All";
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  const selectFilter = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === "All") params.delete("category");
    else params.set("category", next);
    setSearchParams(params, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <SEO
        title="Portfolio"
        description="Websites, mobile apps, e-commerce stores and custom business software designed and built by Codexa for UK organisations."
      />
      <PageHero
        breadcrumbs={[{ label: "Portfolio" }]}
        eyebrow="Our work"
        title="Projects built around real business needs"
        text="A selection of the websites, apps, platforms and digital services we have delivered, from charities and clinics to retailers and professional firms."
      />

      <section className="section" aria-labelledby="projects-heading">
        <div className="container">
          <h2 id="projects-heading" className="sr-only">Projects</h2>
          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {projectFilters.map((category) => (
              <button key={category} type="button" className="filter-btn" aria-pressed={filter === category} onClick={() => selectFilter(category)}>
                {category}
              </button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "project" : "projects"}</p>
          <div className="grid grid-3">
            {visible.map((project, index) => (
              <Reveal key={project.title} delay={stagger(index)}><ProjectCard project={project} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="products-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="products-heading"
              eyebrow="Ready-made products"
              title="Start faster with a working product"
              text="These products are ready to demonstrate. We can review your requirements and agree what adaptation would be needed."
            />
          </Reveal>
          <div className="grid grid-3">
            {readyMadeProducts.map((product, index) => (
              <Reveal key={product.title} delay={stagger(index)}>
                <article className="card card--hover product-card">
                  <span className="icon-box"><Boxes size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                  <span className="card-kicker">{product.category}</span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <ul className="tag-list" aria-label="Features">
                    {product.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
                  </ul>
                  <Link className="text-link" to={`/contact?topic=software&product=${encodeURIComponent(product.title)}`}>
                    Ask about this product<span className="sr-only">: {product.title}</span> <ArrowRight size={18} aria-hidden="true" />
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
