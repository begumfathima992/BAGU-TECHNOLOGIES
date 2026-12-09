import { Link } from "react-router-dom";
import { ArrowRight, BadgePoundSterling, HeartHandshake, Timer } from "lucide-react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { Reveal, stagger } from "../components/motion.jsx";
import { Mockup } from "../components/Mockups.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";
import CTABanner from "../components/sections/CTABanner.jsx";

const values = [
  { icon: BadgePoundSterling, title: "Honest pricing", text: "A clear scope and a fixed, itemised quote before work begins, with straightforward conversations throughout." },
  { icon: Timer, title: "Fast, considered delivery", text: "Focused work in short stages, transparent progress and quality engineering at every step." },
  { icon: HeartHandshake, title: "Long-term support", text: "A dependable partner well beyond launch day, with hosting, maintenance and improvements." }
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Codexa is a London-based software development company founded by Fathima, an IT engineer with 9 years of experience, building websites, apps and custom software for UK businesses."
      />
      <PageHero
        breadcrumbs={[{ label: "About" }]}
        eyebrow="About Codexa"
        title="Technology should make business simpler, not more complicated"
        text="Codexa is a London-based software company that helps small and medium businesses plan, build and run the digital products they need to grow."
      />

      <section className="section" aria-labelledby="story-heading">
        <div className="container about-story">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 id="story-heading">Practical engineering for the way businesses really work</h2>
            <p className="lead">Codexa was founded by Fathima, an IT engineer with 9 years of experience in the IT industry, focused on practical digital solutions that fit how a business actually operates.</p>
            <p>Today we design and build business websites, online stores, mobile apps, custom business systems and the cloud infrastructure behind them, all from one team based on Green Street in East London.</p>
            <p>Every engagement starts by understanding the problem, agreeing a useful scope and a clear price, and then delivering in visible stages. We focus on dependable solutions, open communication and support long after go-live.</p>
            <div className="founder-card">
              <span className="founder-avatar" aria-hidden="true">F</span>
              <div>
                <strong>Fathima</strong>
                <span>Founder &amp; IT Engineer · 9 years of IT experience</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="visual-panel"><Mockup type="web" variant={0} /></div>
          </Reveal>
        </div>
      </section>

      <section className="section navy-backdrop" aria-labelledby="mission-heading">
        <Reveal className="container mission">
          <span className="eyebrow">Our mission</span>
          <h2 id="mission-heading">Make high-quality technology accessible to the businesses that need it</h2>
          <p>We help organisations in London and across the UK use dependable, well-built technology, without unnecessary complexity or inflated costs.</p>
        </Reveal>
      </section>

      <section className="section section--alt" aria-labelledby="values-heading">
        <div className="container">
          <Reveal>
            <SectionHeading id="values-heading" eyebrow="Our values" title="How we work with every client" center />
          </Reveal>
          <div className="grid grid-3">
            {values.map(({ icon: ValueIcon, title, text }, index) => (
              <Reveal key={title} delay={stagger(index)}>
                <article className="card card--hover value-card">
                  <span className="icon-box"><ValueIcon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs className="section" />

      <CTABanner
        title="Ready to start your project?"
        text="Book a free, no-obligation call. We will listen, ask the right questions and send a clear plan and quote."
      />
    </>
  );
}
