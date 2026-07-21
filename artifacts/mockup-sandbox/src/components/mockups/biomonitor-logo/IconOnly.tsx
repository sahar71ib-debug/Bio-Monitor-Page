export function IconOnly() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: 40,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* White background swatch */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 24,
            padding: 36,
            boxShadow: "0 2px 16px rgba(15,69,128,0.10)",
            display: "inline-flex",
          }}
        >
          <BioLogo size={120} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#8aa0b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          On light
        </span>
      </div>

      {/* Dark background swatch */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#050E1C",
            borderRadius: 24,
            padding: 36,
            display: "inline-flex",
          }}
        >
          <BioLogo size={120} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#8aa0b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          On dark
        </span>
      </div>

      {/* Small size test */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {[16, 24, 32, 48].map((s) => (
          <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <BioLogo size={s} />
            <span style={{ fontSize: 10, color: "#8aa0b8" }}>{s}px</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BioLogo({ size }: { size: number }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const r = s * 0.46;

  // DNA strand control points — proportional
  const top = cy - r * 0.72;
  const bot = cy + r * 0.72;
  const lx = cx - r * 0.44;
  const rx = cx + r * 0.44;
  const cpOff = r * 0.55;

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`bg-${s}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F4580" />
          <stop offset="100%" stopColor="#06B4DB" />
        </linearGradient>
        <linearGradient id={`strand2-${s}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <clipPath id={`clip-${s}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Badge background */}
      <circle cx={cx} cy={cy} r={r} fill={`url(#bg-${s})`} />

      {/* Subtle inner glow ring */}
      <circle
        cx={cx} cy={cy} r={r - 1}
        stroke="white" strokeWidth={s * 0.012} strokeOpacity={0.15} fill="none"
      />

      {/* Clip group for inner elements */}
      <g clipPath={`url(#clip-${s})`}>
        {/* DNA Strand 1 — white S-curve left-to-right */}
        <path
          d={`M ${lx} ${top} C ${cx + cpOff} ${top + r * 0.3}, ${cx - cpOff} ${bot - r * 0.3}, ${rx} ${bot}`}
          stroke="white"
          strokeWidth={s * 0.038}
          strokeLinecap="round"
          fill="none"
          opacity={0.92}
        />

        {/* DNA Strand 2 — teal reverse S-curve */}
        <path
          d={`M ${rx} ${top} C ${cx - cpOff} ${top + r * 0.3}, ${cx + cpOff} ${bot - r * 0.3}, ${lx} ${bot}`}
          stroke={`url(#strand2-${s})`}
          strokeWidth={s * 0.038}
          strokeLinecap="round"
          fill="none"
          opacity={0.92}
        />

        {/* Horizontal rungs — 3 lines connecting the two strands */}
        {[0.22, 0.5, 0.78].map((t, i) => {
          // Interpolate x on each strand at parameter t
          const x1_strand1 = lx + (rx - lx) * t; // simplified linear approximation
          const x1_strand2 = rx + (lx - rx) * t;
          const y_rung = top + (bot - top) * t;
          const rungOpacity = i === 1 ? 0 : 0.45;
          return (
            <line
              key={i}
              x1={x1_strand1} y1={y_rung}
              x2={x1_strand2} y2={y_rung}
              stroke="white"
              strokeWidth={s * 0.022}
              strokeLinecap="round"
              opacity={rungOpacity}
            />
          );
        })}

        {/* ECG pulse line at the center rung — replaces middle rung */}
        {(() => {
          const y0 = cy;
          const x0 = lx - s * 0.01;
          const x6 = rx + s * 0.01;
          const segW = (x6 - x0) / 6;
          const spike = s * 0.17;
          return (
            <path
              d={`
                M ${x0} ${y0}
                L ${x0 + segW * 1.2} ${y0}
                L ${x0 + segW * 1.8} ${y0 - spike}
                L ${x0 + segW * 2.4} ${y0 + spike * 0.6}
                L ${x0 + segW * 3.0} ${y0}
                L ${x6} ${y0}
              `}
              stroke="#2DD4BF"
              strokeWidth={s * 0.038}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          );
        })()}

        {/* Node dots at top and bottom strand ends & center */}
        <circle cx={lx} cy={top} r={s * 0.045} fill="white" opacity={0.9} />
        <circle cx={rx} cy={top} r={s * 0.045} fill="#2DD4BF" opacity={0.9} />
        <circle cx={cx} cy={cy} r={s * 0.055} fill="white" />
        <circle cx={lx} cy={bot} r={s * 0.045} fill="#2DD4BF" opacity={0.9} />
        <circle cx={rx} cy={bot} r={s * 0.045} fill="white" opacity={0.9} />
      </g>
    </svg>
  );
}
