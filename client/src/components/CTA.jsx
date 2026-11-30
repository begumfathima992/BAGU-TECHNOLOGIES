import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return <section className="cta-section"><div className="container cta-panel">
    <div><span className="eyebrow eyebrow-light">Have a project in mind?</span><h2>Let’s engineer your next advantage.</h2><p>From a new digital product to a better business system, start with a clear technical conversation.</p></div>
    <Link to="/contact" className="button button-light">Get a free quote <ArrowUpRight size={17} /></Link>
    <MoveUpRight className="cta-decoration" size={140} strokeWidth={0.7} aria-hidden="true" />
  </div></section>;
}
