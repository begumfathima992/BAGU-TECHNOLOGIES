import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Cloud, Code2, HeartHandshake, Layers3, Smartphone, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeIn } from "../App.jsx";
import CTA from "../components/CTA.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SEO from "../components/SEO.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { projects } from "../data/projects.js";

const services = [
  { icon: Code2, title: "Web Development", path: "/services/websites", text: "High-performance websites, e-commerce platforms and operational dashboards." },
  { icon: Smartphone, title: "Mobile Applications", path: "/services/mobile-apps", text: "Cross-platform iOS and Android products designed for everyday use." },
  { icon: UsersRound, title: "Social Media Management", path: "/services/social-media", text: "Structured content, channel management and insight for your digital presence." },
  { icon: Braces, title: "Custom Software & SaaS", path: "/services/software", text: "Secure business systems shaped around your workflows and requirements." },
  { icon: Cloud, title: "Cloud & Hosting", path: "/services/software", text: "Cloud architecture, deployment and hosting built for reliable operation." }
];
const process = [
  ["01", "Discover", "We listen, ask the right questions and understand what success means to you."],
  ["02", "Design", "We shape a clear, accessible experience around your customers and goals."],
  ["03", "Build", "We develop, test and refine with you, keeping progress transparent."],
  ["04", "Launch", "We get your product live, set up and ready for real-world use."],
  ["05", "Support", "We stay in touch to maintain, improve and help you grow."]
];

export default function Home() {
  return <>
    <SEO title="Websites, Mobile Apps & Digital Growth for Businesses" description="Bagu Technologies builds websites, mobile apps and practical software for businesses in London and across the UK." />
    <section className="home-hero"><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> Independent digital engineering · London, UK</span>
        <h1>Technology that takes your business <span>further.</span></h1>
        <p>Bagu Technologies designs and engineers websites, mobile applications and custom software for organisations ready to grow with confidence.</p>
        <div className="hero-actions"><Link to="/contact" className="button">Get a Free Quote <ArrowUpRight size={18} /></Link><Link to="/our-work?view=projects" className="button button-outline"><span className="play-mark"><ArrowRight size={13} /></span> View Our Work</Link></div>
        <div className="hero-proof"><div className="proof-avatars" aria-hidden="true"><span>FE</span><span>BE</span><span>CL</span></div><p><strong>Full-stack delivery</strong><br />Product · Engineering · Cloud</p></div>
      </div>
      <div className="hero-visual"><img src="/images/about-team.webp" alt="A team collaborating around a laptop in a bright workplace" fetchPriority="high" />
        <div className="hero-image-note"><span className="note-icon"><Layers3 size={19} /></span><span><strong>Ideas to impact</strong><small>Digital, made practical</small></span><ArrowUpRight size={17} className="note-arrow" /></div>
        <div className="hero-sparkle sparkle-one" aria-hidden="true">✳</div><div className="hero-sparkle sparkle-two" aria-hidden="true">✳</div>
      </div>
    </div><a href="#intro" className="hero-scroll"><ArrowDown size={16} /> Scroll to explore</a></section>

    <section className="intro-section section-pad" id="intro"><div className="container intro-grid">
      <FadeIn><div className="intro-label"><span className="eyebrow">Built around your operation</span><span className="intro-number">01 / 04</span></div></FadeIn>
      <FadeIn><div className="intro-copy"><h2>We engineer software around how your business <span>works.</span></h2><p>From a new digital presence to a system that removes operational friction, we bring product thinking and full-stack engineering together—so technology solves a real business problem.</p><Link className="text-link" to="/about">Meet Bagu Technologies <ArrowUpRight size={17} /></Link></div></FadeIn>
    </div></section>

    <section className="services-section section-pad section-tint"><div className="container">
      <FadeIn><SectionHeading eyebrow="Our capabilities" title="Technology, from interface to infrastructure" text="A connected team for the digital products, platforms and cloud foundations your business depends on." /></FadeIn>
      <div className="services-grid">{services.map((service, i) => <FadeIn key={service.title}><ServiceCard {...service} /><span className="card-index">0{i + 1}</span></FadeIn>)}</div>
      <div className="section-bottom-link"><Link className="text-link" to="/services">Explore all services <ArrowRight size={17} /></Link></div>
    </div></section>

    <section className="featured-section section-pad"><div className="container">
      <FadeIn>      <div className="section-heading-row"><SectionHeading eyebrow="Selected work" title="Designed for use. Engineered to last." text="A selection of business platforms, websites and applications created to meet practical needs." /><Link className="text-link heading-link" to="/our-work?view=projects">See all projects <ArrowUpRight size={17} /></Link></div></FadeIn>
      <div className="project-grid">{projects.slice(0, 3).map((project) => <FadeIn key={project.title}><ProjectCard project={project} /></FadeIn>)}</div>
    </div></section>

    <section className="why-section section-pad section-tint"><div className="container why-grid">
      <FadeIn><div className="why-visual"><img src="/images/hero-team.webp" alt="A developer working at a laptop in a quiet office" loading="lazy" /><div className="why-stamp"><HeartHandshake size={22} /><span>Built around<br />your business</span></div></div></FadeIn>
      <FadeIn><div className="why-copy"><span className="eyebrow">The Bagu difference</span><h2>Senior-level thinking.<br /><span>Direct, personal delivery.</span></h2><p>Work directly with an experienced full-stack developer who understands how product decisions, architecture and business operations connect. Get a clear technical partner from discovery through to ongoing support.</p>
        <ul className="check-list"><li>End-to-end ownership from design to deployment</li><li>Clear scope, honest recommendations and pricing</li><li>Modern, maintainable technology choices</li><li>Practical support beyond launch</li></ul><Link to="/about" className="text-link">More about us <ArrowUpRight size={17} /></Link>
      </div></FadeIn>
    </div></section>

    <section className="process-section section-pad"><div className="container">
      <FadeIn><SectionHeading eyebrow="A simple process" title="From first conversation to what’s next" text="A clear path, collaborative at every stage." centered /></FadeIn>
      <div className="process-grid">{process.map(([n, name, text]) => <FadeIn key={n}><article className="process-step"><span className="process-number">{n}</span><div className="process-line" /><h3>{name}</h3><p>{text}</p></article></FadeIn>)}</div>
    </div></section>
    <CTA />
  </>;
}
