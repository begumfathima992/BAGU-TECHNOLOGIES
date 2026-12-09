import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

// Fades and lifts content into view once, the first time it scrolls on screen.
// With "reduce motion" switched on, content renders immediately with no animation.
export function Reveal({ as = "div", children, className = "", delay = 0, y = 24, ...rest }) {
  const reduceMotion = useReducedMotion();
  const classes = `reveal ${className}`.trim();
  if (reduceMotion) {
    const Tag = as;
    return <Tag className={classes} {...rest}>{children}</Tag>;
  }
  const MotionTag = m[as];
  return (
    <MotionTag
      className={classes}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

// Staggered delay for items in a grid row.
export const stagger = (index, perRow = 3) => (index % perRow) * 0.08;

// Counts up from 0 to `value` once, when it scrolls into view.
export function CountUp({ value, suffix = "", duration = 1 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setCurrent(value);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{current}{suffix}</span>
      <span className="sr-only">{value}{suffix}</span>
    </span>
  );
}
