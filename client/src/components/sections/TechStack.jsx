import { FaAws } from "react-icons/fa6";
import {
  SiCloudflare, SiDocker, SiExpress, SiFigma, SiMongodb, SiNextdotjs, SiNodedotjs,
  SiPostgresql, SiReact, SiRender, SiStripe, SiTypescript
} from "react-icons/si";
import { Reveal } from "../motion.jsx";
import SectionHeading from "../SectionHeading.jsx";

// Official technology logos (Simple Icons / Font Awesome brand sets). Edit this list to change the row.
const technologies = [
  ["React", SiReact],
  ["Next.js", SiNextdotjs],
  ["Node.js", SiNodedotjs],
  ["React Native", SiReact],
  ["TypeScript", SiTypescript],
  ["PostgreSQL", SiPostgresql],
  ["MongoDB", SiMongodb],
  ["AWS", FaAws],
  ["Docker", SiDocker],
  ["Express", SiExpress],
  ["Stripe", SiStripe],
  ["Cloudflare", SiCloudflare],
  ["Render", SiRender],
  ["Figma", SiFigma]
];

function TechList({ hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {technologies.map(([name, Logo]) => (
        <li className="tech-item" key={name}><Logo aria-hidden="true" />{name}</li>
      ))}
    </ul>
  );
}

export default function TechStack({ className = "section" }) {
  return (
    <section className={className} aria-labelledby="tech-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="tech-heading"
            eyebrow="Technologies"
            title="Modern, proven technology"
            text="We choose reliable, well-supported tools that keep your product fast, secure and easy to maintain."
            center
          />
        </Reveal>
      </div>
      <Reveal className="tech-marquee">
        <div className="tech-track">
          <TechList />
          <TechList hidden />
        </div>
      </Reveal>
    </section>
  );
}
