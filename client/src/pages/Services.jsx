import { Link } from "react-router-dom";
import { ArrowUpRight, Cloud, Code2, Globe2, Smartphone, Sparkles } from "lucide-react";
import { FadeIn } from "../App.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";
import { services } from "../data/services.js";

const visuals = {
  websites: { icon: Globe2, label: "Websites", detail: "A clearer online presence, designed to turn interest into action." },
  "mobile-apps": { icon: Smartphone, label: "Mobile apps", detail: "Useful iOS and Android experiences your customers can return to." },
  "social-media": { icon: Sparkles, label: "Social media", detail: "A consistent and considered presence across the right channels." },
  software: { icon: Code2, label: "Software & systems", detail: "Purpose-built tools for your customers, people and processes." }
};

export default function Services() {
  return <>
    <SEO title="Services" description="Explore website design and development, mobile applications, social media support and custom software from Bagu Technologies." />
    <PageHero eyebrow="What we do" title="Digital solutions that help your business move forward." text="From a stronger website to a system that simplifies everyday work, we bring strategy, design and engineering together around your goals." />
    <section className="service-overview section-pad"><div className="container">
      <div className="service-overview-grid">{services.map((service, index) => {
        const visual = visuals[service.key];
        const Icon = visual.icon;
        return <FadeIn key={service.key}><article className="service-overview-card">
          <div className={`service-overview-art overview-art-${service.mockup}`}><span className="overview-art-orbit" /><span className="overview-art-icon"><Icon size={34} /></span><span className="overview-art-index">{String(index + 1).padStart(2, "0")}</span></div>
          <div className="service-overview-copy"><span className="eyebrow">{visual.label}</span><h2>{service.heroTitle}</h2><p>{visual.detail}</p><Link className="text-link" to={service.route}>Explore this service <ArrowUpRight size={17} /></Link></div>
        </article></FadeIn>;
      })}</div>
    </div></section>
    <section className="services-platforms section-pad section-tint"><div className="container platforms-layout">
      <div><span className="eyebrow">Technology that fits</span><h2>Considered choices. Built for your next stage.</h2><p>We work with modern, proven tools and choose an approach that suits your customers, operations and long-term plans.</p></div>
      <div className="platform-list"><span><Globe2 />Responsive websites</span><span><Smartphone />iOS & Android</span><span><Cloud />Cloud deployment</span></div>
    </div></section>
    <CTA />
  </>;
}
