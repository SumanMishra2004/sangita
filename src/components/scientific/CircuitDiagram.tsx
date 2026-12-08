/**
 * Minimal engineering-inspired circuit schematic — purely decorative SVG.
 * Uses thin steel-grey strokes to suggest computational / engineering depth.
 */

export function CircuitDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 160"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <g opacity="0.14" stroke="#60798b" fill="none" strokeWidth="1">
        {/* Main horizontal bus */}
        <line x1="20" y1="80" x2="460" y2="80" />

        {/* Node dots on bus */}
        {[80, 160, 240, 320, 400].map((x) => (
          <circle key={x} cx={x} cy="80" r="3" fill="#244a67" stroke="none" opacity="0.5" />
        ))}

        {/* Vertical branches */}
        <line x1="80" y1="80" x2="80" y2="40" />
        <line x1="80" y1="40" x2="110" y2="40" />
        {/* Resistor symbol at 110,40 */}
        <rect x="110" y="34" width="28" height="12" rx="1" />
        <line x1="138" y1="40" x2="168" y2="40" />
        <line x1="168" y1="40" x2="168" y2="80" />

        <line x1="240" y1="80" x2="240" y2="30" />
        <line x1="240" y1="30" x2="270" y2="30" />
        {/* Capacitor symbol */}
        <line x1="270" y1="22" x2="270" y2="38" strokeWidth="1.5" />
        <line x1="278" y1="22" x2="278" y2="38" strokeWidth="1.5" />
        <line x1="278" y1="30" x2="308" y2="30" />
        <line x1="308" y1="30" x2="308" y2="80" />

        <line x1="400" y1="80" x2="400" y2="40" />
        <line x1="400" y1="40" x2="430" y2="40" />
        {/* Resistor */}
        <rect x="430" y="34" width="28" height="12" rx="1" />

        {/* Input/output terminals */}
        <circle cx="20" cy="80" r="4" fill="#244a67" opacity="0.4" stroke="none" />
        <circle cx="460" cy="80" r="4" fill="#244a67" opacity="0.4" stroke="none" />

        {/* Signal path arrows */}
        <polyline points="440,76 448,80 440,84" strokeWidth="0.8" />

        {/* Logic gate hint — AND shape */}
        <path d="M200 110 L200 130 L212 130 Q224 130 224 120 Q224 110 212 110 Z" />
        <line x1="186" y1="114" x2="200" y2="114" />
        <line x1="186" y1="126" x2="200" y2="126" />
        <line x1="224" y1="120" x2="238" y2="120" />

        {/* Semiconductor junction hint */}
        <line x1="340" y1="100" x2="340" y2="140" />
        <line x1="340" y1="120" x2="360" y2="110" />
        <line x1="340" y1="120" x2="360" y2="130" />
        <line x1="360" y1="108" x2="360" y2="132" strokeWidth="1.5" />
        <line x1="360" y1="120" x2="380" y2="120" />
      </g>
    </svg>
  );
}
