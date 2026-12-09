import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../motion.jsx";

export default function CTABanner({
  title = "Have a project in mind? Let’s talk.",
  text = "Tell us what you need and we will come back within one working day with practical next steps and a clear, fixed quote."
}) {
  return (
    <section className="cta-band navy-backdrop" aria-labelledby="cta-heading">
      <Reveal className="container cta-inner">
        <div>
          <h2 id="cta-heading">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="hero-actions">
          <Link to="/contact" className="btn btn--primary">Get a Free Quote <ArrowRight size={18} /></Link>
          <Link to="/portfolio" className="btn btn--outline-light">View Our Work</Link>
        </div>
      </Reveal>
    </section>
  );
}
