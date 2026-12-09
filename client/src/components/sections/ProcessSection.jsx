import { Reveal } from "../motion.jsx";
import SectionHeading from "../SectionHeading.jsx";
import { ProcessArt } from "../Illustrations.jsx";
import { processSteps } from "../../data/content.js";

export default function ProcessSection({ className = "section section--alt" }) {
  return (
    <section className={className} aria-labelledby="process-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="process-heading"
            eyebrow="How we work"
            title="A clear process from first call to launch"
            text="Four straightforward stages, with your input at every step and no surprises on scope or cost."
            center
          />
        </Reveal>
        <ol className="process-grid">
          {processSteps.map((step, index) => (
            <Reveal as="li" className="process-step" key={step.title} delay={index * 0.1}>
              <div className="process-art">
                <ProcessArt type={step.art} />
                <span className="process-num" aria-hidden="true">{index + 1}</span>
              </div>
              <h3><span className="sr-only">Step {index + 1}: </span>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
