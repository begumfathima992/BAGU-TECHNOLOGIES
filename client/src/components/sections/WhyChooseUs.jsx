import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, stagger } from "../motion.jsx";
import { Icon } from "../icons.jsx";
import { WhyArt } from "../Illustrations.jsx";
import { reasons } from "../../data/content.js";

export default function WhyChooseUs({ className = "section section--alt" }) {
  return (
    <section className={className} aria-labelledby="why-heading">
      <div className="container why-layout">
        <Reveal className="why-intro">
          <span className="eyebrow">Why choose Codexa</span>
          <h2 id="why-heading">A technology partner you can rely on</h2>
          <p className="lead">We combine senior engineering with plain-English communication, so you get software that works and a team that is easy to work with.</p>
          <Link to="/about" className="text-link">More about us <ArrowRight size={18} /></Link>
          <div className="why-art"><WhyArt /></div>
        </Reveal>
        <ul className="why-grid">
          {reasons.map((reason, index) => (
            <Reveal as="li" key={reason.title} delay={stagger(index, 2)}>
              <div className="why-item">
                <span className="icon-box"><Icon name={reason.icon} size={24} /></span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
