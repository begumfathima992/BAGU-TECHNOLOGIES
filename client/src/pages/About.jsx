import {
  ArrowUpRight, BriefcaseBusiness, Cloud, Code2, HeartHandshake, Layers3,
  MapPin, Smartphone
} from "lucide-react";
import { Link } from "react-router-dom";
import { FadeIn } from "../App.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import SEO from "../components/SEO.jsx";

const capabilities = [
  "Business websites", "E-commerce", "Mobile apps", "Custom software",
  "Booking systems", "Cloud & hosting"
];

export default function About() {
  return <>
    <SEO title="About Us" description="Meet Thareem, IT engineer and founder of Bagu Technologies Limited, a London-based digital solutions company." />
    <PageHero
      eyebrow="About Bagu Technologies"
      title="Technology should make business clearer, not more complicated."
      text="Bagu Technologies Limited is a London-based technology business founded by Thareem, an IT engineer focused on practical digital solutions."
    />

    <section className="about-main section-pad" id="story">
      <div className="container about-grid">
        <FadeIn>
          <div className="founder-photo-wrap">
            <img src="/images/founder.jpg" alt="Portrait placeholder; replace with Thareem’s approved founder photo" />
            <span className="photo-caption"><MapPin size={16} /> Bagu Technologies · London</span>
            <div className="founder-name-card">
              <span>Founder · IT Engineer</span>
              <strong>Thareem</strong>
            </div>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="about-copy">
            <span className="eyebrow">Founder-led technology</span>
            <h2>Practical engineering for the way businesses work.</h2>
            <p>Thareem is an IT engineer and founder of Bagu Technologies Limited. The company helps small and medium businesses plan, build and support digital products suited to real operational needs.</p>
            <p>Bagu’s work spans business websites and e-commerce, mobile applications, custom business software, cloud hosting and ongoing technical support.</p>
            <p>Every engagement starts by understanding the requirement, defining a useful scope and agreeing a clear way forward. The focus is on dependable solutions, open communication and support beyond launch.</p>
            <Link className="text-link" to="/contact">Discuss a project <ArrowUpRight size={17} /></Link>
          </div>
        </FadeIn>
      </div>
    </section>

    <section className="career-section section-pad section-tint">
      <div className="container career-grid">
        <FadeIn>
          <div className="career-intro">
            <span className="eyebrow">What we deliver</span>
            <h2>End-to-end IT solutions for growing businesses.</h2>
            <p>Choose the support you need—from a focused website project to a custom application and its cloud deployment.</p>
          </div>
        </FadeIn>
        <div className="career-list">
          <FadeIn>
            <article className="career-item">
              <span className="career-icon"><Code2 size={21} /></span>
              <div><span className="career-label">Web &amp; digital products</span>
                <h3>Websites and e-commerce</h3>
                <p>Business websites, online stores, booking experiences and the supporting dashboards businesses need to operate online.</p>
              </div>
            </article>
          </FadeIn>
          <FadeIn>
            <article className="career-item">
              <span className="career-icon"><Smartphone size={21} /></span>
              <div><span className="career-label">Applications &amp; software</span>
                <h3>Mobile apps and custom systems</h3>
                <p>Mobile applications and tailored business software designed around customer journeys and day-to-day workflows.</p>
              </div>
            </article>
          </FadeIn>
          <FadeIn>
            <article className="career-item">
              <span className="career-icon"><Cloud size={21} /></span>
              <div><span className="career-label">Cloud &amp; support</span>
                <h3>Deployment and ongoing care</h3>
                <p>Hosting, deployment, domain and email setup, plus practical technical support as a business evolves.</p>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>

    <section className="expertise-section section-pad" id="approach">
      <div className="container expertise-grid">
        <FadeIn>
          <div>
            <span className="eyebrow">Our capabilities</span>
            <h2>The right technology, matched to the problem.</h2>
            <p>Bagu brings digital services together so businesses can work with one technology partner from initial idea through delivery and support.</p>
            <div className="capability-tags capability-tags-large">{capabilities.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="about-approach-card">
            <div className="approach-heading"><Layers3 size={22} /><h3>Our approach</h3></div>
            <div className="approach-step"><span>01</span><p><strong>Understand</strong><br />Clarify the goal, users and practical constraints.</p></div>
            <div className="approach-step"><span>02</span><p><strong>Plan</strong><br />Agree a focused scope and a clear delivery path.</p></div>
            <div className="approach-step"><span>03</span><p><strong>Build &amp; support</strong><br />Test carefully, launch cleanly and support what comes next.</p></div>
          </div>
        </FadeIn>
      </div>
    </section>

    <section className="mission-section section-pad" id="values">
      <div className="container mission-panel">
        <FadeIn>
          <span className="eyebrow eyebrow-light">Our purpose</span>
          <h2>Make high-quality technology accessible to the businesses that need it.</h2>
          <p>Our mission is to help small and medium businesses in London and across the UK use dependable, well-built technology—without unnecessary complexity or inflated costs.</p>
          <div className="values-grid">
            <div><BriefcaseBusiness size={19} /><strong>Honest pricing</strong><span>Clear scope and straightforward conversations.</span></div>
            <div><Code2 size={19} /><strong>Fast, considered delivery</strong><span>Focused work, transparent progress and quality engineering.</span></div>
            <div><HeartHandshake size={19} /><strong>Long-term support</strong><span>A dependable partner well beyond launch day.</span></div>
          </div>
        </FadeIn>
      </div>
    </section>
    <CTA />
  </>;
}
