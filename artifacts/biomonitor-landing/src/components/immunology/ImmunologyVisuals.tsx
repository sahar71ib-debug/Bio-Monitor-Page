/**
 * ImmunologyVisuals.tsx
 * Custom SVG biological illustrations for the Immunology lesson.
 * Professional, Grade-12 scientific style — no emoji, no decorative icons.
 * Palette: navy/blue (#1D4ED8, #0369A1), teal (#0D9488), green (#059669),
 *          red (#EF4444, #DC2626) for pathogens, indigo (#4338CA) for MHC-II.
 */

import React from 'react';

const FONT = 'DM Sans, sans-serif';

/* ─────────────────────────────────────────────────────────
   SMALL REUSABLE PRIMITIVES
───────────────────────────────────────────────────────── */

/** Icosahedral virus with glycoprotein spikes */
function VirusParticle({ cx, cy, r, spikes = 10 }: { cx: number; cy: number; r: number; spikes?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
      {/* Capsid segments */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <line key={`seg${i}`}
            x1={cx} y1={cy}
            x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r}
            stroke="#EF4444" strokeWidth="0.6" opacity="0.5" />
        );
      })}
      {/* Glycoprotein spikes */}
      {Array.from({ length: spikes }).map((_, i) => {
        const a = (i / spikes) * Math.PI * 2;
        const x1 = cx + Math.cos(a) * r, y1 = cy + Math.sin(a) * r;
        const x2 = cx + Math.cos(a) * (r + 5.5), y2 = cy + Math.sin(a) * (r + 5.5);
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx={x2} cy={y2} r="1.8" fill="#DC2626" />
          </g>
        );
      })}
    </g>
  );
}

/** Y-shaped antibody — stem base at (x, y), pointing upward */
function Antibody({ x, y, color = '#0369A1', scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  const s = scale;
  return (
    <g stroke={color} strokeLinecap="round" fill="none">
      {/* Stem (Fc region) */}
      <line x1={x} y1={y} x2={x} y2={y - 14 * s} strokeWidth={2.5 * s} />
      {/* Hinge */}
      <line x1={x} y1={y - 14 * s} x2={x - 10 * s} y2={y - 24 * s} strokeWidth={2 * s} />
      <line x1={x} y1={y - 14 * s} x2={x + 10 * s} y2={y - 24 * s} strokeWidth={2 * s} />
      {/* Fab tips (antigen-binding sites) */}
      <circle cx={x - 10 * s} cy={y - 26 * s} r={3 * s} fill="#BAE6FD" stroke={color} strokeWidth={1.5 * s} />
      <circle cx={x + 10 * s} cy={y - 26 * s} r={3 * s} fill="#BAE6FD" stroke={color} strokeWidth={1.5 * s} />
    </g>
  );
}

/** MHC-II groove with peptide — base of groove at (x, y) */
function MHC2({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  const w = small ? 16 : 22, h = small ? 10 : 14;
  return (
    <g>
      {/* α and β chain pillars */}
      <rect x={x - w / 2} y={y} width={w / 2 - 1} height={h} rx="2"
        fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.2" />
      <rect x={x + 1} y={y} width={w / 2 - 1} height={h} rx="2"
        fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.2" />
      {/* Peptide in groove */}
      <rect x={x - w / 2 + 1} y={y + 2} width={w - 2} height={small ? 5 : 6} rx="2"
        fill="#A78BFA" stroke="#7C3AED" strokeWidth="0.8" />
    </g>
  );
}

/** MHC-I molecule with peptide */
function MHC1({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 10} y={y} width={20} height={12} rx="3"
        fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
      <rect x={x - 7} y={y + 2} width={14} height={5} rx="2"
        fill="#C4B5FD" stroke="#7C3AED" strokeWidth="0.8" />
    </g>
  );
}

/** Simple round lymphocyte */
function Lymphocyte({ cx, cy, r, fill, stroke, label }:
  { cx: number; cy: number; r: number; fill: string; stroke: string; label?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.6" />
      {/* Nucleus (large in lymphocytes) */}
      <circle cx={cx} cy={cy} r={r * 0.55} fill={stroke} opacity="0.25" />
      {label && (
        <text x={cx} y={cy + r + 10} fontSize="7" fill={stroke}
          textAnchor="middle" fontFamily={FONT} fontWeight="600">{label}</text>
      )}
    </g>
  );
}

/* ─────────────────────────────────────────────────────────
   9 PATHWAY STAGE ILLUSTRATIONS
───────────────────────────────────────────────────────── */

/** Stage 0 — Pathogen Entry: virus crossing epithelial barrier */
const Illus0 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il0-arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#DC2626" />
      </marker>
    </defs>
    {/* Epithelial cells — bottom row */}
    {[0, 1, 3, 4].map(i => (
      <g key={i}>
        <rect x={8 + i * 50} y={100} width={44} height={36} rx="5"
          fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.3" />
        <ellipse cx={30 + i * 50} cy={118} rx="9" ry="6" fill="#BFDBFE" stroke="#93C5FD" strokeWidth="0.8" />
      </g>
    ))}
    {/* Gap between cells 1 and 3 (index 1 ends at 58+44=102, index 3 starts at 158) */}
    {/* Basement membrane */}
    <line x1="5" y1="138" x2="215" y2="138" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="5 3" />
    <text x="110" y="147" fontSize="7" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Epithelial barrier (breached)</text>
    {/* Virus particle crossing through gap (center ~x=130, between cell 1 end ~102 and cell 3 start ~158) */}
    <VirusParticle cx={130} cy={60} r={17} spikes={10} />
    {/* Antigen label */}
    <text x={130} y={20} fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT} fontWeight="700">Virus — surface antigens</text>
    {/* Arrow of entry */}
    <line x1={130} y1={80} x2={130} y2={96} stroke="#DC2626" strokeWidth="2.2"
      strokeLinecap="round" markerEnd="url(#il0-arr)" />
    {/* Antigen pointer */}
    <line x1={147} y1={55} x2={162} y2={44} stroke="#94A3B8" strokeWidth="0.9" />
    <text x={164} y={42} fontSize="6.5" fill="#64748B" fontFamily={FONT}>Antigen</text>
  </svg>
);

/** Stage 1 — Inflammation: dilated vessel, WBC extravasation, tissue swelling */
const Illus1 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il1-flow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#DC2626" />
      </marker>
      <marker id="il1-wbc" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#1D4ED8" />
      </marker>
    </defs>
    {/* Blood vessel walls (dilated = taller than normal) */}
    <path d="M 8,42 Q 114,35 212,42" stroke="#DC2626" strokeWidth="1.8" fill="none" />
    <path d="M 8,92 Q 114,99 212,92" stroke="#DC2626" strokeWidth="1.8" fill="none" />
    {/* Vessel lumen */}
    <path d="M 8,42 Q 114,35 212,42 L 212,92 Q 114,99 8,92 Z" fill="#FEE2E2" opacity="0.45" />
    {/* Blood flow arrow */}
    <path d="M 22,67 L 90,67" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" markerEnd="url(#il1-flow)" />
    <text x="28" y="62" fontSize="6.5" fill="#DC2626" fontFamily={FONT} fontWeight="600">Flow ↑</text>
    {/* Red blood cells */}
    {[50, 88, 126, 162, 195].map((cx, i) => (
      <ellipse key={i} cx={cx} cy={66 + (i % 2 === 0 ? -4 : 4)} rx="8" ry="5"
        fill="#FECACA" stroke="#EF4444" strokeWidth="0.8" />
    ))}
    {/* WBCs inside vessel */}
    {[68, 112, 148].map((cx, i) => (
      <circle key={i} cx={cx} cy={71 + (i % 2 === 0 ? 4 : -4)} r="6"
        fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
    ))}
    {/* Label: Dilated vessel */}
    <text x={12} y={39} fontSize="6.5" fill="#DC2626" fontFamily={FONT} fontWeight="600">Dilated blood vessel</text>
    {/* WBC diapedesis (squeezing through wall) */}
    <circle cx={185} cy={90} r="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
    <path d="M 185,97 L 185,110" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" markerEnd="url(#il1-wbc)" />
    {/* Inflamed tissue */}
    <rect x={8} y={104} width={204} height={36} rx="6" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.2" />
    {/* Damaged cells */}
    {[32, 80, 132].map((cx, i) => (
      <g key={i}>
        <ellipse cx={cx} cy={121} rx="16" ry="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="0.9" strokeDasharray="3 2" />
        <line x1={cx - 6} y1={116} x2={cx - 2} y2={120} stroke="#EF4444" strokeWidth="0.8" />
        <line x1={cx + 3} y1={117} x2={cx + 7} y2={122} stroke="#EF4444" strokeWidth="0.8" />
      </g>
    ))}
    {/* WBCs in tissue migrating toward damage */}
    {[170, 196].map((cx, i) => (
      <g key={i}>
        <circle cx={cx} cy={121} r="5.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
        <path d={`M ${cx - 14},121 L ${cx - 7},121`} stroke="#1D4ED8" strokeWidth="1.2"
          strokeLinecap="round" markerEnd="url(#il1-wbc)" />
      </g>
    ))}
    {/* Labels */}
    <text x="80" y="142" fontSize="7" fill="#DC2626" textAnchor="middle" fontFamily={FONT}>Damaged tissue + redness</text>
    <text x="183" y="142" fontSize="7" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT}>WBCs (chemotaxis)</text>
  </svg>
);

/** Stage 2 — Macrophage: amoeboid cell with pseudopods engulfing pathogen */
const Illus2 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    {/* Macrophage body — large irregular amoeboid shape */}
    <path d="M 70,74 C 55,50 48,32 72,26 C 90,20 102,35 118,28 C 138,20 162,30 168,52
             C 175,72 165,92 158,106 C 148,122 130,128 114,124
             C 96,120 84,130 70,118 C 54,106 56,90 70,74 Z"
      fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
    {/* Nucleus */}
    <ellipse cx={116} cy={76} rx={22} ry={16} fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.4" />
    {/* Nucleolus */}
    <circle cx={116} cy={76} r={5} fill="#93C5FD" />
    {/* Pseudopod 1 — top left, extending toward pathogen */}
    <path d="M 70,74 C 52,68 34,58 22,50 C 14,44 10,36 16,30 C 22,24 32,28 38,36
             C 44,44 48,54 58,62"
      fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="1.8" />
    {/* Pseudopod 2 — right side */}
    <path d="M 168,52 C 182,48 194,52 200,62 C 204,68 198,76 188,76 C 180,76 174,68 168,64"
      fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="1.8" />
    {/* Pathogen being approached by pseudopod 1 */}
    <VirusParticle cx={20} cy={38} r={11} spikes={8} />
    {/* PRR receptor on pseudopod tip */}
    <circle cx={38} cy={36} r={3.5} fill="#7C3AED" stroke="#4C1D95" strokeWidth="1" />
    <line x1={38} y1={36} x2={31} y2={38} stroke="#4C1D95" strokeWidth="1.2" />
    {/* Partially engulfed pathogen inside pseudopod 2 */}
    <circle cx={190} cy={66} r={8} fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.4" />
    {[0, 60, 120, 180, 240, 300].map((deg, i) => {
      const a = deg * Math.PI / 180;
      return <line key={i} x1={190 + Math.cos(a) * 8} y1={66 + Math.sin(a) * 8}
        x2={190 + Math.cos(a) * 11} y2={66 + Math.sin(a) * 11}
        stroke="#EF4444" strokeWidth="1" strokeLinecap="round" />;
    })}
    {/* Labels */}
    <text x={110} y={14} fontSize="8" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="700">Macrophage</text>
    <text x={110} y={141} fontSize="7" fill="#64748B" textAnchor="middle" fontFamily={FONT}>Pseudopods extend — recognise via PRRs</text>
    <text x={20} y={58} fontSize="6.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT}>Pathogen</text>
    <text x={192} y={82} fontSize="6.5" fill="#DC2626" textAnchor="start" fontFamily={FONT}>Engulfed</text>
  </svg>
);

/** Stage 3 — Antigen Presentation: MHC-II + peptide on macrophage membrane, T4 approaching */
const Illus3 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    {/* Macrophage — left cell, partial arc showing membrane */}
    <path d="M 10,148 C 10,90 20,40 60,28 C 90,18 110,30 110,30 L 110,148 Z"
      fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
    {/* Nucleus inside macrophage */}
    <ellipse cx={58} cy={90} rx={28} ry={22} fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.4" />
    <circle cx={58} cy={90} r={6} fill="#93C5FD" />
    {/* Macrophage label */}
    <text x={55} y={130} fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="700">Macrophage (APC)</text>
    {/* MHC-II molecules on membrane surface (right edge of macrophage) */}
    {[38, 70, 102].map((y, i) => (
      <g key={i}>
        {/* MHC-II transmembrane stalk */}
        <line x1={110} y1={y + 14} x2={110} y2={y + 20} stroke="#6D28D9" strokeWidth="1.5" />
        {/* MHC-II extracellular groove */}
        <MHC2 x={120} y={y} small />
        {/* Dashed binding line to groove */}
        <line x1={110} y1={y + 8} x2={112} y2={y + 8} stroke="#6D28D9" strokeWidth="1" strokeDasharray="2 1" />
      </g>
    ))}
    {/* Middle MHC-II label */}
    <text x={138} y={55} fontSize="7" fill="#6D28D9" fontFamily={FONT} fontWeight="600">MHC-II</text>
    <text x={138} y={65} fontSize="6.5" fill="#64748B" fontFamily={FONT}>+ peptide</text>
    {/* T4 lymphocyte approaching from right */}
    <Lymphocyte cx={186} cy={74} r={26} fill="#CCFBF1" stroke="#0D9488" label="T4 cell" />
    {/* TCR on T4 surface pointing toward MHC-II */}
    <line x1={160} y1={74} x2={148} y2={70} stroke="#0D9488" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx={148} cy={70} r={4} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.2" />
    <text x={148} y={58} fontSize="6.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">TCR</text>
    {/* Connection highlight */}
    <path d="M 144,70 Q 136,68 134,70" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
    {/* Title */}
    <text x={110} y={14} fontSize="8" fill="#4338CA" textAnchor="middle" fontFamily={FONT} fontWeight="700">Antigen Presentation</text>
  </svg>
);

/** Stage 4 — T4 Activation: APC presenting to T4 via TCR–MHC-II synapse */
const Illus4 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il4-il2" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
        <path d="M0,0 L5,2.5 L0,5 Z" fill="#7C3AED" />
      </marker>
    </defs>
    {/* APC left */}
    <ellipse cx={62} cy={78} rx={48} ry={46} fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
    <ellipse cx={62} cy={78} rx={18} ry={14} fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
    <text x={62} y={130} fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="700">Macrophage (APC)</text>
    {/* MHC-II with peptide on APC surface facing T4 */}
    <MHC2 x={113} y={62} />
    <text x={126} y={58} fontSize="6.5" fill="#6D28D9" fontFamily={FONT} fontWeight="600">MHC-II + Ag</text>
    {/* Synapse connection */}
    <line x1={124} y1={74} x2={136} y2={74} stroke="#6D28D9" strokeWidth="1.4" strokeDasharray="3 2" />
    {/* TCR on T4 surface */}
    <circle cx={139} cy={74} r={5} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.5" />
    <text x={139} y={89} fontSize="6.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">TCR</text>
    {/* T4 lymphocyte right */}
    <circle cx={172} cy={74} r={40} fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <circle cx={172} cy={74} r={15} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.2" />
    <text x={172} y={122} fontSize="7.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Helper T4 cell</text>
    {/* IL-2 molecules radiating from T4 */}
    {[[-28, -36], [8, -44], [40, -20], [44, 16], [20, 40]].map(([dx, dy], i) => (
      <g key={i}>
        <circle cx={172 + dx} cy={74 + dy} r={5} fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
        <text x={172 + dx} y={74 + dy + 3} fontSize="5.5" fill="#6D28D9" textAnchor="middle" fontFamily={FONT} fontWeight="700">IL</text>
      </g>
    ))}
    <text x={148} y={26} fontSize="7" fill="#7C3AED" fontFamily={FONT} fontWeight="600">Interleukins (IL-2, IL-4)</text>
    <text x={110} y={14} fontSize="8" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">T4 Lymphocyte Activation</text>
  </svg>
);

/** Stage 5 — Humoral Response: B cell → clonal expansion → plasma cells + memory B */
const Illus5 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il5-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#0369A1" />
      </marker>
    </defs>
    {/* Original B lymphocyte */}
    <Lymphocyte cx={22} cy={64} r={18} fill="#DBEAFE" stroke="#0369A1" label="B cell" />
    {/* Clonal expansion arrow */}
    <path d="M 42,64 L 60,64" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" markerEnd="url(#il5-arr)" />
    <text x={51} y={58} fontSize="6" fill="#0369A1" textAnchor="middle" fontFamily={FONT}>×n</text>
    {/* Clone cells */}
    {[[72, 46], [72, 74], [86, 58]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={10} fill="#DBEAFE" stroke="#0369A1" strokeWidth="1.2" />
    ))}
    <text x={79} y={96} fontSize="6.5" fill="#0369A1" textAnchor="middle" fontFamily={FONT}>Clonal expansion</text>
    {/* Differentiation arrows */}
    <path d="M 100,52 L 120,38" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" markerEnd="url(#il5-arr)" />
    <path d="M 100,68 L 120,88" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" markerEnd="url(#il5-arr)" />
    {/* Plasma cell (irregular, secretory) */}
    <path d="M 122,18 C 114,16 112,24 116,32 C 120,40 130,40 136,34 C 142,28 142,18 136,14 C 132,10 128,18 122,18 Z"
      fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
    {/* RER in plasma cell */}
    {[126, 130, 134].map(x => (
      <line key={x} x1={x} y1={20} x2={x} y2={28} stroke="#7DD3FC" strokeWidth="0.8" />
    ))}
    <text x={128} y={46} fontSize="7" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="600">Plasma cell</text>
    {/* Antibodies secreted */}
    {[[148, 22], [160, 30], [152, 40]].map(([x, y], i) => (
      <Antibody key={i} x={x} y={y + 14} color="#0369A1" scale={0.7} />
    ))}
    <text x={168} y={28} fontSize="6.5" fill="#0369A1" fontFamily={FONT} fontWeight="600">Antibodies</text>
    {/* Antigen targets */}
    <circle cx={195} cy={22} r={9} fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.2" />
    {[0, 90, 180, 270].map((deg, i) => {
      const a = deg * Math.PI / 180;
      return <line key={i} x1={195 + Math.cos(a) * 9} y1={22 + Math.sin(a) * 9}
        x2={195 + Math.cos(a) * 13} y2={22 + Math.sin(a) * 13}
        stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />;
    })}
    {/* Memory B cell */}
    <circle cx={128} cy={92} r={15} fill="#DBEAFE" stroke="#0369A1" strokeWidth="1.8" />
    <circle cx={128} cy={92} r={7} fill="#BFDBFE" stroke="#0369A1" strokeWidth="1" />
    <text x={128} y={114} fontSize="7" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="600">Memory B cell</text>
    <text x={110} y={140} fontSize="6.5" fill="#64748B" textAnchor="middle" fontFamily={FONT}>Memory cells persist for future exposures</text>
    <text x={110} y={13} fontSize="8" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">Humoral Immune Response</text>
  </svg>
);

/** Stage 6 — Cell-Mediated: CTL recognising infected cell, perforin, apoptosis */
const Illus6 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    {/* Infected body cell (left) */}
    <ellipse cx={62} cy={78} rx={50} ry={44} fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" strokeDasharray="5 3" />
    {/* Nucleus */}
    <ellipse cx={55} cy={78} rx={18} ry={14} fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.3" />
    {/* Viral particles inside cell */}
    {[[34, 58], [70, 60], [42, 94], [72, 95]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={5} fill="#FEE2E2" stroke="#DC2626" strokeWidth="1" />
        {[0, 90, 180, 270].map((deg, j) => {
          const a = deg * Math.PI / 180;
          return <line key={j} x1={x + Math.cos(a) * 5} y1={y + Math.sin(a) * 5}
            x2={x + Math.cos(a) * 7.5} y2={y + Math.sin(a) * 7.5}
            stroke="#DC2626" strokeWidth="0.9" strokeLinecap="round" />;
        })}
      </g>
    ))}
    {/* MHC-I on infected cell surface */}
    {[50, 78, 106].map((y, i) => (
      <MHC1 key={i} x={115} y={y - 6} />
    ))}
    <text x={95} y={130} fontSize="7" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Infected cell (MHC-I)</text>
    {/* CTL (right) */}
    <circle cx={180} cy={74} r={32} fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
    <circle cx={180} cy={74} r={13} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.3" />
    <text x={180} y={116} fontSize="7.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">CTL (T8)</text>
    {/* TCR on CTL */}
    <circle cx={148} cy={74} r={5} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.5" />
    <text x={148} y={64} fontSize="6.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">TCR</text>
    {/* Perforin pores in infected cell membrane */}
    {[60, 74, 88].map((y, i) => (
      <g key={i}>
        <ellipse cx={113} cy={y} rx={3.5} ry={6} fill="#7C3AED" opacity="0.6" />
      </g>
    ))}
    {/* Granzymes entering */}
    <path d="M 145,68 L 122,70" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 2" />
    <path d="M 145,78 L 122,78" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 2" />
    <text x={130} y={58} fontSize="6.5" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Perforin pores</text>
    {/* Apoptosis fragments top-right of infected cell */}
    {[[82, 26], [100, 20], [64, 22]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={6} ry={4.5}
        fill="#EDE9FE" stroke="#7C3AED" strokeWidth="0.9"
        transform={`rotate(${i * 35}, ${x}, ${y})`} />
    ))}
    <text x={83} y={14} fontSize="6.5" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Apoptosis</text>
    <text x={110} y={144} fontSize="7" fill="#64748B" textAnchor="middle" fontFamily={FONT}>CTL releases perforin → granzymes → apoptosis</text>
  </svg>
);

/** Stage 7 — Elimination: immune complexes + CTL clearing */
const Illus7 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il7-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#059669" />
      </marker>
    </defs>
    {/* Divider line */}
    <line x1={110} y1={20} x2={110} y2={135} stroke="#E2E8F0" strokeWidth="1.2" strokeDasharray="4 3" />
    <text x={55} y={14} fontSize="7.5" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">Humoral</text>
    <text x={165} y={14} fontSize="7.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Cell-Mediated</text>
    {/* LEFT — Immune complex: pathogen coated with antibodies */}
    <circle cx={55} cy={72} r={18} fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.6" />
    {[0, 72, 144, 216, 288].map((deg, i) => {
      const a = deg * Math.PI / 180;
      const bx = 55 + Math.cos(a) * 18, by = 72 + Math.sin(a) * 18;
      return <Antibody key={i} x={bx} y={by + 14} color="#0369A1" scale={0.7} />;
    })}
    <text x={55} y={110} fontSize="7" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="600">Immune complex</text>
    <text x={55} y={120} fontSize="6.5" fill="#64748B" textAnchor="middle" fontFamily={FONT}>Neutralised pathogen</text>
    {/* Cleared marker */}
    <circle cx={88} cy={50} r={10} fill="#DCFCE7" stroke="#059669" strokeWidth="1.5" />
    <text x={88} y={54} fontSize="8" fill="#059669" textAnchor="middle" fontFamily={FONT} fontWeight="700">✓</text>
    {/* RIGHT — CTL killing infected cell */}
    {/* Infected cell — fragmenting */}
    <path d="M 130,72 C 128,56 136,44 148,44 C 160,44 166,52 162,64 C 158,74 160,84 152,88 C 144,92 132,86 130,72 Z"
      fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="4 2" />
    {/* Fragmentation */}
    <ellipse cx={136} cy={52} rx={8} ry={5} fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.9" transform="rotate(-20,136,52)" />
    <ellipse cx={158} cy={56} rx={7} ry={4.5} fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.9" transform="rotate(15,158,56)" />
    <ellipse cx={148} cy={82} rx={8} ry={5} fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.9" transform="rotate(10,148,82)" />
    {/* CTL */}
    <circle cx={192} cy={68} r={22} fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.8" />
    <circle cx={192} cy={68} r={9} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.2" />
    <text x={192} y={96} fontSize="7" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">CTL</text>
    {/* Perforin arrows */}
    <path d="M 170,68 L 160,68" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" />
    <text x={165} y={110} fontSize="7" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Apoptosis</text>
    <text x={165} y={120} fontSize="6.5" fill="#64748B" textAnchor="middle" fontFamily={FONT}>Infected cell cleared</text>
    <text x={110} y={140} fontSize="7.5" fill="#059669" textAnchor="middle" fontFamily={FONT} fontWeight="700">Infection eliminated</text>
  </svg>
);

/** Stage 8 — Memory: memory B + T cells persisting, rapid secondary response */
const Illus8 = () => (
  <svg viewBox="0 0 220 148" fill="none" className="w-full h-auto">
    <defs>
      <marker id="il8-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" fill="#6D28D9" />
      </marker>
    </defs>
    {/* Time bar at bottom */}
    <line x1={10} y1={130} x2={210} y2={130} stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <text x={110} y={143} fontSize="7.5" fill="#64748B" textAnchor="middle" fontFamily={FONT}>Time after primary response →</text>
    {/* Memory B cell */}
    <circle cx={65} cy={72} r={28} fill="#DBEAFE" stroke="#0369A1" strokeWidth="2" />
    <circle cx={65} cy={72} r={12} fill="#BFDBFE" stroke="#0369A1" strokeWidth="1.4" />
    <circle cx={65} cy={72} r={4} fill="#93C5FD" />
    <text x={65} y={108} fontSize="7.5" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">Memory B cell</text>
    {/* Memory T cell */}
    <circle cx={155} cy={72} r={28} fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <circle cx={155} cy={72} r={12} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.4" />
    <circle cx={155} cy={72} r={4} fill="#6EE7B7" />
    <text x={155} y={108} fontSize="7.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Memory T cell</text>
    {/* Antigen re-exposure arrow */}
    <VirusParticle cx={110} cy={28} r={11} spikes={7} />
    <text x={110} y={18} fontSize="6.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT} fontWeight="600">2nd exposure</text>
    {/* Rapid activation arrows from antigen to both cells */}
    <path d="M 100,38 L 82,56" stroke="#6D28D9" strokeWidth="1.8" strokeLinecap="round" markerEnd="url(#il8-arr)" />
    <path d="M 120,38 L 138,56" stroke="#6D28D9" strokeWidth="1.8" strokeLinecap="round" markerEnd="url(#il8-arr)" />
    {/* "Fast" labels */}
    <text x={84} y={47} fontSize="6.5" fill="#6D28D9" fontFamily={FONT} fontWeight="600">Rapid</text>
    <text x={136} y={47} fontSize="6.5" fill="#6D28D9" fontFamily={FONT} fontWeight="600">Rapid</text>
    {/* "Long-lived" text */}
    <text x={110} y={122} fontSize="7" fill="#6D28D9" textAnchor="middle" fontFamily={FONT} fontWeight="600">Long-lived — immunological memory</text>
  </svg>
);

/** PathwayIllustration: maps stageId → the correct SVG illustration */
export const PathwayIllustration = ({ stageId }: { stageId: number }) => {
  const illustrations = [
    <Illus0 key={0} />,
    <Illus1 key={1} />,
    <Illus2 key={2} />,
    <Illus3 key={3} />,
    <Illus4 key={4} />,
    <Illus5 key={5} />,
    <Illus6 key={6} />,
    <Illus7 key={7} />,
    <Illus8 key={8} />,
  ];
  return illustrations[stageId] ?? illustrations[0];
};

/* ─────────────────────────────────────────────────────────
   PHAGOCYTOSIS STEP-BY-STEP ILLUSTRATIONS (viewBox 130×100)
   Improved versions — biologically accurate
───────────────────────────────────────────────────────── */

export const PhagoCellIllustration = ({ step }: { step: number }) => {
  const svgs = [
    /* Step 0 — Adhesion: PRR contacts PAMP on pathogen surface */
    <svg key={0} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      {/* Macrophage body */}
      <ellipse cx="72" cy="56" rx="48" ry="36" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      {/* Nucleus */}
      <ellipse cx="72" cy="56" rx="12" ry="9" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="72" cy="56" r="3.5" fill="#93C5FD" />
      {/* Toll-like receptor (PRR) on macrophage surface — left side */}
      <line x1="24" y1="56" x2="16" y2="56" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="56" r="4" fill="#7DD3FC" stroke="#1D4ED8" strokeWidth="1.3" />
      <text x="18" y="50" fontSize="6" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">PRR</text>
      {/* Pathogen with PAMP */}
      <circle cx="6" cy="56" r="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const a = deg * Math.PI / 180;
        return <line key={i} x1={6 + Math.cos(a) * 10} y1={56 + Math.sin(a) * 10}
          x2={6 + Math.cos(a) * 14} y2={56 + Math.sin(a) * 14}
          stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />;
      })}
      {/* PAMP label */}
      <text x="6" y="75" fontSize="6" fill="#EF4444" textAnchor="middle" fontFamily={FONT} fontWeight="600">PAMP</text>
      {/* Binding indicator */}
      <text x="65" y="90" fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">PRR recognises PAMP</text>
    </svg>,

    /* Step 1 — Engulfment: pseudopods wrapping around pathogen */
    <svg key={1} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      {/* Macrophage body */}
      <ellipse cx="72" cy="56" rx="46" ry="34" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      <ellipse cx="72" cy="56" rx="11" ry="8" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {/* Pseudopod upper arm */}
      <path d="M 26,45 C 14,36 8,22 18,18 C 28,14 36,24 40,34 C 43,41 46,46 52,50"
        fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      {/* Pseudopod lower arm */}
      <path d="M 26,67 C 14,76 8,90 18,92 C 28,96 36,86 40,76 C 43,70 46,64 52,61"
        fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      {/* Pathogen partially enclosed */}
      <circle cx="20" cy="56" r="12" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" />
      {[30, 90, 150, 210, 270, 330].map((deg, i) => {
        const a = deg * Math.PI / 180;
        return <line key={i} x1={20 + Math.cos(a) * 12} y1={56 + Math.sin(a) * 12}
          x2={20 + Math.cos(a) * 15.5} y2={56 + Math.sin(a) * 15.5}
          stroke="#EF4444" strokeWidth="1.1" strokeLinecap="round" />;
      })}
      <text x="65" y="90" fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Pseudopods surround pathogen</text>
    </svg>,

    /* Step 2 — Phagosome: pathogen sealed in membrane vesicle */
    <svg key={2} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      {/* Macrophage body */}
      <ellipse cx="72" cy="54" rx="48" ry="36" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      <ellipse cx="72" cy="54" rx="12" ry="9" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {/* Phagosome vesicle */}
      <circle cx="36" cy="54" r="18" fill="#FEE2E2" stroke="#2D6FBF" strokeWidth="2" strokeDasharray="4 2.5" />
      {/* Pathogen inside phagosome */}
      <circle cx="36" cy="54" r="10" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.4" />
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const a = deg * Math.PI / 180;
        return <line key={i} x1={36 + Math.cos(a) * 10} y1={54 + Math.sin(a) * 10}
          x2={36 + Math.cos(a) * 13} y2={54 + Math.sin(a) * 13}
          stroke="#EF4444" strokeWidth="1" strokeLinecap="round" />;
      })}
      {/* Phagosome label */}
      <text x="36" y="78" fontSize="7" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Phagosome</text>
      <text x="65" y="90" fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Membrane-bound vesicle formed</text>
    </svg>,

    /* Step 3 — Lysosome fusion: lysosome moves toward phagosome */
    <svg key={3} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <defs>
        <marker id="ph3-arr" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#D97706" />
        </marker>
      </defs>
      {/* Macrophage body */}
      <ellipse cx="72" cy="54" rx="48" ry="36" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      <ellipse cx="72" cy="54" rx="12" ry="9" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {/* Phagosome */}
      <circle cx="36" cy="60" r="16" fill="#FEE2E2" stroke="#2D6FBF" strokeWidth="1.8" strokeDasharray="4 2" />
      <circle cx="36" cy="60" r="9" fill="#FECACA" stroke="#EF4444" strokeWidth="1.2" />
      {/* Lysosome — yellow, round, above phagosome */}
      <circle cx="64" cy="36" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      {/* Enzyme dots in lysosome */}
      {[[60, 33], [68, 33], [62, 40], [67, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} fill="#D97706" opacity="0.7" />
      ))}
      <text x="64" y="53" fontSize="6.5" fill="#92400E" textAnchor="middle" fontFamily={FONT} fontWeight="700">Lysosome</text>
      {/* Movement arrow */}
      <path d="M 58,48 Q 50,54 46,58" stroke="#D97706" strokeWidth="2" strokeLinecap="round"
        fill="none" markerEnd="url(#ph3-arr)" />
      <text x="65" y="90" fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Lysosome fuses → phagolysosome</text>
    </svg>,

    /* Step 4 — Digestion: phagolysosome with broken pathogen fragments */
    <svg key={4} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      {/* Macrophage body */}
      <ellipse cx="72" cy="54" rx="48" ry="36" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      <ellipse cx="72" cy="54" rx="12" ry="9" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {/* Phagolysosome (merged, yellow-orange) */}
      <circle cx="38" cy="56" r="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      {/* Digested fragments — irregular shapes */}
      {[[32, 50], [44, 50], [36, 60], [44, 61], [30, 58], [38, 53]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={3.5} ry={2.5}
          fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.8"
          transform={`rotate(${i * 30}, ${x}, ${y})`} />
      ))}
      {/* Hydrolytic enzyme label */}
      <text x="38" y="80" fontSize="6.5" fill="#92400E" textAnchor="middle" fontFamily={FONT} fontWeight="600">Phagolysosome</text>
      {/* pH arrow */}
      <text x="38" y="72" fontSize="6" fill="#D97706" textAnchor="middle" fontFamily={FONT}>pH ↓ enzymes active</text>
      <text x="65" y="90" fontSize="7.5" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="600">Enzymes digest the pathogen</text>
    </svg>,

    /* Step 5 — Waste Release + MHC-II presentation */
    <svg key={5} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <defs>
        <marker id="ph5-arr" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#059669" />
        </marker>
      </defs>
      {/* Macrophage body */}
      <ellipse cx="68" cy="55" rx="47" ry="36" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
      <ellipse cx="66" cy="55" rx="11" ry="8" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {/* Digestion vacuole (residual) */}
      <circle cx="40" cy="56" r="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
      {[[36, 52], [44, 52], [38, 60], [44, 60]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={2.5} ry={2} fill="#86EFAC" stroke="#059669" strokeWidth="0.8" />
      ))}
      {/* Exocytosis — waste exiting left */}
      {[[14, 38], [12, 55], [16, 68]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={4} ry={3} fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.8" />
          <path d={`M ${x + 12},${54} L ${x + 6},${y}`} stroke="#64748B" strokeWidth={0.9} strokeDasharray="2 1.5" />
        </g>
      ))}
      <text x="14" y="82" fontSize="6" fill="#EF4444" textAnchor="middle" fontFamily={FONT}>Waste out</text>
      {/* MHC-II on surface */}
      <MHC2 x={108} y={44} small />
      <MHC2 x={108} y={62} small />
      {/* Arrows from interior to surface */}
      <path d="M 62,50 L 88,52" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#ph5-arr)" />
      <path d="M 62,60 L 88,64" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#ph5-arr)" />
      {/* MHC-II label */}
      <text x="116" y="42" fontSize="6.5" fill="#6D28D9" textAnchor="start" fontFamily={FONT} fontWeight="700">MHC-II</text>
      <text x="116" y="51" fontSize="5.5" fill="#64748B" textAnchor="start" fontFamily={FONT}>+ peptide</text>
      <text x="65" y="90" fontSize="7.5" fill="#059669" textAnchor="middle" fontFamily={FONT} fontWeight="600">Peptides displayed on MHC-II</text>
    </svg>,
  ];
  return svgs[step] ?? svgs[0];
};

/* ─────────────────────────────────────────────────────────
   T4 ACTIVATION DIAGRAM
   Shows the immunological synapse: APC–T4 molecular contact
───────────────────────────────────────────────────────── */
export const T4ActivationDiagram = () => (
  <svg viewBox="0 0 480 180" fill="none" className="w-full h-auto">
    <defs>
      <marker id="t4-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill="#0D9488" />
      </marker>
      <marker id="t4-il" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill="#7C3AED" />
      </marker>
    </defs>

    {/* ── APC (macrophage) ── */}
    <ellipse cx="90" cy="90" rx="72" ry="62" fill="#DBEAFE" stroke="#2D6FBF" strokeWidth="2" />
    {/* Nucleus */}
    <ellipse cx="85" cy="90" rx="24" ry="18" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.5" />
    <circle cx="85" cy="90" r="6" fill="#93C5FD" />
    <text x="90" y="168" fontSize="9" fill="#1D4ED8" textAnchor="middle" fontFamily={FONT} fontWeight="700">Macrophage (APC)</text>

    {/* MHC-II + peptide on APC surface */}
    <MHC2 x={171} y={62} />
    <MHC2 x={171} y={96} />
    <text x="185" y="58" fontSize="8" fill="#6D28D9" fontFamily={FONT} fontWeight="700">MHC-II</text>
    <text x="185" y="68" fontSize="7" fill="#64748B" fontFamily={FONT}>+ antigenic peptide</text>

    {/* Immunological synapse */}
    <rect x="196" y="58" width="6" height="62" rx="3" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1" strokeDasharray="3 2" />
    <text x="199" y="52" fontSize="7.5" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Synapse</text>

    {/* TCR on T4 surface */}
    <circle cx={209} cy={78} r={7} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.8" />
    <circle cx={209} cy={105} r={7} fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.8" />
    <text x="209" y="120" fontSize="7.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">TCR</text>

    {/* ── T4 lymphocyte ── */}
    <circle cx="320" cy="90" rx="78" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
    <circle cx="320" cy="90" r="28" fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.5" />
    <circle cx="320" cy="90" r="10" fill="#6EE7B7" />
    <text x="320" y="178" fontSize="9" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Helper T4 Lymphocyte (CD4+)</text>

    {/* Interleukin release arrows */}
    {[[-50, -52], [-18, -64], [30, -66], [64, -40], [72, 8]].map(([dx, dy], i) => (
      <g key={i}>
        <path d={`M ${320 + dx * 0.55},${90 + dy * 0.55} L ${320 + dx},${90 + dy}`}
          stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" markerEnd="url(#t4-il)" />
        <circle cx={320 + dx + (dx > 0 ? 8 : -8)} cy={90 + dy + (dy < 0 ? -8 : 4)} r={7}
          fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
        <text x={320 + dx + (dx > 0 ? 8 : -8)} y={90 + dy + (dy < 0 ? -5 : 7)}
          fontSize="6" fill="#6D28D9" textAnchor="middle" fontFamily={FONT} fontWeight="700">IL</text>
      </g>
    ))}
    <text x="290" y="14" fontSize="8.5" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">Interleukins activate B and T8 cells</text>

    {/* Activation arrows → B and T8 cells (right) */}
    <path d="M 400,70 L 455,50" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" markerEnd="url(#t4-arr)" />
    <path d="M 400,110 L 455,130" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" markerEnd="url(#t4-arr)" />
    {/* B cell label */}
    <circle cx="460" cy="42" r="14" fill="#DBEAFE" stroke="#0369A1" strokeWidth="1.6" />
    <text x="460" y="46" fontSize="7" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">B cell</text>
    {/* T8 cell label */}
    <circle cx="460" cy="138" r="14" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
    <text x="460" y="142" fontSize="7" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="700">T8 cell</text>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   HUMORAL RESPONSE DIAGRAM
   Antibody–antigen lock-and-key specificity
───────────────────────────────────────────────────────── */
export const HumoralDiagram = () => (
  <svg viewBox="0 0 420 130" fill="none" className="w-full h-auto">
    <text x="210" y="14" fontSize="9" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">
      Antibodies binding specifically to antigens
    </text>
    {/* Three antibody–antigen pairs */}
    {[70, 210, 350].map((cx, i) => (
      <g key={i}>
        {/* Antibody Y-shape (stem at bottom) */}
        {/* Stem (Fc) */}
        <line x1={cx} y1={110} x2={cx} y2={84} stroke="#0369A1" strokeWidth="5" strokeLinecap="round" />
        {/* Hinge region */}
        <circle cx={cx} cy={82} r={4} fill="#7DD3FC" stroke="#0369A1" strokeWidth="1.2" />
        {/* Left arm (Fab) */}
        <line x1={cx} y1={82} x2={cx - 24} y2={54} stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
        {/* Right arm (Fab) */}
        <line x1={cx} y1={82} x2={cx + 24} y2={54} stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
        {/* Fab binding tips */}
        <circle cx={cx - 24} cy={52} r={6} fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
        <circle cx={cx + 24} cy={52} r={6} fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.8" />
        {/* Antigen epitopes bound at Fab tips */}
        <circle cx={cx - 24} cy={40} r={8} fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
        <circle cx={cx + 24} cy={40} r={8} fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
        {/* Spike proteins on antigen */}
        {[0, 90, 180, 270].map((deg, j) => {
          const a = deg * Math.PI / 180;
          return (
            <React.Fragment key={j}>
              <line x1={cx - 24 + Math.cos(a) * 8} y1={40 + Math.sin(a) * 8}
                x2={cx - 24 + Math.cos(a) * 12} y2={40 + Math.sin(a) * 12}
                stroke="#DC2626" strokeWidth="1.2" strokeLinecap="round" />
              <line x1={cx + 24 + Math.cos(a) * 8} y1={40 + Math.sin(a) * 8}
                x2={cx + 24 + Math.cos(a) * 12} y2={40 + Math.sin(a) * 12}
                stroke="#DC2626" strokeWidth="1.2" strokeLinecap="round" />
            </React.Fragment>
          );
        })}
        {/* Fit indicator */}
        <text x={cx} y={122} fontSize="7.5" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="600">
          Antibody
        </text>
      </g>
    ))}
    {/* Antigen labels above */}
    <text x="70" y="26" fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT}>Antigen</text>
    <text x="210" y="26" fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT}>Antigen</text>
    <text x="350" y="26" fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily={FONT}>Antigen</text>
    {/* Lock-and-key note */}
    <text x="210" y="130" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily={FONT} fontStyle="italic">
      Lock-and-key specificity: each antibody binds only its specific antigen
    </text>
  </svg>
);

/* ─────────────────────────────────────────────────────────
   CELL-MEDIATED RESPONSE DIAGRAM
   CTL–target cell recognition → perforin/granzyme → apoptosis
───────────────────────────────────────────────────────── */
export const CellMediatedDiagram = () => (
  <svg viewBox="0 0 480 180" fill="none" className="w-full h-auto">
    <defs>
      <marker id="cmd-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill="#7C3AED" />
      </marker>
      <marker id="cmd-frag" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill="#EF4444" />
      </marker>
    </defs>

    {/* ── Infected body cell (left) ── */}
    <ellipse cx="105" cy="90" rx="82" ry="68" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
    {/* Nucleus with fragmentation (partial) */}
    <ellipse cx="96" cy="90" rx="28" ry="22" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.5" />
    {/* Viral particles inside */}
    {[[70, 60], [120, 62], [76, 108], [118, 110]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={6} fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.1" />
        {[0, 90, 180, 270].map((deg, j) => {
          const a = deg * Math.PI / 180;
          return <line key={j} x1={x + Math.cos(a) * 6} y1={y + Math.sin(a) * 6}
            x2={x + Math.cos(a) * 9} y2={y + Math.sin(a) * 9}
            stroke="#DC2626" strokeWidth="1" strokeLinecap="round" />;
        })}
      </g>
    ))}
    <text x="105" y="172" fontSize="8.5" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="700">Infected cell</text>

    {/* MHC-I on infected cell surface (right edge) */}
    {[52, 82, 112, 138].map((y, i) => (
      <g key={i}>
        <MHC1 x={190} y={y - 6} />
      </g>
    ))}
    <text x="200" y="46" fontSize="8" fill="#7C3AED" textAnchor="middle" fontFamily={FONT} fontWeight="600">MHC-I</text>
    <text x="200" y="56" fontSize="7" fill="#64748B" textAnchor="middle" fontFamily={FONT}>(viral peptide)</text>

    {/* ── Perforin pores (center) ── */}
    <text x="248" y="24" fontSize="8" fill="#6D28D9" textAnchor="middle" fontFamily={FONT} fontWeight="700">Perforin pores</text>
    {[60, 80, 100, 120].map((y, i) => (
      <ellipse key={i} cx={245} cy={y} rx={5} ry={8} fill="#7C3AED" opacity="0.65" />
    ))}
    {/* Granzymes entering through pores */}
    {[70, 100].map((y, i) => (
      <path key={i} d={`M 285,${y} L 255,${y}`} stroke="#6D28D9" strokeWidth="1.8"
        strokeLinecap="round" strokeDasharray="4 2.5" markerEnd="url(#cmd-arr)" />
    ))}
    <text x="277" y="64" fontSize="7.5" fill="#6D28D9" textAnchor="middle" fontFamily={FONT} fontWeight="600">Granzymes</text>
    <text x="277" y="74" fontSize="7" fill="#64748B" textAnchor="middle" fontFamily={FONT}>enter → trigger</text>
    <text x="277" y="84" fontSize="7" fill="#64748B" textAnchor="middle" fontFamily={FONT}>apoptosis</text>

    {/* ── CTL (right) ── */}
    <circle cx="385" cy="90" r="72" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
    <circle cx="385" cy="90" r="30" fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.5" />
    <circle cx="385" cy="90" r="12" fill="#6EE7B7" />
    <text x="385" y="172" fontSize="8.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Cytotoxic T8 lymphocyte (CTL)</text>

    {/* TCR on CTL surface */}
    <circle cx="312" cy="84" r="7.5" fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.8" />
    <circle cx="312" cy="104" r="7.5" fill="#A7F3D0" stroke="#0D9488" strokeWidth="1.8" />
    <text x="312" y="118" fontSize="8" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="600">TCR</text>

    {/* Apoptosis — nuclear fragmentation top-right of infected cell */}
    {[[60, 18], [100, 12], [138, 20], [162, 36]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={10} ry={7}
        fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.1"
        transform={`rotate(${i * 28}, ${x}, ${y})`} />
    ))}
    <text x="110" y="8" fontSize="8" fill="#EF4444" textAnchor="middle" fontFamily={FONT} fontWeight="700">Apoptosis</text>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════════════
   STAGE MINI-ICONS  —  viewBox 0 0 36 36  ·  rendered at h-5 w-5 (20 px)
   One bespoke scientific illustration per immune-response stage.
   Uses bold strokes and high-contrast fills to remain legible at 20 px.
═══════════════════════════════════════════════════════════════════════════ */

/** Stage 0 — Antigen / Pathogen Entry: icosahedral virus with glycoprotein spikes */
const SI0 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* Capsid body */}
    <circle cx="18" cy="18" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
    {/* Icosahedral surface patches */}
    <path d="M18 9 L24 14 L18 15 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth="0.7" />
    <path d="M18 9 L12 14 L18 15 Z" fill="#FECACA" stroke="#DC2626" strokeWidth="0.7" />
    <path d="M24 14 L27 20 L22 21 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth="0.7" />
    <path d="M12 14 L9 20 L14 21 Z" fill="#FECACA" stroke="#DC2626" strokeWidth="0.7" />
    <path d="M18 27 L24 22 L18 21 Z" fill="#FCA5A5" stroke="#DC2626" strokeWidth="0.7" />
    <path d="M18 27 L12 22 L18 21 Z" fill="#FECACA" stroke="#DC2626" strokeWidth="0.7" />
    {/* Glycoprotein spikes */}
    {[0, 51, 103, 154, 206, 257, 309].map((deg, i) => {
      const a = (deg * Math.PI) / 180;
      return (
        <g key={i}>
          <line
            x1={18 + Math.cos(a) * 9} y1={18 + Math.sin(a) * 9}
            x2={18 + Math.cos(a) * 13.5} y2={18 + Math.sin(a) * 13.5}
            stroke="#991B1B" strokeWidth="1.3" strokeLinecap="round"
          />
          <circle cx={18 + Math.cos(a) * 14.2} cy={18 + Math.sin(a) * 14.2} r="1.3" fill="#DC2626" />
        </g>
      );
    })}
    {/* Nucleic acid strand inside */}
    <path d="M13 18 Q15.5 15 18 18 Q20.5 21 23 18" stroke="#EF4444" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

/** Stage 1 — Inflammatory Reaction: blood vessel cross-section with diapedesis */
const SI1 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    <defs>
      <marker id="si1-arr" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
        <path d="M0,0 L4,2 L0,4 Z" fill="#EA580C" />
      </marker>
    </defs>
    {/* Vessel wall — top */}
    <path d="M3 11 Q18 8 33 11" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" fill="none" />
    {/* Vessel wall — bottom */}
    <path d="M3 25 Q18 28 33 25" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" fill="none" />
    {/* Vessel lumen fill */}
    <path d="M3 11 Q18 8 33 11 L33 25 Q18 28 3 25 Z" fill="#FFF7ED" />
    {/* Red blood cells — biconcave disc ellipses */}
    <ellipse cx="10" cy="18" rx="4.5" ry="2.8" fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.9" />
    <ellipse cx="10" cy="18" rx="2.2" ry="1.4" fill="#FEE2E2" />
    <ellipse cx="21" cy="16" rx="4" ry="2.5" fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.9" />
    <ellipse cx="21" cy="16" rx="2" ry="1.2" fill="#FEE2E2" />
    {/* Neutrophil squeezing through top wall (diapedesis) */}
    <circle cx="30" cy="11" r="4.5" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1.1" />
    {/* Multi-lobed nucleus inside neutrophil */}
    <ellipse cx="28.5" cy="10" rx="1.4" ry="1.1" fill="#CA8A04" opacity="0.75" />
    <ellipse cx="31" cy="11" rx="1.2" ry="1" fill="#CA8A04" opacity="0.75" />
    {/* Chemotaxis arrow — cell migrating toward tissue below */}
    <line x1="30" y1="15.5" x2="30" y2="22"
      stroke="#EA580C" strokeWidth="1.2" strokeLinecap="round" markerEnd="url(#si1-arr)" />
    {/* Inflammation signal dots in tissue */}
    <circle cx="10" cy="31" r="1.5" fill="#FB923C" opacity="0.65" />
    <circle cx="18" cy="32.5" r="1.2" fill="#FB923C" opacity="0.5" />
    <circle cx="26" cy="31" r="1.4" fill="#FB923C" opacity="0.6" />
  </svg>
);

/** Stage 2 — Phagocytosis / Macrophage: amoeboid cell engulfing pathogen */
const SI2 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* Macrophage body — irregular amoeboid outline */}
    <path d="M7 22 C5 17 6 11 11 8 C16 5 22 7 26 11 C30 14 31 21 28 25 C25 29 19 31 14 29 C10 27 8 26 7 22 Z"
      fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
    {/* Pseudopod extending toward pathogen */}
    <path d="M26 11 C29 8 33 7 34 9 C35 11 33 15 30 14 L26 11 Z"
      fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.2" />
    {/* Kidney-shaped nucleus */}
    <path d="M11 19 C10 16 12 13 15 14 C18 15 20 18 18 21 C16 23 11 22 11 19 Z"
      fill="#93C5FD" stroke="#1D4ED8" strokeWidth="0.9" />
    <circle cx="14" cy="17" r="1.8" fill="#1D4ED8" opacity="0.35" />
    {/* Pathogen being engulfed */}
    <circle cx="31" cy="9" r="3.2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.1" />
    {[0, 90, 180, 270].map((deg, i) => {
      const a = (deg * Math.PI) / 180;
      return (
        <line key={i}
          x1={31 + Math.cos(a) * 3.2} y1={9 + Math.sin(a) * 3.2}
          x2={31 + Math.cos(a) * 5.5} y2={9 + Math.sin(a) * 5.5}
          stroke="#DC2626" strokeWidth="0.9" strokeLinecap="round"
        />
      );
    })}
    {/* PRR receptor on pseudopod tip */}
    <circle cx="32" cy="10.5" r="1.6" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="0.7" />
  </svg>
);

/** Stage 3 — Antigen Presentation: APC presenting MHC-II peptide to T4 lymphocyte */
const SI3 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* APC body */}
    <ellipse cx="10" cy="20" rx="8" ry="9.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
    {/* APC nucleus */}
    <ellipse cx="9" cy="21" rx="3.5" ry="3" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="0.8" />
    {/* MHC-II groove on APC surface */}
    <rect x="16.5" y="17" width="5" height="4" rx="1.2" fill="#1D4ED8" />
    {/* Antigenic peptide in MHC-II groove */}
    <rect x="17" y="18" width="4" height="2" rx="0.6" fill="#EF4444" />
    {/* T4 lymphocyte */}
    <circle cx="29" cy="20" r="6.5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.4" />
    {/* T4 nucleus */}
    <circle cx="29" cy="20" r="2.5" fill="#A7F3D0" stroke="#0D9488" strokeWidth="0.8" />
    {/* TCR prongs on T4 reaching toward MHC-II */}
    <line x1="22.5" y1="17.5" x2="24" y2="16.5" stroke="#0D9488" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="22.5" y1="22.5" x2="24" y2="23.5" stroke="#0D9488" strokeWidth="1.2" strokeLinecap="round" />
    {/* Recognition line */}
    <path d="M21.5 20 L22.5 17.5 M21.5 20 L22.5 22.5" stroke="#7C3AED" strokeWidth="0.9" fill="none" />
    {/* IL signal dots */}
    <circle cx="21" cy="12" r="1.8" fill="#7C3AED" opacity="0.7" />
    <circle cx="24" cy="29" r="1.4" fill="#7C3AED" opacity="0.5" />
  </svg>
);

/** Stage 4 — T4 Lymphocyte Activation: immunological synapse, IL-2 release, B + T8 activation */
const SI4 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    <defs>
      <marker id="si4-arr" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
        <path d="M0,0 L4,2 L0,4 Z" fill="#059669" />
      </marker>
    </defs>
    {/* APC */}
    <ellipse cx="8" cy="18" rx="6" ry="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <ellipse cx="8" cy="19" rx="2.5" ry="2" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="0.7" />
    {/* MHC-II + peptide */}
    <rect x="13" y="16.5" width="4" height="3" rx="0.8" fill="#1D4ED8" />
    <rect x="13.5" y="17.5" width="3" height="1.5" rx="0.4" fill="#EF4444" />
    {/* T4 cell */}
    <circle cx="27" cy="18" r="7" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.3" />
    <circle cx="27" cy="18" r="2.5" fill="#6EE7B7" stroke="#0D9488" strokeWidth="0.8" />
    {/* TCR contacts */}
    <line x1="17" y1="16.5" x2="19.5" y2="15" stroke="#0D9488" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="17" y1="19.5" x2="19.5" y2="21" stroke="#0D9488" strokeWidth="1.1" strokeLinecap="round" />
    {/* IL-2 signal molecules radiating */}
    <circle cx="32" cy="11" r="1.8" fill="#7C3AED" opacity="0.7" />
    <circle cx="35" cy="18" r="1.5" fill="#7C3AED" opacity="0.6" />
    <circle cx="32" cy="25" r="1.6" fill="#7C3AED" opacity="0.65" />
    {/* Small B cell and T8 cell being activated */}
    <circle cx="4" cy="7" r="3" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="0.9" />
    <circle cx="4" cy="31" r="3" fill="#F0FDFA" stroke="#7C3AED" strokeWidth="0.9" />
    {/* Activation arrows */}
    <path d="M20 12 L7 9" stroke="#059669" strokeWidth="1" strokeLinecap="round" markerEnd="url(#si4-arr)" />
    <path d="M20 24 L7 29" stroke="#059669" strokeWidth="1" strokeLinecap="round" markerEnd="url(#si4-arr)" />
  </svg>
);

/** Stage 5 — Humoral Immune Response: plasma cell secreting Y-shaped antibodies */
const SI5 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* Plasma cell with rough ER */}
    <ellipse cx="11" cy="22" rx="9" ry="10" fill="#EFF6FF" stroke="#0369A1" strokeWidth="1.4" />
    {/* Rough ER wavy lines */}
    <path d="M5 20 Q7.5 18 10 20 Q12.5 22 15 20" stroke="#BAE6FD" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    <path d="M5 24 Q7.5 22 10 24 Q12.5 26 15 24" stroke="#BAE6FD" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    {/* Eccentric nucleus with clock-face chromatin */}
    <circle cx="10" cy="22" r="4.5" fill="#BFDBFE" stroke="#0369A1" strokeWidth="0.9" />
    <path d="M10 18.5 Q12.5 20.5 10 22.5 Q7.5 24.5 10 26" stroke="#1D4ED8" strokeWidth="0.8" fill="none" opacity="0.6" />
    {/* Antibody — prominent Y-shape */}
    <line x1="24" y1="30" x2="24" y2="22" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" />
    <line x1="24" y1="22" x2="20" y2="16" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="24" y1="22" x2="28" y2="16" stroke="#0369A1" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="24" cy="31" r="1.8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="0.7" />
    {/* Antigen at Fab tips — lock-and-key */}
    <circle cx="19.5" cy="14.5" r="2.5" fill="#FEE2E2" stroke="#EF4444" strokeWidth="0.9" />
    <circle cx="28.5" cy="14.5" r="2.5" fill="#FEE2E2" stroke="#EF4444" strokeWidth="0.9" />
    <circle cx="19.5" cy="14.5" r="1" fill="#EF4444" opacity="0.55" />
    <circle cx="28.5" cy="14.5" r="1" fill="#EF4444" opacity="0.55" />
    {/* Second antibody — faint background */}
    <line x1="32" y1="28" x2="32" y2="22" stroke="#0369A1" strokeWidth="1.3" strokeLinecap="round" opacity="0.4" />
    <line x1="32" y1="22" x2="29.5" y2="18" stroke="#0369A1" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    <line x1="32" y1="22" x2="34.5" y2="18" stroke="#0369A1" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
  </svg>
);

/** Stage 6 — Cell-Mediated Response: CTL delivering perforin/granzymes to infected cell */
const SI6 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* Infected cell (left) */}
    <ellipse cx="11" cy="19" rx="8.5" ry="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.4" />
    {/* Viral particles inside */}
    <circle cx="8" cy="15" r="2.2" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="0.8" />
    <circle cx="13" cy="23" r="1.8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="0.8" />
    {/* MHC-I on surface presenting viral peptide */}
    <rect x="18.5" y="14" width="4" height="3" rx="0.8" fill="#7C3AED" />
    <rect x="19" y="14.5" width="3" height="1.5" rx="0.4" fill="#EF4444" />
    {/* Perforin pores in infected cell membrane */}
    <ellipse cx="19.5" cy="20" rx="1.8" ry="3.5" fill="#6D28D9" opacity="0.65" />
    <ellipse cx="19.5" cy="26.5" rx="1.5" ry="3" fill="#6D28D9" opacity="0.4" />
    {/* CTL (right) */}
    <circle cx="29" cy="19" r="6.5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.4" />
    <circle cx="29" cy="19" r="2.5" fill="#6EE7B7" stroke="#0D9488" strokeWidth="0.8" />
    {/* TCR on CTL reaching for MHC-I */}
    <line x1="22.5" y1="15.5" x2="23.8" y2="14" stroke="#0D9488" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="22.5" y1="22.5" x2="23.8" y2="24" stroke="#0D9488" strokeWidth="1.2" strokeLinecap="round" />
    {/* Granzyme delivery */}
    <path d="M22.5 19 L21 19" stroke="#7C3AED" strokeWidth="1.1" strokeDasharray="2 1" strokeLinecap="round" />
    {/* Apoptotic fragment */}
    <ellipse cx="5" cy="10" rx="3.5" ry="2.2" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.9"
      transform="rotate(-20, 5, 10)" />
  </svg>
);

/** Stage 7 — Pathogen Elimination: fragments cleared, immune complex + phagocyte */
const SI7 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    {/* Pathogen fragments */}
    <ellipse cx="11" cy="12" rx="5.5" ry="3.5" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.1"
      transform="rotate(-30, 11, 12)" />
    {/* Antibody coating fragment */}
    <line x1="11" y1="7" x2="11" y2="3.5" stroke="#0369A1" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="11" y1="3.5" x2="9" y2="1.5" stroke="#0369A1" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="11" y1="3.5" x2="13" y2="1.5" stroke="#0369A1" strokeWidth="1.1" strokeLinecap="round" />
    <ellipse cx="25" cy="9" rx="4.5" ry="3" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1"
      transform="rotate(20, 25, 9)" />
    <ellipse cx="28" cy="18" rx="4" ry="2.8" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1"
      transform="rotate(-10, 28, 18)" />
    {/* Phagocyte cleaning up */}
    <path d="M5 30 C4 27 5 23 9 22 C13 21 15 24 14 27 C13 30 8 32 5 30 Z"
      fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.1" />
    {/* Green clearance checkmark */}
    <circle cx="22" cy="27" r="7.5" fill="#DCFCE7" stroke="#059669" strokeWidth="1.5" />
    <path d="M17 27 L21 31 L28 22" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Stage 8 — Immunological Memory: memory B + T cells, rapid secondary response curve */
const SI8 = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
    <defs>
      <marker id="si8-arr" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto">
        <path d="M0,0 L4,2 L0,4 Z" fill="#CBD5E1" />
      </marker>
    </defs>
    {/* Memory B cell (blue, left) */}
    <circle cx="10" cy="14" r="7.5" fill="#DBEAFE" stroke="#0369A1" strokeWidth="1.5" />
    <circle cx="10" cy="14" r="3" fill="#93C5FD" stroke="#0369A1" strokeWidth="0.8" />
    {/* BCR fork */}
    <line x1="3.5" y1="12" x2="1.5" y2="10" stroke="#0369A1" strokeWidth="1" strokeLinecap="round" />
    <line x1="3.5" y1="16" x2="1.5" y2="18" stroke="#0369A1" strokeWidth="1" strokeLinecap="round" />
    <text x="10" y="25" fontSize="5.5" fill="#0369A1" textAnchor="middle" fontFamily={FONT} fontWeight="700">Mem B</text>
    {/* Memory T cell (teal, right) */}
    <circle cx="26" cy="14" r="7.5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.5" />
    <circle cx="26" cy="14" r="3" fill="#6EE7B7" stroke="#0D9488" strokeWidth="0.8" />
    {/* TCR fork */}
    <line x1="32.5" y1="12" x2="34.5" y2="10" stroke="#0D9488" strokeWidth="1" strokeLinecap="round" />
    <line x1="32.5" y1="16" x2="34.5" y2="18" stroke="#0D9488" strokeWidth="1" strokeLinecap="round" />
    <text x="26" y="25" fontSize="5.5" fill="#0D9488" textAnchor="middle" fontFamily={FONT} fontWeight="700">Mem T</text>
    {/* Time axis */}
    <line x1="4" y1="32" x2="31" y2="32" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round"
      markerEnd="url(#si8-arr)" />
    {/* Secondary response curve — rapid rise */}
    <path d="M6 32 Q10 28 14 31 Q18 22 28 17" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

/** StageIcon: dispatches the correct mini scientific SVG for each pathway stage */
export const StageIcon = ({ stageId }: { stageId: number }) => {
  const icons = [
    <SI0 key={0} />, <SI1 key={1} />, <SI2 key={2} />, <SI3 key={3} />,
    <SI4 key={4} />, <SI5 key={5} />, <SI6 key={6} />, <SI7 key={7} />, <SI8 key={8} />,
  ];
  return icons[stageId] ?? icons[0];
};

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION HEADER ICONS  —  viewBox 0 0 24 24  ·  rendered at h-5 w-5
   Scientific concept icons for section headings — no icon-library symbols.
═══════════════════════════════════════════════════════════════════════════ */

/** Innate vs Specific section: split lightning-bolt (innate) / lymphocyte (adaptive) */
export const InnateAdaptiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Left half — lightning bolt = innate (fast, non-specific) */}
    <path d="M2 13 L7 3 L7 10.5 L10 10.5 L5 21 L5 13 Z" fill="#FB923C" />
    {/* Divider */}
    <line x1="12" y1="2" x2="12" y2="22" stroke="#E2E8F0" strokeWidth="0.9" />
    {/* Right half — lymphocyte with antigen receptor = adaptive */}
    <circle cx="18" cy="12" r="5.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.1" />
    <circle cx="18" cy="12" r="2.2" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="0.7" />
    <line x1="12.5" y1="10" x2="14" y2="8.5" stroke="#1D4ED8" strokeWidth="0.9" strokeLinecap="round" />
    <line x1="12.5" y1="14" x2="14" y2="15.5" stroke="#1D4ED8" strokeWidth="0.9" strokeLinecap="round" />
  </svg>
);

/** Inflammatory Reaction card: blood vessel cross-section with neutrophil diapedesis */
export const InflammationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Vessel walls */}
    <path d="M1.5 7.5 Q12 5.5 22.5 7.5" stroke="#FB923C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    <path d="M1.5 16.5 Q12 18.5 22.5 16.5" stroke="#FB923C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    {/* Lumen fill */}
    <path d="M1.5 7.5 Q12 5.5 22.5 7.5 L22.5 16.5 Q12 18.5 1.5 16.5 Z" fill="#FFF7ED" />
    {/* Red blood cell */}
    <ellipse cx="8" cy="12" rx="3.5" ry="2.2" fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.7" />
    <ellipse cx="8" cy="12" rx="1.8" ry="1.1" fill="#FEE2E2" />
    {/* Neutrophil squeezing through upper wall */}
    <circle cx="19" cy="7.5" r="3.5" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="1" />
    <ellipse cx="18" cy="6.5" rx="1.2" ry="0.9" fill="#CA8A04" opacity="0.75" />
    <ellipse cx="20" cy="8" rx="1" ry="0.85" fill="#CA8A04" opacity="0.75" />
    {/* Diapedesis arrow */}
    <line x1="19" y1="11" x2="19" y2="16" stroke="#EA580C" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M16.5 14 L19 17 L21.5 14" stroke="#EA580C" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** Specific Immunity card: lymphocyte with both BCR and MHC receptor */
export const AdaptiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Lymphocyte body */}
    <circle cx="12" cy="12" r="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
    {/* Nucleus */}
    <circle cx="12" cy="12" r="3.5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="0.8" />
    <circle cx="12" cy="12" r="1.2" fill="#1D4ED8" opacity="0.4" />
    {/* BCR — forked antigen receptor (left) */}
    <line x1="4" y1="10" x2="2" y2="8" stroke="#1D4ED8" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="4" y1="14" x2="2" y2="16" stroke="#1D4ED8" strokeWidth="1.1" strokeLinecap="round" />
    {/* Antigen dots at BCR tips */}
    <circle cx="1.5" cy="7.5" r="1.5" fill="#EF4444" opacity="0.7" />
    <circle cx="1.5" cy="16.5" r="1.5" fill="#EF4444" opacity="0.7" />
    {/* MHC receptor (right) */}
    <rect x="17.5" y="9.5" width="3.5" height="5" rx="0.9" fill="#1D4ED8" opacity="0.7" />
    <rect x="18" y="10.5" width="2.5" height="3" rx="0.4" fill="#EF4444" opacity="0.6" />
  </svg>
);

/** T4 Activation section: APC–T4 immunological synapse with IL signal */
export const SynapseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* APC */}
    <ellipse cx="6.5" cy="12" rx="5" ry="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
    <ellipse cx="6" cy="13" rx="2" ry="1.7" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="0.6" />
    {/* MHC-II + peptide */}
    <rect x="10.5" y="10.5" width="3" height="3" rx="0.7" fill="#1D4ED8" />
    <rect x="11" y="11" width="2" height="1.5" rx="0.4" fill="#EF4444" />
    {/* T4 cell */}
    <circle cx="19" cy="12" r="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.2" />
    <circle cx="19" cy="12" r="2" fill="#A7F3D0" stroke="#0D9488" strokeWidth="0.7" />
    {/* TCR prongs */}
    <line x1="14" y1="10.5" x2="15.5" y2="9.5" stroke="#0D9488" strokeWidth="1" strokeLinecap="round" />
    <line x1="14" y1="13.5" x2="15.5" y2="14.5" stroke="#0D9488" strokeWidth="1" strokeLinecap="round" />
    {/* IL signal molecules */}
    <circle cx="22" cy="7" r="1.5" fill="#7C3AED" opacity="0.7" />
    <circle cx="23.5" cy="12" r="1.2" fill="#7C3AED" opacity="0.55" />
    <circle cx="22" cy="17" r="1.3" fill="#7C3AED" opacity="0.6" />
  </svg>
);

/** Humoral section: Y-shaped antibody with antigen epitopes */
export const AntibodyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Fc stem */}
    <line x1="12" y1="22" x2="12" y2="14" stroke="#0369A1" strokeWidth="2.5" strokeLinecap="round" />
    {/* Fab arms */}
    <line x1="12" y1="14" x2="6" y2="7" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="12" y1="14" x2="18" y2="7" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
    {/* Fc constant region domains */}
    <circle cx="12" cy="22.5" r="1.8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="0.7" />
    <circle cx="12" cy="18.5" r="1.5" fill="#BAE6FD" stroke="#0369A1" strokeWidth="0.6" />
    {/* Antigen at Fab tips */}
    <circle cx="5.5" cy="5.5" r="3" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
    <circle cx="18.5" cy="5.5" r="3" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
    {/* Epitope groove */}
    <path d="M4 5 Q5.5 3.5 7 5" stroke="#EF4444" strokeWidth="0.8" fill="none" strokeLinecap="round" />
    <path d="M17 5 Q18.5 3.5 20 5" stroke="#EF4444" strokeWidth="0.8" fill="none" strokeLinecap="round" />
  </svg>
);

/** Interactive Pathway section: three sequential immune stages connected by arrows */
export const PathwayIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Stage 0 — pathogen (red virus particle) */}
    <circle cx="3.5" cy="12" r="3" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.1" />
    <circle cx="3.5" cy="12" r="1" fill="#DC2626" opacity="0.5" />
    {[0, 90, 180, 270].map((deg, i) => {
      const a = (deg * Math.PI) / 180;
      return <line key={i}
        x1={3.5 + Math.cos(a) * 3} y1={12 + Math.sin(a) * 3}
        x2={3.5 + Math.cos(a) * 4.5} y2={12 + Math.sin(a) * 4.5}
        stroke="#DC2626" strokeWidth="0.8" strokeLinecap="round" />;
    })}
    {/* Arrow 1 */}
    <path d="M6.5 12 L8 12" stroke="#CBD5E1" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M7.2 10.8 L8.7 12 L7.2 13.2" stroke="#CBD5E1" strokeWidth="1"
      strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Stage 1 — macrophage (blue lymphocyte with nucleus) */}
    <circle cx="11.5" cy="12" r="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.1" />
    <circle cx="11.5" cy="12" r="1.2" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="0.6" />
    {/* Arrow 2 */}
    <path d="M14.5 12 L16 12" stroke="#CBD5E1" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M15.2 10.8 L16.7 12 L15.2 13.2" stroke="#CBD5E1" strokeWidth="1"
      strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Stage 2 — elimination (green check) */}
    <circle cx="19.5" cy="12" r="3" fill="#DCFCE7" stroke="#059669" strokeWidth="1.1" />
    <path d="M17.8 12 L19.3 13.8 L21.8 10.5" stroke="#059669" strokeWidth="1.4"
      strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** Neuron icon for Knowledge Check quiz section */
export const NeuronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Neuron cell body */}
    <circle cx="11" cy="12" r="4.5" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.3" />
    {/* Nucleus */}
    <circle cx="11" cy="12" r="1.8" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.7" />
    {/* Dendrites */}
    <line x1="7.5" y1="8" x2="9" y2="10" stroke="#7C3AED" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="5" y1="12" x2="6.5" y2="12" stroke="#7C3AED" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="7.5" y1="16" x2="9" y2="14" stroke="#7C3AED" strokeWidth="1.1" strokeLinecap="round" />
    {/* Dendrite sub-branches */}
    <line x1="7.5" y1="8" x2="5.5" y2="5.5" stroke="#7C3AED" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="7.5" y1="8" x2="5.5" y2="9" stroke="#7C3AED" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="5" y1="12" x2="3" y2="10.5" stroke="#7C3AED" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="5" y1="12" x2="3" y2="13.5" stroke="#7C3AED" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="7.5" y1="16" x2="5.5" y2="18.5" stroke="#7C3AED" strokeWidth="0.8" strokeLinecap="round" />
    {/* Axon */}
    <line x1="15.5" y1="12" x2="21" y2="12" stroke="#7C3AED" strokeWidth="1.2" strokeLinecap="round" />
    {/* Myelin sheath segments */}
    <line x1="17" y1="10.5" x2="17" y2="13.5" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
    <line x1="19" y1="10.5" x2="19" y2="13.5" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
    {/* Synaptic terminal */}
    <circle cx="21.5" cy="12" r="2" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1" />
    <circle cx="21.5" cy="12" r="0.7" fill="#7C3AED" opacity="0.6" />
  </svg>
);

/** Cell-Mediated section: CTL delivering perforin to infected cell */
export const CTLAttackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    {/* Infected cell */}
    <ellipse cx="7" cy="12" rx="5.5" ry="7" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
    {/* Viral particle inside */}
    <circle cx="5.5" cy="10" r="1.8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="0.7" />
    {/* Perforin pores in membrane */}
    <ellipse cx="12.5" cy="11" rx="1.2" ry="2.5" fill="#6D28D9" opacity="0.65" />
    <ellipse cx="12.5" cy="16" rx="1" ry="2" fill="#6D28D9" opacity="0.45" />
    {/* CTL */}
    <circle cx="19.5" cy="12" r="4.5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.2" />
    <circle cx="19.5" cy="12" r="1.8" fill="#6EE7B7" stroke="#0D9488" strokeWidth="0.7" />
    {/* Granzyme delivery arrow */}
    <path d="M15 12 L14 12" stroke="#7C3AED" strokeWidth="1" strokeDasharray="1.5 0.8" strokeLinecap="round" />
    {/* Apoptosis fragment top-left */}
    <ellipse cx="3" cy="5" rx="2.5" ry="1.5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="0.8"
      transform="rotate(-20, 3, 5)" />
  </svg>
);
