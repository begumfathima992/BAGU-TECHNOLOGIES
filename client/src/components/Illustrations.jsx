// Small decorative SVG illustrations (process steps, "why choose us").
// Colours come from the CSS variables through the .f-* / .s-* helper classes.

function Discover() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <rect x="18" y="14" width="64" height="84" rx="8" className="f-soft" />
      <rect x="18" y="14" width="64" height="84" rx="8" fill="none" className="s-navy2" strokeWidth="2.5" />
      <rect x="28" y="28" width="30" height="5" rx="2.5" className="f-navy2" />
      <rect x="28" y="40" width="44" height="4" rx="2" className="f-line2" />
      <rect x="28" y="50" width="38" height="4" rx="2" className="f-line2" />
      <rect x="28" y="60" width="24" height="4" rx="2" className="f-line2" />
      <circle cx="74" cy="70" r="18" className="f-white" />
      <circle cx="74" cy="70" r="18" fill="none" className="s-orange" strokeWidth="5" />
      <path d="M87 83 L102 98" className="s-navy" strokeWidth="7" strokeLinecap="round" />
      <path d="M67 70 a7 7 0 0 1 7 -7" fill="none" className="s-orange" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function Design() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <rect x="12" y="18" width="84" height="70" rx="8" className="f-white" />
      <rect x="12" y="18" width="84" height="70" rx="8" fill="none" className="s-navy2" strokeWidth="2.5" />
      <rect x="20" y="26" width="68" height="10" rx="3" className="f-orange" />
      <rect x="20" y="42" width="30" height="38" rx="4" className="f-soft" />
      <rect x="56" y="42" width="32" height="6" rx="3" className="f-navy2" />
      <rect x="56" y="54" width="26" height="4" rx="2" className="f-line2" />
      <rect x="56" y="64" width="20" height="10" rx="3" className="f-orange-soft" />
      <path d="M78 104 L104 78 L110 84 L84 110 L74 112 Z" className="f-navy" />
      <path d="M104 78 L110 84" className="s-orange" strokeWidth="4" strokeLinecap="round" />
      <circle cx="26" cy="102" r="6" className="f-orange" />
      <circle cx="44" cy="102" r="6" className="f-navy2" />
      <circle cx="62" cy="102" r="6" className="f-line2" />
    </svg>
  );
}

function Develop() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <rect x="10" y="20" width="100" height="78" rx="10" className="f-navy" />
      <circle cx="22" cy="31" r="3" className="f-orange" />
      <circle cx="32" cy="31" r="3" className="f-ondark" opacity="0.5" />
      <circle cx="42" cy="31" r="3" className="f-ondark" opacity="0.5" />
      <rect x="20" y="46" width="22" height="5" rx="2.5" className="f-orange" />
      <rect x="46" y="46" width="34" height="5" rx="2.5" className="f-white" opacity="0.85" />
      <rect x="28" y="58" width="30" height="5" rx="2.5" className="f-ondark" opacity="0.6" />
      <rect x="62" y="58" width="22" height="5" rx="2.5" className="f-orange" opacity="0.8" />
      <rect x="28" y="70" width="44" height="5" rx="2.5" className="f-ondark" opacity="0.6" />
      <rect x="20" y="82" width="16" height="5" rx="2.5" className="f-white" opacity="0.85" />
      <circle cx="94" cy="92" r="18" className="f-orange" />
      <path d="M88 86 l-6 6 l6 6 M100 86 l6 6 l-6 6" fill="none" className="s-white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Launch() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path d="M12 100 H108" className="s-line2" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="16" y="76" width="14" height="24" rx="3" className="f-soft" />
      <rect x="36" y="64" width="14" height="36" rx="3" className="f-soft" />
      <path d="M78 18 C92 26 96 44 90 62 L70 62 C64 44 68 26 78 18 Z" className="f-navy2" />
      <circle cx="80" cy="40" r="6" className="f-white" />
      <circle cx="80" cy="40" r="3" className="f-orange" />
      <path d="M70 52 L60 66 L70 64 Z" className="f-navy" />
      <path d="M90 52 L100 66 L90 64 Z" className="f-navy" />
      <path d="M72 64 Q80 92 88 64 Z" className="f-orange" />
      <path d="M76 64 Q80 80 84 64 Z" className="f-orange-soft" />
      <circle cx="30" cy="30" r="2.5" className="f-orange" />
      <circle cx="104" cy="24" r="2" className="f-navy2" />
      <circle cx="52" cy="20" r="2" className="f-line2" />
    </svg>
  );
}

const processArt = { discover: Discover, design: Design, develop: Develop, launch: Launch };

export function ProcessArt({ type }) {
  const Art = processArt[type] || Discover;
  return <Art />;
}

export function WhyArt() {
  return (
    <svg viewBox="0 0 420 300" aria-hidden="true" focusable="false" className="mockup">
      <rect x="20" y="30" width="300" height="230" rx="14" className="f-white" />
      <rect x="20.75" y="30.75" width="298.5" height="228.5" rx="13.25" fill="none" className="s-line" strokeWidth="1.5" />
      <rect x="44" y="56" width="120" height="10" rx="5" className="f-navy" />
      <rect x="44" y="74" width="180" height="7" rx="3.5" className="f-line2" />
      {[0, 1, 2, 3].map((i) => {
        const y = 104 + i * 36;
        return (
          <g key={i}>
            <rect x="44" y={y} width="252" height="26" rx="7" className={i === 0 ? "f-orange-soft" : "f-bg"} />
            <circle cx="60" cy={y + 13} r="8" className="f-orange" />
            <path d={`M56 ${y + 13} l3 3 l5 -6`} fill="none" className="s-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="76" y={y + 10} width={[130, 110, 150, 96][i]} height="6" rx="3" className="f-navy2" opacity="0.8" />
          </g>
        );
      })}
      <path d="M330 92 L384 112 V158 C384 196 360 222 330 236 C300 222 276 196 276 158 V112 Z" className="f-navy" />
      <path d="M330 106 L372 122 V158 C372 188 354 208 330 220 Z" className="f-navy2" />
      <path d="M310 160 l14 14 l28 -30" fill="none" className="s-orange" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
