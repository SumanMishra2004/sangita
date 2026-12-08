/**
 * Subtle mathematical / scientific annotation overlays.
 * These are illustrative motifs from graph theory and network science —
 * they are NOT equations from Dr. Dutta's publications and are not
 * attributed to her.
 */

export function MathAnnotationHero() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 320"
      className="pointer-events-none w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <g opacity="0.14" fill="none" stroke="#244a67" strokeWidth="0.8">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={320} strokeDasharray="3 6" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1={0} y1={i * 80} x2={400} y2={i * 80} strokeDasharray="3 6" />
        ))}
      </g>

      {/* G = (V, E) */}
      <text
        x="24" y="52"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="13"
        fill="#244a67"
        opacity="0.2"
        letterSpacing="1"
      >
        G = (V, E)
      </text>

      {/* I(v) = Σ w(u,v)·x(u) */}
      <text
        x="24" y="130"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="11"
        fill="#60798b"
        opacity="0.18"
        letterSpacing="0.5"
      >
        I(v) = Σ w(u,v)·x(u)
      </text>

      {/* x(t+1) = Wx(t) */}
      <text
        x="24" y="210"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="11"
        fill="#244a67"
        opacity="0.16"
        letterSpacing="0.5"
      >
        x(t+1) = W·x(t)
      </text>

      {/* lim consensus */}
      <text
        x="24" y="278"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="10"
        fill="#a77b43"
        opacity="0.2"
        letterSpacing="0.5"
      >
        lim(t→∞) xᵢ(t) = x*
      </text>

      {/* C_D(v) centrality */}
      <text
        x="220" y="290"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="10"
        fill="#60798b"
        opacity="0.16"
        letterSpacing="0.5"
      >
        C_D(v) = deg(v) / (|V|−1)
      </text>
    </svg>
  );
}

export function MathAnnotationSection() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 200"
      className="pointer-events-none w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <text
        x="12" y="40"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="12"
        fill="#244a67"
        opacity="0.2"
      >
        G = (V, E)
      </text>
      <text
        x="12" y="80"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="10.5"
        fill="#60798b"
        opacity="0.16"
      >
        x(t+1) = W·x(t)
      </text>
      <text
        x="12" y="118"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="10"
        fill="#a77b43"
        opacity="0.18"
      >
        lim(t→∞) xᵢ(t) = x*
      </text>
      <text
        x="12" y="155"
        fontFamily="var(--font-plex-mono), 'IBM Plex Mono', monospace"
        fontSize="10"
        fill="#244a67"
        opacity="0.14"
      >
        I(v) = Σ w(u,v)·x(u)
      </text>
    </svg>
  );
}
