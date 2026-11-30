import { Link } from "react-router-dom";
import { ArrowUpRight, Building2 } from "lucide-react";
import { FadeIn } from "../App.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";
import { industries } from "../data/industries.js";

export default function Industries() {
  return <>
    <SEO title="Industries" description="Digital services and custom technology for restaurants, healthcare, professional services, retail, property and charities." />
    <PageHero eyebrow="Who we work with" title="Technology that understands your industry." text="Every organisation has its own customers, constraints and ways of working. Explore how the right digital tools can support yours." />
    <section className="industry-overview section-pad"><div className="container"><div className="industry-card-grid">{industries.map((industry, index) => <FadeIn key={industry.slug}><Link className="industry-card" to={`/industries/${industry.slug}`}><span className="industry-icon"><Building2 size={22} /></span><span className="industry-number">{String(index + 1).padStart(2, "0")}</span><h2>{industry.title}</h2><p>{industry.intro}</p><span className="industry-card-link">Explore this sector <ArrowUpRight size={16} /></span></Link></FadeIn>)}</div></div></section>
  </>;
}
