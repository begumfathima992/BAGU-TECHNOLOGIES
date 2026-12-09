import { Quote } from "lucide-react";
import { Reveal, stagger } from "../motion.jsx";
import SectionHeading from "../SectionHeading.jsx";
import { testimonials } from "../../data/testimonials.js";

// Renders only when data/testimonials.js contains real client feedback.
export default function Testimonials({ className = "section section--alt" }) {
  if (!testimonials.length) return null;
  return (
    <section className={className} aria-labelledby="testimonials-heading">
      <div className="container">
        <Reveal>
          <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="What our clients say" center />
        </Reveal>
        <div className="grid grid-3">
          {testimonials.map((item, index) => (
            <Reveal key={`${item.name}-${index}`} delay={stagger(index)}>
              <figure className="card testimonial-card">
                <Quote size={32} aria-hidden="true" />
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  {[item.role, item.company].filter(Boolean).join(", ")}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
