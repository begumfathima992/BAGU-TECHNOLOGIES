import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { FadeIn } from "../App.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ReviewForm from "../components/ReviewForm.jsx";
import SEO from "../components/SEO.jsx";
import ServiceMockup from "../components/ServiceMockup.jsx";
import { services } from "../data/services.js";
import { projects } from "../data/projects.js";

import {
  BarChart3, BadgePercent, CalendarDays, Cloud, Compass, Globe2, LayoutDashboard,
  MousePointer2, PanelsTopLeft, PenTool, RefreshCw, Send, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, UserRound, Workflow
} from "lucide-react";

const icons = {
  Globe2, MousePointer2, ShoppingBag, CalendarDays, PanelsTopLeft, RefreshCw,
  Smartphone, BadgePercent, Workflow, Send, Compass, UserRound, PenTool,
  Sparkles, BarChart3, ShieldCheck, LayoutDashboard, Cloud
};

function relatedProjects(service) {
  const exact = projects.filter((project) => project.category === service.category);
  const linked = projects.filter((project) => project.relatedServices?.includes(service.key) && !exact.includes(project));
  return [...exact, ...linked].slice(0, 3);
}

function JourneyMiniMockup() {
  return <div className="journey-mini-mockup">
    <div className="journey-mini-head"><span>PROJECT SNAPSHOT</span><b>Delivery overview</b><small>Updated just now</small></div>
    <div className="journey-mini-chart"><span style={{ height: "36%" }} /><span style={{ height: "54%" }} /><span style={{ height: "45%" }} /><span style={{ height: "75%" }} /><span style={{ height: "62%" }} /><span style={{ height: "92%" }} /></div>
    <div className="journey-mini-foot"><span><i />Clear milestones</span><strong>On track <Check size={14} /></strong></div>
  </div>;
}

export default function ServicePage({ serviceKey }) {
  const service = services.find((item) => item.key === serviceKey);
  if (!service) return null;
  const related = relatedProjects(service);

  return <>
    <SEO title={`${service.title} | Services`} description={service.description} />
    <section className={`service-page-hero service-page-hero-${service.mockup}`}>
      <div className="container service-hero-grid">
        <div className="service-hero-copy">
          <div className="service-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/services">Services</Link><ChevronRight size={14} /><span>{service.title}</span></div>
          <span className="eyebrow">{service.type} · Built around your goals</span>
          <h1>{service.heroTitle}</h1>
          <p>{service.heroText}</p>
          <div className="hero-actions">
            <Link className="button" to={`/contact?topic=${service.key}`}>Get a quote <ArrowUpRight size={17} /></Link>
            <a className="button button-outline" href="#free-review">Free review <ArrowRight size={17} /></a>
          </div>
          <div className="service-hero-proof"><span><Check size={15} /></span><p><strong>Clear scope. Thoughtful delivery.</strong><br />A practical plan before work begins.</p></div>
        </div>
        <ServiceMockup type={service.mockup} />
      </div>
    </section>

    <section className="service-problems section-pad">
      <div className="container">
        <FadeIn><div className="section-heading"><span className="eyebrow">Start with the problem</span><h2>{service.problemTitle}</h2><p>{service.problemIntro}</p></div></FadeIn>
        <div className="problem-list">{service.problems.map((problem, index) => <FadeIn key={problem}><div className="problem-item"><span>{String(index + 1).padStart(2, "0")}</span><Check size={17} /><p>{problem}</p></div></FadeIn>)}</div>
      </div>
    </section>

    <section className="service-builds section-pad section-tint">
      <div className="container">
        <FadeIn><div className="section-heading centered"><span className="eyebrow">What we build</span><h2>Useful, well-made digital experiences.</h2><p>Start with the outcome you need. We will shape the features, technology and delivery around it.</p></div></FadeIn>
        <div className="build-grid">{service.builds.map((build, index) => {
          const Icon = icons[build.icon];
          return <FadeIn key={build.id}><article id={build.id} className="build-card"><span className="build-number">{String(index + 1).padStart(2, "0")}</span><span className="build-icon"><Icon size={22} /></span><h3>{build.title}</h3><p>{build.text}</p></article></FadeIn>;
        })}</div>
      </div>
    </section>

    <section className="service-journey section-pad">
      <div className="container">
        <FadeIn><div className="section-heading"><span className="eyebrow">How it works</span><h2>A clear path from first conversation to launch.</h2><p>Good delivery is collaborative and transparent. You know what is happening, what comes next and where decisions are needed.</p></div></FadeIn>
        <div className="journey-layout"><div className="journey-timeline">{service.journey.map(([title, text], index) => <FadeIn key={title}><article className="journey-step"><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></article></FadeIn>)}</div><FadeIn><JourneyMiniMockup /></FadeIn></div>
      </div>
    </section>

    <section className="service-related section-pad section-tint">
      <div className="container">
        <div className="section-heading-row"><FadeIn><div className="section-heading"><span className="eyebrow">Selected work</span><h2>Digital projects, made for real needs.</h2><p>Explore examples of the platforms, websites and tools we have worked on.</p></div></FadeIn><Link className="text-link heading-link" to="/our-work?view=projects">View all work <ArrowUpRight size={16} /></Link></div>
        <div className="project-grid related-project-grid">{related.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </div>
    </section>

    <section className="service-review section-pad" id="free-review">
      <div className="container review-layout">
        <FadeIn><div className="review-intro"><span className="eyebrow">A useful first step</span><h2>Get a clear view of what could work better.</h2><p>Share your website or social profile and the main challenge you want to solve. We will review the details and come back with practical recommendations—without pressure to proceed.</p><div className="review-promise"><Check size={17} /><span>We reply within one working day.</span></div></div></FadeIn>
        <FadeIn><ReviewForm service={service.title} /></FadeIn>
      </div>
    </section>

    <section className="service-closing-cta"><div className="container closing-cta-panel">
      <div><span className="eyebrow eyebrow-light">A straightforward next step</span><h2>Know the scope and cost before work starts.</h2><p>Before we begin, you receive a fixed, itemised quote that sets out the work, deliverables and agreed milestones.</p></div>
      <div className="closing-cta-actions"><Link className="button button-light" to={`/contact?topic=${service.key}`}>Get a quote <ArrowUpRight size={17} /></Link><Link className="closing-text-link" to="/contact">Book a free consultation <ArrowRight size={16} /></Link></div>
      <div className="what-next"><span>What happens next</span><ol><li><b>01</b> We listen to your goals</li><li><b>02</b> We shape the right scope</li><li><b>03</b> You review a clear quote</li></ol></div>
    </div></section>
  </>;
}
