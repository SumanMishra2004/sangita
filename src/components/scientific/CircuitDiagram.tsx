/**
 * Engineering-inspired circuit schematic decorations — purely decorative SVGs.
 * Thin steel-grey strokes suggest computational / engineering depth.
 */

const STROKE = "#60798b";
const DOT    = "#244a67";

/** Original compact circuit — used in Recognition section */
export function CircuitDiagram({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 160"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.14" stroke={STROKE} fill="none" strokeWidth="1">
        <line x1="20" y1="80" x2="460" y2="80" />
        {[80,160,240,320,400].map((x) => (
          <circle key={x} cx={x} cy="80" r="3" fill={DOT} stroke="none" opacity="0.5" />
        ))}
        <line x1="80" y1="80" x2="80" y2="40" />
        <line x1="80" y1="40" x2="110" y2="40" />
        <rect x="110" y="34" width="28" height="12" rx="1" />
        <line x1="138" y1="40" x2="168" y2="40" />
        <line x1="168" y1="40" x2="168" y2="80" />
        <line x1="240" y1="80" x2="240" y2="30" />
        <line x1="240" y1="30" x2="270" y2="30" />
        <line x1="270" y1="22" x2="270" y2="38" strokeWidth="1.5" />
        <line x1="278" y1="22" x2="278" y2="38" strokeWidth="1.5" />
        <line x1="278" y1="30" x2="308" y2="30" />
        <line x1="308" y1="30" x2="308" y2="80" />
        <line x1="400" y1="80" x2="400" y2="40" />
        <line x1="400" y1="40" x2="430" y2="40" />
        <rect x="430" y="34" width="28" height="12" rx="1" />
        <circle cx="20"  cy="80" r="4" fill={DOT} opacity="0.4" stroke="none" />
        <circle cx="460" cy="80" r="4" fill={DOT} opacity="0.4" stroke="none" />
        <polyline points="440,76 448,80 440,84" strokeWidth="0.8" />
        <path d="M200 110 L200 130 L212 130 Q224 130 224 120 Q224 110 212 110 Z" />
        <line x1="186" y1="114" x2="200" y2="114" />
        <line x1="186" y1="126" x2="200" y2="126" />
        <line x1="224" y1="120" x2="238" y2="120" />
        <line x1="340" y1="100" x2="340" y2="140" />
        <line x1="340" y1="120" x2="360" y2="110" />
        <line x1="340" y1="120" x2="360" y2="130" />
        <line x1="360" y1="108" x2="360" y2="132" strokeWidth="1.5" />
        <line x1="360" y1="120" x2="380" y2="120" />
      </g>
    </svg>
  );
}

/** Wide full-background circuit — ResearchDomains, PublicationsShowcase */
export function CircuitWide({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 900 320"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.08" stroke={STROKE} fill="none" strokeWidth="0.9">
        {/* Two horizontal buses */}
        <line x1="0" y1="100" x2="900" y2="100" />
        <line x1="0" y1="220" x2="900" y2="220" />
        {/* Node dots */}
        {[90,180,270,360,450,540,630,720,810].map((x) => (
          <circle key={`t${x}`} cx={x} cy="100" r="2.5" fill={DOT} stroke="none" opacity="0.5" />
        ))}
        {[90,180,270,360,450,540,630,720,810].map((x) => (
          <circle key={`b${x}`} cx={x} cy="220" r="2.5" fill={DOT} stroke="none" opacity="0.5" />
        ))}
        {/* Vertical branches top bus */}
        <line x1="90"  y1="100" x2="90"  y2="55" />
        <rect x="90"   y="49"  width="30" height="12" rx="1" />
        <line x1="120" y1="55" x2="150" y2="55" />
        <line x1="150" y1="55" x2="150" y2="100" />

        <line x1="270" y1="100" x2="270" y2="45" />
        <line x1="270" y1="45" x2="300" y2="45" />
        <line x1="300" y1="37" x2="300" y2="53" strokeWidth="1.4" />
        <line x1="308" y1="37" x2="308" y2="53" strokeWidth="1.4" />
        <line x1="308" y1="45" x2="338" y2="45" />
        <line x1="338" y1="45" x2="338" y2="100" />

        <line x1="540" y1="100" x2="540" y2="55" />
        <rect x="540"  y="49"  width="30" height="12" rx="1" />
        <line x1="570" y1="55" x2="600" y2="55" />
        <line x1="600" y1="55" x2="600" y2="100" />

        <line x1="720" y1="100" x2="720" y2="45" />
        <line x1="720" y1="45" x2="750" y2="45" />
        <line x1="750" y1="37" x2="750" y2="53" strokeWidth="1.4" />
        <line x1="758" y1="37" x2="758" y2="53" strokeWidth="1.4" />
        <line x1="758" y1="45" x2="788" y2="45" />
        <line x1="788" y1="45" x2="788" y2="100" />

        {/* Vertical branches bottom bus */}
        <line x1="180" y1="220" x2="180" y2="265" />
        <rect x="180"  y="265" width="30" height="12" rx="1" />

        <line x1="450" y1="220" x2="450" y2="260" />
        <line x1="450" y1="260" x2="480" y2="260" />
        <line x1="480" y1="252" x2="480" y2="268" strokeWidth="1.4" />
        <line x1="488" y1="252" x2="488" y2="268" strokeWidth="1.4" />
        <line x1="488" y1="260" x2="518" y2="260" />

        <line x1="720" y1="220" x2="720" y2="270" />
        <rect x="720"  y="270" width="30" height="12" rx="1" />

        {/* Cross-connections */}
        <line x1="270" y1="100" x2="270" y2="220" strokeDasharray="4 5" opacity="0.5" />
        <line x1="540" y1="100" x2="540" y2="220" strokeDasharray="4 5" opacity="0.5" />

        {/* Logic gate — AND */}
        <path d="M400 145 L400 175 L414 175 Q430 175 430 160 Q430 145 414 145 Z" />
        <line x1="384" y1="150" x2="400" y2="150" />
        <line x1="384" y1="170" x2="400" y2="170" />
        <line x1="430" y1="160" x2="448" y2="160" />

        {/* Transistor */}
        <line x1="650" y1="140" x2="650" y2="185" />
        <line x1="650" y1="160" x2="670" y2="150" />
        <line x1="650" y1="160" x2="670" y2="170" />
        <line x1="670" y1="148" x2="670" y2="172" strokeWidth="1.4" />
        <line x1="670" y1="160" x2="690" y2="160" />

        {/* Input / output terminals */}
        <circle cx="0"   cy="100" r="4" fill={DOT} opacity="0.3" stroke="none" />
        <circle cx="900" cy="100" r="4" fill={DOT} opacity="0.3" stroke="none" />
        <circle cx="0"   cy="220" r="4" fill={DOT} opacity="0.3" stroke="none" />
        <circle cx="900" cy="220" r="4" fill={DOT} opacity="0.3" stroke="none" />
      </g>
    </svg>
  );
}

/** Tall circuit for side-panel sections */
export function CircuitTall({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 500"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.10" stroke={STROKE} fill="none" strokeWidth="0.9">
        {/* Vertical spine */}
        <line x1="100" y1="0" x2="100" y2="500" />
        {[60,140,220,300,380,460].map((y) => (
          <circle key={y} cx="100" cy={y} r="2.5" fill={DOT} stroke="none" opacity="0.5" />
        ))}
        {/* Left branches */}
        <line x1="100" y1="60"  x2="40"  y2="60" />
        <rect x="10"   y="54"  width="30" height="12" rx="1" />

        <line x1="100" y1="140" x2="40"  y2="140" />
        <line x1="40"  y1="132" x2="40"  y2="148" strokeWidth="1.4" />
        <line x1="32"  y1="132" x2="32"  y2="148" strokeWidth="1.4" />
        <line x1="32"  y1="140" x2="10"  y2="140" />

        <line x1="100" y1="300" x2="40"  y2="300" />
        <rect x="10"   y="294" width="30" height="12" rx="1" />

        <line x1="100" y1="380" x2="40"  y2="380" />
        <line x1="40"  y1="372" x2="40"  y2="388" strokeWidth="1.4" />
        <line x1="32"  y1="372" x2="32"  y2="388" strokeWidth="1.4" />

        {/* Right branches */}
        <line x1="100" y1="220" x2="160" y2="220" />
        <path d="M160 208 L160 232 L174 232 Q188 232 188 220 Q188 208 174 208 Z" />

        <line x1="100" y1="460" x2="160" y2="460" />
        <line x1="160" y1="452" x2="160" y2="468" strokeWidth="1.4" />
        <line x1="168" y1="452" x2="168" y2="468" strokeWidth="1.4" />

        <circle cx="100" cy="0"   r="4" fill={DOT} opacity="0.3" stroke="none" />
        <circle cx="100" cy="500" r="4" fill={DOT} opacity="0.3" stroke="none" />
      </g>
    </svg>
  );
}
