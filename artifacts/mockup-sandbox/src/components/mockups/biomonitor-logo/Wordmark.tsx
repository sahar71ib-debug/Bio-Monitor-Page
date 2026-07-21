export function Wordmark() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
        padding: 48,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* ── Light background swatch ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: 20,
            padding: "28px 40px",
            boxShadow: "0 2px 20px rgba(15,69,128,0.10)",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          <BioWordmark size={52} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#8aa0b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          On light
        </span>
      </div>

      {/* ── Dark background swatch ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#050E1C",
            borderRadius: 20,
            padding: "28px 40px",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          <BioWordmark size={52} dark />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#8aa0b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          On dark
        </span>
      </div>

      {/* ── Small size ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div
          style={{
            background: "#F5F8FA",
            borderRadius: 14,
            padding: "16px 24px",
            display: "inline-flex",
          }}
        >
          <BioWordmark size={28} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#8aa0b8", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Small (nav / favicon bar)
        </span>
      </div>
    </div>
  );
}

function BioWordmark({ size, dark = false }: { size: number; dark?: boolean }) {
  const iconSize = size;
  const gap = size * 0.45;

  return (
    <div style={{ display: "flex", alignItems: "center", gap }}>
      <BioIcon size={iconSize} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          lineHeight: 1,
          gap: size * 0.12,
        }}
      >
        {/* Primary name line */}
        <div style={{ display: "flex", alignItems: "baseline", gap: size * 0.14 }}>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: size * 0.54,
              color: dark ? "#ffffff" : "#132539",
              letterSpacing: "-0.02em",
            }}
          >
            BioMonitor
          </span>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              fontSize: size * 0.54,
              background: "linear-gradient(135deg, #0F4580, #06B4DB)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}
          >
            AI
          </span>
        </div>
        {/* Sub-label */}
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: size * 0.3,
            color: dark ? "rgba(255,255,255,0.55)" : "#5A7490",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Lebanon
        </span>
      </div>
    </div>
  );
}

function BioIcon({ size }: { size: number }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const r = s * 0.46;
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
        <linearGradient id={`wm-bg-${s}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F4580" />
          <stop offset="100%" stopColor="#06B4DB" />
        </linearGradient>
        <linearGradient id={`wm-s2-${s}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <clipPath id={`wm-clip-${s}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>

      <circle cx={cx} cy={cy} r={r} fill={`url(#wm-bg-${s})`} />
      <circle cx={cx} cy={cy} r={r - 0.5} stroke="white" strokeWidth={s * 0.012} strokeOpacity={0.15} fill="none" />

      <g clipPath={`url(#wm-clip-${s})`}>
        {/* Strand 1 */}
        <path
          d={`M ${lx} ${top} C ${cx + cpOff} ${top + r * 0.3}, ${cx - cpOff} ${bot - r * 0.3}, ${rx} ${bot}`}
          stroke="white" strokeWidth={s * 0.038} strokeLinecap="round" fill="none" opacity={0.92}
        />
        {/* Strand 2 */}
        <path
          d={`M ${rx} ${top} C ${cx - cpOff} ${top + r * 0.3}, ${cx + cpOff} ${bot - r * 0.3}, ${lx} ${bot}`}
          stroke={`url(#wm-s2-${s})`} strokeWidth={s * 0.038} strokeLinecap="round" fill="none" opacity={0.92}
        />
        {/* Top rung */}
        <line x1={lx} y1={top + r * 0.22} x2={rx} y2={top + r * 0.22}
          stroke="white" strokeWidth={s * 0.022} strokeLinecap="round" opacity={0.45} />
        {/* Bottom rung */}
        <line x1={lx} y1={bot - r * 0.22} x2={rx} y2={bot - r * 0.22}
          stroke="white" strokeWidth={s * 0.022} strokeLinecap="round" opacity={0.45} />
        {/* Center ECG pulse instead of rung */}
        {(() => {
          const y0 = cy;
          const x0 = lx - s * 0.01;
          const x6 = rx + s * 0.01;
          const segW = (x6 - x0) / 6;
          const spike = s * 0.17;
          return (
            <path
              d={`M ${x0} ${y0} L ${x0 + segW * 1.2} ${y0} L ${x0 + segW * 1.8} ${y0 - spike} L ${x0 + segW * 2.4} ${y0 + spike * 0.6} L ${x0 + segW * 3.0} ${y0} L ${x6} ${y0}`}
              stroke="#2DD4BF" strokeWidth={s * 0.038} strokeLinecap="round" strokeLinejoin="round" fill="none"
            />
          );
        })()}
        {/* Node dots */}
        <circle cx={lx} cy={top} r={s * 0.045} fill="white" opacity={0.9} />
        <circle cx={rx} cy={top} r={s * 0.045} fill="#2DD4BF" opacity={0.9} />
        <circle cx={cx} cy={cy} r={s * 0.055} fill="white" />
        <circle cx={lx} cy={bot} r={s * 0.045} fill="#2DD4BF" opacity={0.9} />
        <circle cx={rx} cy={bot} r={s * 0.045} fill="white" opacity={0.9} />
      </g>
    </svg>
  );
}
