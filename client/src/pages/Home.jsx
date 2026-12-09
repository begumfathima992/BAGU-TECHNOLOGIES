import { Link } from "react-router-dom";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SEO from "../components/SEO.jsx";
import { Wave } from "../components/PageHero.jsx";
import { EASE } from "../components/motion.jsx";
import HeroGraphic from "../components/sections/HeroGraphic.jsx";
import TrustBar from "../components/sections/TrustBar.jsx";
import ServicesGrid from "../components/sections/ServicesGrid.jsx";
import ProcessSection from "../components/sections/ProcessSection.jsx";
import FeaturedWork from "../components/sections/FeaturedWork.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";
import TechStack from "../components/sections/TechStack.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";

const heroPoints = ["Fixed, itemised quotes", "UK-based team", "Support after launch"];

function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay) => reduceMotion ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay }
  };
  return (
    <section className="hero navy-backdrop" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <m.span className="eyebrow" {...enter(0)}>Software development company · London</m.span>
          <m.h1 id="hero-heading" {...enter(0.1)}>
            Software, Web &amp; Mobile Solutions That <span className="text-accent">Grow Your Business</span>
          </m.h1>
          <m.p className="hero-sub" {...enter(0.2)}>
            Codexa designs, builds and supports websites, mobile apps and custom business systems for ambitious UK organisations, from first idea to launch and beyond.
          </m.p>
          <m.div className="hero-actions" {...enter(0.3)}>
            <Link to="/contact" className="btn btn--primary">Get a Free Quote <ArrowRight size={18} /></Link>
            <Link to="/portfolio" className="btn btn--outline-light">View Our Work</Link>
          </m.div>
          <m.ul className="hero-points" {...enter(0.4)}>
            {heroPoints.map((point) => <li key={point}><Check size={18} aria-hidden="true" />{point}</li>)}
          </m.ul>
        </div>
        <HeroGraphic />
      </div>
      <Wave />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SEO description="Codexa is a London software development company building websites, mobile apps, custom business software and e-commerce for UK businesses. Get a free quote." />
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <ProcessSection />
      <FeaturedWork />
      <WhyChooseUs />
      <TechStack />
      <Testimonials />
      <CTABanner />
      <ContactSection className="section" />
    </>
  );
}
