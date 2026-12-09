import { Fragment } from "react";
import { Link } from "react-router-dom";
import { m, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EASE } from "./motion.jsx";

export function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 48h1440V18c-160 18-360 30-720 30S160 36 0 18z" />
    </svg>
  );
}

// Navy page header used on every inner page. Holds the page's single <h1>.
export default function PageHero({ eyebrow, title, text, breadcrumbs, actions, visual }) {
  const reduceMotion = useReducedMotion();
  const enter = (delay) => reduceMotion ? {} : {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay }
  };

  const copy = (
    <div>
      {breadcrumbs && (
        <m.nav aria-label="Breadcrumb" className="breadcrumb" {...enter(0)}>
          <ol>
            <li><Link to="/">Home</Link></li>
            {breadcrumbs.map((crumb, index) => (
              <Fragment key={crumb.label}>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
                <li>{index === breadcrumbs.length - 1 || !crumb.to
                  ? <span aria-current="page">{crumb.label}</span>
                  : <Link to={crumb.to}>{crumb.label}</Link>}</li>
              </Fragment>
            ))}
          </ol>
        </m.nav>
      )}
      {eyebrow && <m.span className="eyebrow" {...enter(0.05)}>{eyebrow}</m.span>}
      <m.h1 {...enter(0.1)}>{title}</m.h1>
      {text && <m.p {...enter(0.2)}>{text}</m.p>}
      {actions && <m.div className="hero-actions" {...enter(0.3)}>{actions}</m.div>}
    </div>
  );

  return (
    <section className="page-hero navy-backdrop">
      <div className="container">
        {visual ? (
          <div className="page-hero-grid">
            {copy}
            <m.div {...enter(0.25)}>{visual}</m.div>
          </div>
        ) : copy}
      </div>
      <Wave />
    </section>
  );
}
