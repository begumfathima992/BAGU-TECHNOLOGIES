import { m, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { LaptopFrame, PhoneFrame, ScreenApp, ScreenDashboard } from "../Mockups.jsx";
import { EASE } from "../motion.jsx";

// Animated hero composition: laptop dashboard, phone app, code window and a status badge.
// Each layer fades in on load, then floats gently (disabled for reduced motion).
function Layer({ className, delay, floatDistance = 10, floatDuration = 6, children }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={`hv-layer ${className}`}>{children}</div>;
  return (
    <m.div
      className={`hv-layer ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: [0, -floatDistance, 0] }}
      transition={{
        opacity: { duration: 0.7, delay, ease: EASE },
        y: { duration: floatDuration, delay: delay + 0.7, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      {children}
    </m.div>
  );
}

export default function HeroGraphic() {
  return (
    <div className="hero-visual" role="img" aria-label="Illustration of a business dashboard on a laptop, a mobile app and a code editor">
      <Layer className="hv-laptop" delay={0.3} floatDistance={8} floatDuration={7}>
        <LaptopFrame><ScreenDashboard animated /></LaptopFrame>
      </Layer>
      <Layer className="hv-phone" delay={0.5} floatDistance={12} floatDuration={6}>
        <PhoneFrame><ScreenApp /></PhoneFrame>
      </Layer>
      <Layer className="hv-code" delay={0.65} floatDistance={9} floatDuration={6.5}>
        <div className="hv-code-dots" aria-hidden="true"><span /><span /><span /></div>
        <pre aria-hidden="true">
          <span className="c">{"// ship it"}</span>{"\n"}
          <span className="k">const</span> app = <span className="k">await</span> build({"{"}{"\n"}
          {"  "}platform: <span className="s">"web + mobile"</span>,{"\n"}
          {"  "}secure: <span className="k">true</span>,{"\n"}
          {"});"}{"\n"}
          <span className="k">await</span> deploy(app);
        </pre>
      </Layer>
      <Layer className="hv-badge" delay={0.8} floatDistance={7} floatDuration={5.5}>
        <span className="icon-box" aria-hidden="true"><CheckCircle2 size={20} /></span>
        <span><strong>Deployed</strong><small>All checks passed</small></span>
      </Layer>
    </div>
  );
}
