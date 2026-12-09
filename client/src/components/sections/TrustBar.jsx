import { CountUp, Reveal } from "../motion.jsx";
import { Icon } from "../icons.jsx";
import { stats } from "../../data/site.js";

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Why businesses trust Codexa">
      <div className="container">
        <Reveal className="trust-card">
          {stats.map((stat) => (
            <div className="trust-item" key={stat.label}>
              <span className="icon-box icon-box--orange"><Icon name={stat.icon} size={22} /></span>
              <div>
                <strong className="trust-value">
                  {typeof stat.value === "number" ? <CountUp value={stat.value} suffix={stat.suffix} /> : stat.text}
                </strong>
                <span className="trust-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
