// Lightweight SVG device mockups used for the hero, services and portfolio.
// Screens are drawn on a fixed grid (480×300 for desktop, 200×420 for phones)
// and dropped into a frame, so they scale cleanly at any size.
// All colours come from the CSS variables via the .f-* / .s-* helper classes.

const T = ({ x, y, size = 10, weight = 700, cls = "f-navy", anchor, children }) => (
  <text x={x} y={y} className={`svg-text ${cls}`} fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>
);
const Bar = ({ x, y, w, h = 6, cls = "f-line2", r, opacity }) => (
  <rect x={x} y={y} width={w} height={h} rx={r ?? h / 2} className={cls} opacity={opacity} />
);
const Check = ({ x, y, cls = "s-white", w = 2 }) => (
  <path d={`M${x - 4} ${y} l3 3 l5 -6`} fill="none" className={cls} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

/* ---------------------------------------------------------------- Frames */
export function BrowserFrame({ children, url = "yourbusiness.co.uk" }) {
  return (
    <svg className="mockup" viewBox="0 0 480 328" aria-hidden="true" focusable="false">
      <rect width="480" height="328" rx="10" className="f-white" />
      <rect width="480" height="28" rx="10" className="f-bg" />
      <rect y="14" width="480" height="14" className="f-bg" />
      <circle cx="16" cy="14" r="4" className="f-orange" />
      <circle cx="29" cy="14" r="4" className="f-line2" />
      <circle cx="42" cy="14" r="4" className="f-line2" />
      <rect x="150" y="7" width="180" height="14" rx="7" className="f-white s-line" />
      <T x="240" y="17" size={7.5} weight={500} cls="f-muted" anchor="middle">{url}</T>
      <svg x="0" y="28" width="480" height="300" viewBox="0 0 480 300">{children}</svg>
      <rect x="0.5" y="0.5" width="479" height="327" rx="10" fill="none" className="s-line" />
      <rect y="28" width="480" height="1" className="f-line" />
    </svg>
  );
}

export function PhoneFrame({ children }) {
  return (
    <svg className="mockup" viewBox="0 0 220 440" aria-hidden="true" focusable="false">
      <rect x="-2" y="96" width="4" height="34" rx="2" className="f-navy2" />
      <rect x="218" y="120" width="4" height="56" rx="2" className="f-navy2" />
      <rect width="220" height="440" rx="34" className="f-navy" />
      <rect x="0.75" y="0.75" width="218.5" height="438.5" rx="33.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <svg x="10" y="10" width="200" height="420" viewBox="0 0 200 420">
        <rect width="200" height="420" rx="26" className="f-white" />
        {children}
      </svg>
      <rect x="80" y="20" width="60" height="16" rx="8" className="f-navy" />
    </svg>
  );
}

export function LaptopFrame({ children }) {
  return (
    <svg className="mockup" viewBox="0 0 600 386" aria-hidden="true" focusable="false">
      <rect x="44" y="0" width="512" height="346" rx="16" className="f-navy2" />
      <rect x="44.75" y="0.75" width="510.5" height="344.5" rx="15.5" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <circle cx="300" cy="9" r="2.5" className="f-ondark" opacity="0.5" />
      <svg x="56" y="18" width="488" height="305" viewBox="0 0 480 300" preserveAspectRatio="none">{children}</svg>
      <path d="M0 346 H600 V354 L588 376 Q584 384 572 384 H28 Q16 384 12 376 L0 354 Z" className="f-line2" />
      <rect x="0" y="346" width="600" height="8" rx="3" className="f-line" />
      <rect x="262" y="346" width="76" height="6" rx="3" className="f-line2" />
    </svg>
  );
}

/* ------------------------------------------------------- Desktop screens */
export function ScreenDashboard({ variant = 0, animated = false }) {
  const menu = [44, 30, 52, 38, 46, 34];
  const kpis = variant === 1
    ? [["Bookings", "1,284"], ["Occupancy", "86%"], ["Points issued", "24.1k"]]
    : variant === 2
      ? [["Properties", "312"], ["Collected", "£84.6k"], ["Overdue", "7"]]
      : [["Revenue", "£48.2k"], ["Active users", "2,390"], ["Tasks done", "96%"]];
  return (
    <g>
      <rect width="480" height="300" className="f-bg" />
      {/* sidebar */}
      <rect width="96" height="300" className="f-navy" />
      <rect x="14" y="16" width="14" height="14" rx="4" className="f-orange" />
      <Bar x={34} y={19.5} w={42} h={7} cls="f-white" opacity={0.9} />
      {menu.map((w, i) => {
        const y = 54 + i * 24;
        const active = i === 0;
        return (
          <g key={y}>
            {active && <rect x="8" y={y - 7} width="80" height="21" rx="6" className="f-navy2" />}
            <rect x="17" y={y} width="8" height="8" rx="2" className={active ? "f-orange" : "f-ondark"} opacity={active ? 1 : 0.5} />
            <Bar x={32} y={y + 1} w={w} h={6} cls={active ? "f-white" : "f-ondark"} opacity={active ? 1 : 0.45} />
          </g>
        );
      })}
      {/* top bar */}
      <rect x="96" width="384" height="40" className="f-white" />
      <rect x="96" y="40" width="384" height="1" className="f-line" />
      <Bar x={112} y={16} w={86} h={9} cls="f-navy" r={3} />
      <rect x="318" y="12" width="110" height="16" rx="8" className="f-bg s-line" />
      <circle cx="456" cy="20" r="9" className="f-navy2" />
      {/* KPI cards */}
      {kpis.map(([label, value], i) => {
        const x = 112 + i * 120;
        return (
          <g key={label}>
            <rect x={x} y="54" width="108" height="60" rx="8" className="f-white s-line" />
            <T x={x + 12} y={70} size={7} weight={600} cls="f-muted">{label}</T>
            <T x={x + 12} y={90} size={14} weight={800}>{value}</T>
            <rect x={x + 12} y="98" width="30" height="8" rx="4" className="f-orange-soft" />
            <path d={`M${x + 60} 100 l8 -6 l8 3 l8 -10 l12 -4`} fill="none" className={i === 1 ? "s-navy2" : "s-orange"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {/* main chart */}
      <rect x="112" y="126" width="236" height="162" rx="8" className="f-white s-line" />
      <Bar x={124} y={138} w={74} h={7} cls="f-navy2" r={3} />
      <circle cx="296" cy="141.5" r="3" className="f-orange" />
      <Bar x={302} y={139} w={34} h={5} />
      {[176, 204, 232, 260].map((y) => <rect key={y} x="124" y={y} width="212" height="1" className="f-line" />)}
      {variant === 1 ? (
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const h = [44, 62, 50, 80, 68, 96, 74, 104][i];
          return <rect key={i} x={130 + i * 26} y={276 - h} width="16" height={h} rx="3" className={i === 7 ? "f-orange" : "f-navy2"} opacity={i === 7 ? 1 : 0.85} />;
        })
      ) : (
        <>
          <path d="M124 252 C146 244 160 220 184 226 S220 198 244 204 S280 174 302 180 S326 152 336 148 L336 276 L124 276 Z" className="f-orange" opacity="0.1" />
          <path className={animated ? "hv-chart-line" : undefined} d="M124 252 C146 244 160 220 184 226 S220 198 244 204 S280 174 302 180 S326 152 336 148" fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M124 262 C150 258 170 246 196 250 S236 232 262 236 S300 214 336 206" fill="none" className="s-navy2" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
          <circle cx="336" cy="148" r="4" className="f-white s-orange" strokeWidth="2.5" />
        </>
      )}
      {/* side card */}
      <rect x="356" y="126" width="112" height="162" rx="8" className="f-white s-line" />
      <Bar x={368} y={138} w={50} h={7} cls="f-navy2" r={3} />
      <circle cx="412" cy="190" r="26" fill="none" className="s-line" strokeWidth="10" />
      <circle cx="412" cy="190" r="26" fill="none" className="s-orange" strokeWidth="10" strokeDasharray="104 164" transform="rotate(-90 412 190)" strokeLinecap="round" />
      <T x={412} y={194} size={11} weight={800} anchor="middle">64%</T>
      {[234, 252, 270].map((y, i) => (
        <g key={y}>
          <circle cx="372" cy={y} r="3.5" className={i === 0 ? "f-orange" : i === 1 ? "f-navy2" : "f-line2"} />
          <Bar x={382} y={y - 3} w={[48, 38, 44][i]} h={6} />
        </g>
      ))}
    </g>
  );
}

export function ScreenWeb({ variant = 0 }) {
  const nav = (dark) => (
    <g>
      <rect width="480" height="40" className={dark ? "f-navy" : "f-white"} />
      <rect x="22" y="14" width="12" height="12" rx="3" className="f-orange" />
      <Bar x={40} y={16} w={46} h={8} cls={dark ? "f-white" : "f-navy"} r={3} />
      {[0, 1, 2, 3].map((i) => <Bar key={i} x={248 + i * 40} y={18} w={28} h={5} cls={dark ? "f-ondark" : "f-line2"} opacity={dark ? 0.6 : 1} />)}
      <rect x="412" y="12" width="48" height="16" rx="5" className="f-orange" />
    </g>
  );
  const cards = (y, n = 3, dark = false) => {
    const w = n === 3 ? 136 : 100;
    const gap = n === 3 ? 16 : 12;
    return Array.from({ length: n }).map((_, i) => {
      const x = 24 + i * (w + gap);
      return (
        <g key={i}>
          <rect x={x} y={y} width={w} height="84" rx="8" className={dark ? "f-navy2" : "f-white s-line"} />
          <rect x={x + 12} y={y + 12} width="20" height="20" rx="6" className={i === 1 ? "f-orange-soft" : "f-soft"} />
          <Bar x={x + 12} y={y + 42} w={w * 0.55} h={7} cls="f-navy" r={3} />
          <Bar x={x + 12} y={y + 56} w={w * 0.75} h={5} />
          <Bar x={x + 12} y={y + 66} w={w * 0.6} h={5} />
        </g>
      );
    });
  };

  if (variant === 1) {
    return (
      <g>
        <rect width="480" height="300" className="f-white" />
        {nav(false)}
        <rect y="40" width="480" height="132" className="f-bg" />
        <Bar x={196} y={60} w={88} h={8} cls="f-orange-soft" />
        <Bar x={120} y={78} w={240} h={14} cls="f-navy" r={4} />
        <Bar x={150} y={98} w={180} h={14} cls="f-navy" r={4} />
        <Bar x={160} y={122} w={160} h={6} />
        <rect x="186" y="140" width="52" height="18" rx="5" className="f-orange" />
        <rect x="244" y="140" width="52" height="18" rx="5" className="f-white s-line2" />
        <rect x="24" y="186" width="432" height="120" rx="10" className="f-navy2" />
        <circle cx="400" cy="230" r="36" className="f-orange" opacity="0.9" />
        <rect x="48" y="206" width="150" height="64" rx="8" className="f-white" opacity="0.12" />
        <Bar x={60} y={220} w={90} h={8} cls="f-white" r={3} />
        <Bar x={60} y={236} w={120} h={5} cls="f-ondark" opacity={0.7} />
        <Bar x={60} y={246} w={100} h={5} cls="f-ondark" opacity={0.7} />
      </g>
    );
  }
  if (variant === 2) {
    return (
      <g>
        <rect width="480" height="300" className="f-white" />
        {nav(false)}
        <rect x="24" y="58" width="196" height="128" rx="10" className="f-orange-soft" />
        <circle cx="122" cy="120" r="38" className="f-orange" opacity="0.85" />
        <rect x="70" y="140" width="104" height="30" rx="6" className="f-navy2" />
        <Bar x={244} y={70} w={70} h={7} cls="f-orange-soft" />
        <Bar x={244} y={88} w={200} h={13} cls="f-navy" r={4} />
        <Bar x={244} y={106} w={160} h={13} cls="f-navy" r={4} />
        <Bar x={244} y={130} w={190} h={5} />
        <Bar x={244} y={140} w={170} h={5} />
        <rect x="244" y="156" width="64" height="20" rx="5" className="f-orange" />
        <rect y="204" width="480" height="96" className="f-bg" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <T x={60 + i * 120} y={240} size={15} weight={800} anchor="middle">{["12+", "98%", "24/7", "5★"][i]}</T>
            <Bar x={36 + i * 120} y={250} w={48} h={5} />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      <rect width="480" height="300" className="f-white" />
      {nav(true)}
      <rect y="40" width="480" height="140" className="f-navy" />
      <Bar x={24} y={66} w={62} h={6} cls="f-orange" opacity={0.9} />
      <Bar x={24} y={82} w={190} h={14} cls="f-white" r={4} />
      <Bar x={24} y={102} w={150} h={14} cls="f-white" r={4} />
      <Bar x={24} y={126} w={170} h={5} cls="f-ondark" opacity={0.6} />
      <Bar x={24} y={136} w={140} h={5} cls="f-ondark" opacity={0.6} />
      <rect x="24" y="150" width="60" height="18" rx="5" className="f-orange" />
      <rect x="90" y="150" width="56" height="18" rx="5" fill="none" stroke="rgba(255,255,255,0.45)" />
      <rect x="262" y="58" width="196" height="106" rx="8" className="f-navy2" />
      <rect x="276" y="72" width="80" height="44" rx="6" className="f-white" opacity="0.1" />
      <path d="M276 150 l30 -18 l24 10 l30 -24 l30 8 l42 -26" fill="none" className="s-orange" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="420" cy="84" r="12" className="f-orange" opacity="0.9" />
      {cards(196)}
    </g>
  );
}

export function ScreenShop({ variant = 0 }) {
  const product = (x, y, w, i) => {
    const cx = x + w / 2;
    const shapes = [
      <g key="s"><rect x={cx - 26} y={y + 36} width="52" height="22" rx="7" className="f-navy2" /><rect x={cx - 30} y={y + 30} width="12" height="28" rx="5" className="f-navy2" /><rect x={cx + 18} y={y + 30} width="12" height="28" rx="5" className="f-navy2" /><rect x={cx - 24} y={y + 58} width="4" height="8" className="f-navy" /><rect x={cx + 20} y={y + 58} width="4" height="8" className="f-navy" /></g>,
      <g key="l"><circle cx={cx} cy={y + 32} r="14" className="f-orange" /><rect x={cx - 2} y={y + 46} width="4" height="18" className="f-navy2" /><rect x={cx - 12} y={y + 64} width="24" height="5" rx="2" className="f-navy2" /></g>,
      <g key="b"><rect x={cx - 12} y={y + 22} width="24" height="44" rx="8" className="f-soft s-navy2" strokeWidth="2" /><rect x={cx - 6} y={y + 16} width="12" height="8" rx="2" className="f-navy2" /><rect x={cx - 12} y={y + 38} width="24" height="10" className="f-orange" opacity="0.9" /></g>,
      <g key="c"><rect x={cx - 18} y={y + 22} width="36" height="30" rx="6" className="f-orange-soft s-orange" strokeWidth="2" /><rect x={cx - 18} y={y + 50} width="36" height="6" rx="2" className="f-navy2" /><rect x={cx - 16} y={y + 56} width="4" height="12" className="f-navy" /><rect x={cx + 12} y={y + 56} width="4" height="12" className="f-navy" /></g>
    ];
    return (
      <g key={`${x}-${y}`}>
        <rect x={x} y={y} width={w} height="84" rx="8" className="f-bg s-line" />
        {shapes[i % 4]}
        <Bar x={x + 2} y={y + 94} w={w * 0.7} h={7} cls="f-navy" r={3} />
        <T x={x + 2} y={y + 117} size={10} weight={800} cls="f-orange">{["£249", "£59", "£24", "£139"][i % 4]}</T>
      </g>
    );
  };
  return (
    <g>
      <rect width="480" height="300" className="f-white" />
      <rect width="480" height="38" className="f-white" />
      <rect y="38" width="480" height="1" className="f-line" />
      <Bar x={22} y={15} w={56} h={9} cls="f-navy" r={3} />
      {[0, 1, 2].map((i) => <Bar key={i} x={200 + i * 40} y={17} w={28} h={5} />)}
      <rect x="330" y="11" width="90" height="16" rx="8" className="f-bg s-line" />
      <circle cx="450" cy="19" r="9" className="f-soft" />
      <circle cx="456" cy="12" r="4.5" className="f-orange" />
      {variant === 1 ? (
        <>
          <rect x="20" y="52" width="100" height="236" rx="8" className="f-bg" />
          <Bar x={32} y={66} w={50} h={7} cls="f-navy" r={3} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="32" y={84 + i * 20} width="9" height="9" rx="2" className={i === 1 ? "f-orange" : "f-white s-line2"} />
              <Bar x={48} y={86 + i * 20} w={[46, 38, 52, 30, 42][i]} h={5} />
            </g>
          ))}
          {[0, 1, 2].map((i) => product(136 + i * 112, 52, 100, i + 1))}
          {[0, 1, 2].map((i) => product(136 + i * 112, 186, 100, i + 3))}
        </>
      ) : (
        <>
          <rect x="20" y="50" width="440" height="72" rx="10" className="f-navy" />
          <Bar x={38} y={66} w={56} h={6} cls="f-orange" />
          <Bar x={38} y={80} w={150} h={11} cls="f-white" r={3} />
          <rect x="38" y="98" width="58" height="14" rx="4" className="f-orange" />
          <circle cx="396" cy="86" r="26" className="f-orange" opacity="0.9" />
          <rect x="340" y="88" width="40" height="22" rx="6" className="f-navy2" />
          {[0, 1, 2, 3].map((i) => product(20 + i * 112, 136, 100, i))}
        </>
      )}
    </g>
  );
}

export function ScreenCloud() {
  const steps = ["Build", "Test", "Deploy", "Live"];
  return (
    <g>
      <rect width="480" height="300" className="f-bg" />
      <rect width="480" height="40" className="f-white" />
      <rect y="40" width="480" height="1" className="f-line" />
      <rect x="20" y="13" width="14" height="14" rx="4" className="f-orange" />
      <T x={42} y={24} size={10} weight={800}>Deployments</T>
      <rect x="384" y="11" width="76" height="18" rx="5" className="f-orange" />
      <T x={422} y={23} size={7.5} weight={700} cls="f-white" anchor="middle">Deploy now</T>
      {/* pipeline */}
      <rect x="20" y="54" width="440" height="78" rx="8" className="f-white s-line" />
      <rect x="64" y="85" width="330" height="3" rx="1.5" className="f-line" />
      <rect x="64" y="85" width="230" height="3" rx="1.5" className="f-navy2" />
      {steps.map((label, i) => {
        const cx = 64 + i * 110;
        const done = i < 2;
        const active = i === 2;
        return (
          <g key={label}>
            <circle cx={cx} cy="86" r="13" className={done ? "f-navy2" : active ? "f-orange" : "f-white s-line2"} strokeWidth="2" />
            {done && <Check x={cx} y={87} />}
            {active && <circle cx={cx} cy="86" r="4" className="f-white" />}
            <T x={cx} y={116} size={8} weight={600} cls={i === 3 ? "f-muted" : "f-navy"} anchor="middle">{label}</T>
          </g>
        );
      })}
      {/* services */}
      <rect x="20" y="144" width="276" height="144" rx="8" className="f-white s-line" />
      <T x={34} y={164} size={8.5} weight={700}>Services</T>
      {["Web app", "API server", "Database", "Storage"].map((name, i) => {
        const y = 178 + i * 26;
        return (
          <g key={name}>
            <rect x="32" y={y} width="252" height="20" rx="5" className={i === 0 ? "f-orange-soft" : "f-bg"} />
            <circle cx="44" cy={y + 10} r="3.5" className={i === 0 ? "f-orange" : "f-success"} />
            <T x={54} y={y + 13} size={7.5} weight={600}>{name}</T>
            <Bar x={150} y={y + 7} w={40} h={6} cls="f-line" />
            <T x={272} y={y + 13} size={7.5} weight={700} cls="f-muted" anchor="end">{i === 0 ? "Deploying" : "99.9%"}</T>
          </g>
        );
      })}
      {/* uptime */}
      <rect x="308" y="144" width="152" height="144" rx="8" className="f-white s-line" />
      <T x={322} y={164} size={8.5} weight={700}>Uptime</T>
      <T x={322} y={190} size={18} weight={800}>99.98%</T>
      {Array.from({ length: 16 }).map((_, i) => {
        const h = [30, 34, 32, 36, 35, 30, 38, 36, 34, 37, 33, 36, 38, 35, 37, 40][i];
        return <rect key={i} x={322 + i * 8} y={272 - h} width="5" height={h} rx="1.5" className={i === 15 ? "f-orange" : "f-navy2"} opacity={i === 15 ? 1 : 0.8} />;
      })}
    </g>
  );
}

/* --------------------------------------------------------- Phone screens */
function PhoneStatus() {
  return (
    <g>
      <T x={22} y={31} size={10} weight={700}>9:41</T>
      <rect x="150" y="23" width="14" height="8" rx="2" className="f-navy" />
      <rect x="168" y="23" width="12" height="8" rx="2" className="f-navy" opacity="0.6" />
    </g>
  );
}
function TabBar({ active = 0 }) {
  return (
    <g>
      <rect y="372" width="200" height="1" className="f-line" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={28 + i * 44} y="386" width="14" height="14" rx="4" className={i === active ? "f-orange" : "f-line2"} />
      ))}
      <rect x="70" y="408" width="60" height="4" rx="2" className="f-navy" />
    </g>
  );
}

export function ScreenApp({ variant = 0 }) {
  if (variant === 1) {
    return (
      <g>
        <PhoneStatus />
        <Bar x={18} y={52} w={56} h={7} />
        <Bar x={18} y={66} w={120} h={12} cls="f-navy" r={4} />
        <rect x="18" y="90" width="164" height="26" rx="13" className="f-bg s-line" />
        <circle cx="34" cy="103" r="5" fill="none" className="s-line2" strokeWidth="2" />
        <Bar x={46} y={100} w={70} h={6} />
        <rect x="18" y="128" width="164" height="70" rx="14" className="f-orange-soft" />
        <Bar x={32} y={144} w={70} h={9} cls="f-navy" r={3} />
        <Bar x={32} y={160} w={56} h={6} cls="f-orange" />
        <rect x="32" y="172" width="50" height="16" rx="8" className="f-navy" />
        <circle cx="150" cy="162" r="22" className="f-orange" />
        {[0, 1, 2, 3].map((i) => {
          const x = 18 + (i % 2) * 86;
          const y = 212 + Math.floor(i / 2) * 82;
          return (
            <g key={i}>
              <rect x={x} y={y} width="78" height="52" rx="10" className={i % 3 === 0 ? "f-soft" : "f-bg"} />
              <circle cx={x + 39} cy={y + 26} r="13" className={i === 1 || i === 2 ? "f-navy2" : "f-orange"} opacity="0.9" />
              <Bar x={x + 2} y={y + 58} w={50} h={6} cls="f-navy" r={3} />
              <T x={x + 2} y={y + 75} size={8} weight={800} cls="f-orange">{["£24", "£18", "£32", "£12"][i]}</T>
            </g>
          );
        })}
        <TabBar active={1} />
      </g>
    );
  }
  return (
    <g>
      <PhoneStatus />
      <Bar x={18} y={52} w={60} h={7} />
      <Bar x={18} y={66} w={124} h={12} cls="f-navy" r={4} />
      <rect x="18" y="92" width="164" height="98" rx="16" className="f-navy" />
      <circle cx="160" cy="104" r="30" className="f-orange" opacity="0.22" />
      <Bar x={32} y={110} w={58} h={6} cls="f-orange" />
      <Bar x={32} y={124} w={104} h={10} cls="f-white" r={3} />
      <Bar x={32} y={142} w={84} h={6} cls="f-ondark" opacity={0.7} />
      <rect x="32" y="160" width="66" height="20" rx="10" className="f-orange" />
      {[0, 1, 2].map((i) => <rect key={i} x={18 + i * 54} y="204" width={i === 0 ? 48 : 46} height="20" rx="10" className={i === 0 ? "f-navy2" : "f-bg s-line"} />)}
      {[0, 1, 2].map((i) => {
        const y = 238 + i * 44;
        return (
          <g key={i}>
            <rect x="18" y={y} width="164" height="36" rx="10" className="f-white s-line" />
            <rect x="26" y={y + 7} width="22" height="22" rx="7" className={i === 1 ? "f-orange-soft" : "f-soft"} />
            <Bar x={56} y={y + 10} w={[74, 60, 68][i]} h={7} cls="f-navy" r={3} />
            <Bar x={56} y={y + 22} w={[48, 56, 40][i]} h={5} />
            <path d={`M168 ${y + 13} l5 5 l-5 5`} fill="none" className="s-line2" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      })}
      <TabBar />
    </g>
  );
}

export function ScreenSocial() {
  const tiles = ["f-navy", "f-orange-soft", "f-navy2", "f-soft", "f-orange", "f-bg", "f-navy2", "f-soft", "f-navy"];
  return (
    <g>
      <PhoneStatus />
      <Bar x={18} y={52} w={74} h={9} cls="f-navy" r={3} />
      <circle cx="44" cy="94" r="24" fill="none" className="s-orange" strokeWidth="2.5" />
      <circle cx="44" cy="94" r="19" className="f-navy2" />
      <rect x="36" y="86" width="16" height="16" rx="5" className="f-orange" />
      {[["248", 96], ["12.4k", 134], ["310", 170]].map(([n, x]) => (
        <g key={n}>
          <T x={x} y={92} size={10} weight={800} anchor="middle">{n}</T>
          <Bar x={x - 13} y={99} w={26} h={4} />
        </g>
      ))}
      <Bar x={18} y={128} w={110} h={6} cls="f-navy" r={3} />
      <Bar x={18} y={140} w={140} h={5} />
      <rect x="18" y="154" width="80" height="22" rx="6" className="f-orange" />
      <rect x="102" y="154" width="80" height="22" rx="6" className="f-white s-line2" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={34 + i * 44} cy="202" r="13" className="f-soft s-line2" strokeWidth="1.5" />)}
      {tiles.map((cls, i) => {
        const x = 2 + (i % 3) * 66;
        const y = 226 + Math.floor(i / 3) * 50;
        const dark = cls === "f-navy" || cls === "f-navy2";
        return (
          <g key={i}>
            <rect x={x} y={y} width="64" height="48" className={cls} />
            {dark && <Bar x={x + 10} y={y + 18} w={34} h={6} cls="f-white" opacity={0.9} />}
            {dark && <Bar x={x + 10} y={y + 28} w={22} h={4} cls="f-orange" />}
            {cls === "f-orange-soft" && <circle cx={x + 32} cy={y + 24} r="11" className="f-orange" />}
            {cls === "f-soft" && <rect x={x + 20} y={y + 12} width="24" height="24" rx="6" className="f-navy2" opacity="0.8" />}
          </g>
        );
      })}
    </g>
  );
}

/* ----------------------------------------------------------- Convenience */
export const isPhoneMockup = (type) => type === "mobile" || type === "social";

export function Mockup({ type, variant = 0 }) {
  switch (type) {
    case "mobile": return <PhoneFrame><ScreenApp variant={variant} /></PhoneFrame>;
    case "social": return <PhoneFrame><ScreenSocial /></PhoneFrame>;
    case "shop": return <BrowserFrame url="yourstore.co.uk"><ScreenShop variant={variant} /></BrowserFrame>;
    case "dashboard": return <BrowserFrame url="app.yourbusiness.co.uk"><ScreenDashboard variant={variant} /></BrowserFrame>;
    case "cloud": return <BrowserFrame url="console.yourbusiness.co.uk"><ScreenCloud /></BrowserFrame>;
    default: return <BrowserFrame><ScreenWeb variant={variant} /></BrowserFrame>;
  }
}
