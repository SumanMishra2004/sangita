/**
 * Subtle mathematical / scientific annotation overlays.
 * Illustrative motifs from graph theory, network science and ML —
 * not attributed to any specific publication.
 */

const MONO = "var(--font-plex-mono), 'IBM Plex Mono', monospace";
const NAVY   = "#244a67";
const STEEL  = "#60798b";
const BRONZE = "#a77b43";

/** Hero right-column overlay */
export function MathAnnotationHero({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.14" fill="none" stroke={NAVY} strokeWidth="0.8">
        {[0,1,2,3,4].map((i) => (
          <line key={`v${i}`} x1={i*80} y1={0} x2={i*80} y2={320} strokeDasharray="3 6" />
        ))}
        {[0,1,2,3].map((i) => (
          <line key={`h${i}`} x1={0} y1={i*80} x2={400} y2={i*80} strokeDasharray="3 6" />
        ))}
      </g>
      <text x="24" y="52"  fontFamily={MONO} fontSize="13" fill={NAVY}   opacity="0.20" letterSpacing="1">G = (V, E)</text>
      <text x="24" y="130" fontFamily={MONO} fontSize="11" fill={STEEL}  opacity="0.18" letterSpacing="0.5">I(v) = Σ w(u,v)·x(u)</text>
      <text x="24" y="210" fontFamily={MONO} fontSize="11" fill={NAVY}   opacity="0.16" letterSpacing="0.5">x(t+1) = W·x(t)</text>
      <text x="24" y="278" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.20" letterSpacing="0.5">lim(t→∞) xᵢ(t) = x*</text>
      <text x="220" y="290" fontFamily={MONO} fontSize="10" fill={STEEL} opacity="0.16" letterSpacing="0.5">C_D(v) = deg(v) / (|V|−1)</text>
    </svg>
  );
}

/** Used in the ResearchPhilosophy section right column */
export function MathAnnotationSection() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 200"
      className="pointer-events-none w-full h-full" preserveAspectRatio="xMidYMid meet">
      <text x="12" y="40"  fontFamily={MONO} fontSize="12"   fill={NAVY}   opacity="0.20">G = (V, E)</text>
      <text x="12" y="80"  fontFamily={MONO} fontSize="10.5" fill={STEEL}  opacity="0.16">x(t+1) = W·x(t)</text>
      <text x="12" y="118" fontFamily={MONO} fontSize="10"   fill={BRONZE} opacity="0.18">lim(t→∞) xᵢ(t) = x*</text>
      <text x="12" y="155" fontFamily={MONO} fontSize="10"   fill={NAVY}   opacity="0.14">I(v) = Σ w(u,v)·x(u)</text>
    </svg>
  );
}

/** Wide background scatter — ResearchDomains, PublicationsShowcase */
export function MathScatterWide({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 900 400"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      {/* faint grid */}
      <g opacity="0.06" stroke={NAVY} strokeWidth="0.6" fill="none">
        {[0,1,2,3,4,5,6,7,8].map((i) => (
          <line key={`v${i}`} x1={i*112} y1={0} x2={i*112} y2={400} strokeDasharray="2 8" />
        ))}
        {[0,1,2,3,4].map((i) => (
          <line key={`h${i}`} x1={0} y1={i*100} x2={900} y2={i*100} strokeDasharray="2 8" />
        ))}
      </g>
      {/* equations scattered left-to-right */}
      <text x="30"  y="60"  fontFamily={MONO} fontSize="11" fill={NAVY}   opacity="0.14">G = (V, E)</text>
      <text x="210" y="140" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.13">σ(u,v) / σ(u,v|n)</text>
      <text x="430" y="80"  fontFamily={MONO} fontSize="11" fill={STEEL}  opacity="0.12">P(A|B) = P(B|A)·P(A) / P(B)</text>
      <text x="650" y="200" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.14">∇L(θ) = ∂L/∂θ</text>
      <text x="30"  y="220" fontFamily={MONO} fontSize="10" fill={STEEL}  opacity="0.12">x(t+1) = W·x(t)</text>
      <text x="300" y="310" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.13">lim(t→∞) xᵢ(t) = x*</text>
      <text x="600" y="340" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.11">C_D(v) = deg(v)/(|V|−1)</text>
      <text x="750" y="90"  fontFamily={MONO} fontSize="10" fill={STEEL}  opacity="0.12">ŷ = σ(Wx + b)</text>
      <text x="120" y="370" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.11">I(v) = Σ w(u,v)·x(u)</text>
      <text x="480" y="360" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.12">H(X) = −Σ p(x)·log p(x)</text>
    </svg>
  );
}

/** Tall narrow scatter — AcademicTimeline, TeachingSnapshot sidebars */
export function MathScatterTall({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 600"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.07" stroke={NAVY} strokeWidth="0.5" fill="none">
        {[0,1,2,3].map((i) => (
          <line key={`v${i}`} x1={i*106} y1={0} x2={i*106} y2={600} strokeDasharray="2 9" />
        ))}
        {[0,1,2,3,4,5].map((i) => (
          <line key={`h${i}`} x1={0} y1={i*100} x2={320} y2={i*100} strokeDasharray="2 9" />
        ))}
      </g>
      <text x="12" y="55"  fontFamily={MONO} fontSize="11" fill={NAVY}   opacity="0.17">G = (V, E)</text>
      <text x="12" y="140" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.15">I(v) = Σ w(u,v)·x(u)</text>
      <text x="12" y="230" fontFamily={MONO} fontSize="10" fill={STEEL}  opacity="0.14">x(t+1) = W·x(t)</text>
      <text x="12" y="315" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.14">lim(t→∞) xᵢ(t) = x*</text>
      <text x="12" y="400" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.13">ŷ = σ(Wx + b)</text>
      <text x="12" y="490" fontFamily={MONO} fontSize="10" fill={STEEL}  opacity="0.13">∇L(θ) = ∂L/∂θ</text>
      <text x="12" y="570" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.12">H(X) = −Σ p(x)log p(x)</text>
    </svg>
  );
}

/** Corner accent — Recognition, ContactSection */
export function MathCornerAccent({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 200"
      className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid meet">
      <g opacity="0.08" stroke={NAVY} strokeWidth="0.5" fill="none">
        {[0,1,2,3].map((i) => (
          <line key={`v${i}`} x1={i*93} y1={0} x2={i*93} y2={200} strokeDasharray="2 7" />
        ))}
        {[0,1,2].map((i) => (
          <line key={`h${i}`} x1={0} y1={i*100} x2={280} y2={i*100} strokeDasharray="2 7" />
        ))}
      </g>
      <text x="10" y="38"  fontFamily={MONO} fontSize="11" fill={NAVY}   opacity="0.18">G = (V, E)</text>
      <text x="10" y="90"  fontFamily={MONO} fontSize="10" fill={STEEL}  opacity="0.15">P(A|B) = P(B|A)P(A)/P(B)</text>
      <text x="10" y="140" fontFamily={MONO} fontSize="10" fill={BRONZE} opacity="0.15">σ(v) = Σ σ(s,t|v)/σ(s,t)</text>
      <text x="10" y="185" fontFamily={MONO} fontSize="10" fill={NAVY}   opacity="0.13">C_D(v) = deg(v)/(|V|−1)</text>
    </svg>
  );
}
