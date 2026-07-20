import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Blink hook ──────────────────────────────────────────────────────────────
function useBlinkState() {
  const [isBlinking, setIsBlinking] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function scheduleNextBlink() {
      const delay = 3200 + Math.random() * 2800; // every 3.2–6 s
      timerRef.current = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => {
          setIsBlinking(false);
          scheduleNextBlink();
        }, 140);
      }, delay);
    }
    scheduleNextBlink();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return isBlinking;
}

// ─── DNA double-helix mini SVG (for lapel pin) ───────────────────────────────
function DnaPinSvg() {
  return (
    <g>
      {/* Left strand */}
      <path d="M 0 0 C -2 2, -2 4, 0 6 C 2 8, 2 10, 0 12 C -2 14, -2 16, 0 18" stroke="#0C9B8A" strokeWidth="1.2" fill="none" />
      {/* Right strand */}
      <path d="M 4 0 C 6 2, 6 4, 4 6 C 2 8, 2 10, 4 12 C 6 14, 6 16, 4 18" stroke="#0D3B6E" strokeWidth="1.2" fill="none" />
      {/* Rungs */}
      <line x1="0" y1="6" x2="4" y2="6" stroke="#0C9B8A" strokeWidth="0.9" opacity="0.8" />
      <line x1="0" y1="12" x2="4" y2="12" stroke="#0D3B6E" strokeWidth="0.9" opacity="0.8" />
    </g>
  );
}

// ─── Speaking wave indicator ──────────────────────────────────────────────────
function SpeakingWave({ speaking }: { speaking: boolean }) {
  return (
    <AnimatePresence>
      {speaking && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          className="flex items-end gap-[3px] h-4"
          aria-hidden="true"
        >
          {[0, 0.15, 0.3, 0.15, 0].map((delay, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-gradient-to-t from-primary to-accent"
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 0.7, repeat: Infinity, repeatType: 'loop', delay }}
              style={{ height: 14, transformOrigin: 'bottom', display: 'block' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Mini avatar (32 px) used beside AI chat bubbles ─────────────────────────
export function DrBioMini({ speaking = false }: { speaking?: boolean }) {
  const isBlinking = useBlinkState();

  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div className="relative">
        <motion.svg
          width="36" height="36" viewBox="0 0 36 36"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Dr. Bio avatar"
          role="img"
        >
          <defs>
            <radialGradient id="miniBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8F4FF" />
              <stop offset="100%" stopColor="#C8DFF5" />
            </radialGradient>
            <clipPath id="miniClip">
              <circle cx="18" cy="18" r="17" />
            </clipPath>
          </defs>
          {/* Background */}
          <circle cx="18" cy="18" r="17" fill="url(#miniBg)" />
          <circle cx="18" cy="18" r="17" fill="none" stroke="#0D3B6E" strokeWidth="1.2" opacity="0.25" />

          {/* Clip group */}
          <g clipPath="url(#miniClip)">
            {/* Lab coat body */}
            <rect x="4" y="25" width="28" height="13" rx="1" fill="#FAFAFA" />
            {/* Left lapel */}
            <path d="M 18 26 L 9 24 L 8 36 L 18 34 Z" fill="#FAFAFA" stroke="#E0E8F0" strokeWidth="0.4" />
            {/* Right lapel */}
            <path d="M 18 26 L 27 24 L 28 36 L 18 34 Z" fill="#FAFAFA" stroke="#E0E8F0" strokeWidth="0.4" />
            {/* Shirt/under */}
            <path d="M 18 26 L 13 24 L 13 36 L 23 36 L 23 24 Z" fill="#0D3B6E" />
            {/* Neck */}
            <rect x="15" y="21" width="6" height="6" rx="1.5" fill="#F0C8A0" />
            {/* Face */}
            <ellipse cx="18" cy="16" rx="9.5" ry="10.5" fill="#F0C8A0" />
            {/* Hair */}
            <path d="M 8.5 12 Q 9 5, 18 5 Q 27 5, 27.5 12 Q 26 8, 18 8 Q 10 8, 8.5 12 Z" fill="#1E1208" />
            <path d="M 8.5 12 Q 8 8, 9 12" fill="#1E1208" />
            <path d="M 27.5 12 Q 28 8, 27 12" fill="#1E1208" />
            {/* Left ear */}
            <ellipse cx="8.5" cy="16" rx="1.8" ry="2.4" fill="#F0C8A0" />
            {/* Right ear */}
            <ellipse cx="27.5" cy="16" rx="1.8" ry="2.4" fill="#F0C8A0" />

            {/* Eyes */}
            {/* Left eye white */}
            <ellipse cx="14.5" cy="15.5" rx="2.8" ry={isBlinking ? 0.4 : 2.2} fill="white" />
            {/* Left iris */}
            <ellipse cx="14.5" cy="15.8" rx="1.6" ry={isBlinking ? 0.25 : 1.6} fill="#1B4F8A" />
            {/* Left pupil */}
            <circle cx="14.8" cy="16" r={isBlinking ? 0.1 : 0.8} fill="#0A1929" />
            {/* Left shine */}
            <circle cx="15.2" cy="14.9" r="0.5" fill="white" opacity={isBlinking ? 0 : 0.9} />
            {/* Right eye white */}
            <ellipse cx="21.5" cy="15.5" rx="2.8" ry={isBlinking ? 0.4 : 2.2} fill="white" />
            {/* Right iris */}
            <ellipse cx="21.5" cy="15.8" rx="1.6" ry={isBlinking ? 0.25 : 1.6} fill="#1B4F8A" />
            {/* Right pupil */}
            <circle cx="21.8" cy="16" r={isBlinking ? 0.1 : 0.8} fill="#0A1929" />
            {/* Right shine */}
            <circle cx="22.2" cy="14.9" r="0.5" fill="white" opacity={isBlinking ? 0 : 0.9} />
            {/* Eyebrows */}
            <path d="M 12 12.5 Q 14.5 11.5, 17 12.5" stroke="#1E1208" strokeWidth="0.9" fill="none" strokeLinecap="round" />
            <path d="M 20 12.5 Q 21.5 11.5, 25 12.5" stroke="#1E1208" strokeWidth="0.9" fill="none" strokeLinecap="round" />
            {/* Nose */}
            <path d="M 17.5 18 Q 18 19.5, 18.5 18" stroke="#C8906A" strokeWidth="0.7" fill="none" strokeLinecap="round" />
            {/* Smile */}
            <path d="M 15.5 21 Q 18 23, 20.5 21" stroke="#C8906A" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          </g>

          {/* Speaking ring */}
          {speaking && (
            <motion.circle
              cx="18" cy="18" r="17"
              fill="none"
              stroke="#0C9B8A"
              strokeWidth="2"
              animate={{ opacity: [0.6, 0.15, 0.6] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
        </motion.svg>
      </div>
      <SpeakingWave speaking={speaking} />
    </div>
  );
}

// ─── Large avatar (full portrait) ────────────────────────────────────────────
export function DrBioLarge({ speaking = false }: { speaking?: boolean }) {
  const isBlinking = useBlinkState();

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <svg
          width="200" height="230" viewBox="0 0 200 230"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Dr. Bio — AI Biology Tutor avatar"
          role="img"
        >
          <defs>
            <radialGradient id="bgGrad" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="#EBF4FF" />
              <stop offset="75%" stopColor="#D0E8F8" />
              <stop offset="100%" stopColor="#B8D8F0" />
            </radialGradient>
            <radialGradient id="coatSheen" cx="30%" cy="20%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E8EDF5" />
            </radialGradient>
            <radialGradient id="skinGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F5D0AC" />
              <stop offset="100%" stopColor="#E8B88A" />
            </radialGradient>
            <filter id="softShadow" x="-10%" y="-5%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="5" floodOpacity="0.12" />
            </filter>
            <clipPath id="bodyClip">
              <rect x="0" y="0" width="200" height="230" />
            </clipPath>
          </defs>

          {/* Background circle */}
          <circle cx="100" cy="118" r="106" fill="url(#bgGrad)" filter="url(#softShadow)" />
          <circle cx="100" cy="118" r="106" fill="none" stroke="#0D3B6E" strokeWidth="1.5" opacity="0.12" />

          {/* Decorative molecular dots */}
          {[
            [24, 52], [168, 44], [32, 168], [172, 160], [56, 208], [146, 212], [18, 105], [182, 100],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 3.5 : 2.5} fill="#0D3B6E" opacity="0.09" />
          ))}
          {/* Connecting lines */}
          <line x1="24" y1="52" x2="56" y2="68" stroke="#0D3B6E" strokeWidth="0.8" opacity="0.07" />
          <line x1="168" y1="44" x2="150" y2="66" stroke="#0D3B6E" strokeWidth="0.8" opacity="0.07" />
          <line x1="32" y1="168" x2="56" y2="208" stroke="#0D3B6E" strokeWidth="0.8" opacity="0.07" />
          <line x1="172" y1="160" x2="146" y2="212" stroke="#0D3B6E" strokeWidth="0.8" opacity="0.07" />

          {/* ── LAB COAT BODY ── */}
          {/* Main coat shape */}
          <path
            d="M 12 230 L 12 165 Q 30 155, 60 152 L 78 145 L 100 148 L 122 145 L 140 152 Q 170 155, 188 165 L 188 230 Z"
            fill="url(#coatSheen)"
            stroke="#D8E2EE"
            strokeWidth="0.8"
          />
          {/* Left lapel */}
          <path d="M 100 148 L 68 152 L 55 175 L 88 178 Z" fill="#FAFCFF" stroke="#D0DCEC" strokeWidth="0.6" />
          {/* Right lapel */}
          <path d="M 100 148 L 132 152 L 145 175 L 112 178 Z" fill="#FAFCFF" stroke="#D0DCEC" strokeWidth="0.6" />
          {/* Shirt/under — visible in V of lapels */}
          <path d="M 100 148 L 85 155 L 85 230 L 115 230 L 115 155 Z" fill="#0D3B6E" />
          {/* Coat pocket (left chest) */}
          <rect x="56" y="190" width="22" height="18" rx="2" fill="none" stroke="#C8D8E8" strokeWidth="0.8" />
          <line x1="56" y1="196" x2="78" y2="196" stroke="#C8D8E8" strokeWidth="0.7" />
          {/* Coat button */}
          <circle cx="100" cy="195" r="3.5" fill="none" stroke="#B8C8DC" strokeWidth="1" />
          <circle cx="100" cy="195" r="1.2" fill="#B8C8DC" />
          <circle cx="100" cy="210" r="3.5" fill="none" stroke="#B8C8DC" strokeWidth="1" />
          <circle cx="100" cy="210" r="1.2" fill="#B8C8DC" />

          {/* ── DNA PIN on left lapel ── */}
          <g transform="translate(68, 161)">
            {/* Pin circle background */}
            <circle cx="9" cy="9" r="9.5" fill="#E8F8F6" stroke="#0C9B8A" strokeWidth="1.2" />
            <g transform="translate(4.5, 0.5)">
              <DnaPinSvg />
            </g>
          </g>

          {/* ── NECK ── */}
          <path d="M 90 145 Q 90 157, 100 159 Q 110 157, 110 145 Z" fill="url(#skinGrad)" />
          <rect x="91" y="148" width="18" height="12" rx="3" fill="url(#skinGrad)" />

          {/* ── FACE ── */}
          <ellipse cx="100" cy="103" rx="41" ry="47" fill="url(#skinGrad)" />

          {/* Cheek blush (very subtle) */}
          <ellipse cx="74" cy="114" rx="9" ry="6" fill="#F08070" opacity="0.08" />
          <ellipse cx="126" cy="114" rx="9" ry="6" fill="#F08070" opacity="0.08" />

          {/* ── EARS ── */}
          <ellipse cx="58" cy="102" rx="5" ry="7" fill="url(#skinGrad)" />
          <path d="M 60 97 Q 56 102 60 107" fill="none" stroke="#D8A880" strokeWidth="0.8" />
          <ellipse cx="142" cy="102" rx="5" ry="7" fill="url(#skinGrad)" />
          <path d="M 140 97 Q 144 102 140 107" fill="none" stroke="#D8A880" strokeWidth="0.8" />

          {/* ── HAIR ── */}
          {/* Side hair — left */}
          <path d="M 59 96 Q 58 72, 62 60 Q 68 54, 78 52" fill="#1E1208" />
          {/* Side hair — right */}
          <path d="M 141 96 Q 142 72, 138 60 Q 132 54, 122 52" fill="#1E1208" />
          {/* Top hair */}
          <path
            d="M 62 60 Q 65 45, 80 42 Q 90 40, 100 40 Q 110 40, 120 42 Q 135 45, 138 60 Q 130 50, 100 50 Q 70 50, 62 60 Z"
            fill="#1E1208"
          />
          {/* Hair detail / part */}
          <path d="M 100 40 Q 102 46, 100 52" stroke="#2D1E10" strokeWidth="0.8" fill="none" opacity="0.5" />

          {/* ── EYEBROWS ── */}
          <path d="M 79 85 Q 84 82, 98 84" stroke="#1E1208" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M 102 84 Q 116 82, 121 85" stroke="#1E1208" strokeWidth="2.2" fill="none" strokeLinecap="round" />

          {/* ── EYES ── */}
          {/* Left eye */}
          <ellipse cx="87" cy="96" rx="8.5" ry={isBlinking ? 0.6 : 7.2} fill="white" />
          <ellipse cx="87" cy="96.5" rx="5.2" ry={isBlinking ? 0.4 : 5.4} fill="#1B4F8A" />
          <ellipse cx="87" cy="96.8" rx="3" ry={isBlinking ? 0.25 : 3.2} fill="#0A1929" />
          <circle cx="89" cy="94.2" r="1.6" fill="white" opacity={isBlinking ? 0 : 0.85} />
          <circle cx="86" cy="97.5" r="0.7" fill="white" opacity={isBlinking ? 0 : 0.4} />
          {/* Upper eyelid line */}
          <path
            d="M 78.5 92.5 Q 87 89, 95.5 92.5"
            stroke="#1E1208" strokeWidth="1.4" fill="none" strokeLinecap="round"
            opacity={isBlinking ? 0.9 : 0.6}
          />
          {/* Lashes suggestion */}
          <path d="M 81 91.5 L 80 90" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />
          <path d="M 87 90 L 87 88.5" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />
          <path d="M 93 91.5 L 94 90" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />

          {/* Right eye */}
          <ellipse cx="113" cy="96" rx="8.5" ry={isBlinking ? 0.6 : 7.2} fill="white" />
          <ellipse cx="113" cy="96.5" rx="5.2" ry={isBlinking ? 0.4 : 5.4} fill="#1B4F8A" />
          <ellipse cx="113" cy="96.8" rx="3" ry={isBlinking ? 0.25 : 3.2} fill="#0A1929" />
          <circle cx="115" cy="94.2" r="1.6" fill="white" opacity={isBlinking ? 0 : 0.85} />
          <circle cx="112" cy="97.5" r="0.7" fill="white" opacity={isBlinking ? 0 : 0.4} />
          {/* Upper eyelid line */}
          <path
            d="M 104.5 92.5 Q 113 89, 121.5 92.5"
            stroke="#1E1208" strokeWidth="1.4" fill="none" strokeLinecap="round"
            opacity={isBlinking ? 0.9 : 0.6}
          />
          {/* Lashes suggestion */}
          <path d="M 107 91.5 L 106 90" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />
          <path d="M 113 90 L 113 88.5" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />
          <path d="M 119 91.5 L 120 90" stroke="#1E1208" strokeWidth="0.8" opacity={isBlinking ? 0 : 0.5} />

          {/* ── NOSE ── */}
          <path d="M 100 107 Q 96 116, 97 118 Q 100 121, 103 118 Q 104 116, 100 107" stroke="#C8906A" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <circle cx="96.5" cy="118.5" r="1.8" fill="#D8A088" opacity="0.25" />
          <circle cx="103.5" cy="118.5" r="1.8" fill="#D8A088" opacity="0.25" />

          {/* ── MOUTH ── */}
          {/* Upper lip */}
          <path d="M 90 128 Q 95 125, 100 127 Q 105 125, 110 128" stroke="#C07858" strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* Smile */}
          <path d="M 90 128 Q 100 138, 110 128" stroke="#B86848" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Lip fill */}
          <path d="M 90 128 Q 95 134, 100 135 Q 105 134, 110 128 Q 105 131, 100 132 Q 95 131, 90 128 Z" fill="#D88870" opacity="0.4" />

          {/* Speaking ring glow */}
          {speaking && (
            <motion.circle
              cx="100" cy="103"
              r="48"
              fill="none"
              stroke="#0C9B8A"
              strokeWidth="2.5"
              animate={{ opacity: [0.5, 0.1, 0.5], r: [48, 52, 48] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
        </svg>
      </motion.div>

      {/* Speaking wave */}
      <div className="h-5 flex items-center justify-center">
        <SpeakingWave speaking={speaking} />
      </div>
    </div>
  );
}
