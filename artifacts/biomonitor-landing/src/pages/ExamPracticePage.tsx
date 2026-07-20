import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  ArrowLeft, ArrowRight, ChevronRight, CheckCircle2, XCircle,
  Lightbulb, FileText, Save, X, Trophy, BarChart2,
  Sparkles, RefreshCw, RotateCcw, Info, BookOpen, Brain, Home,
  ChevronDown, ChevronUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/components/layout/DashboardLayout';

/* ─── Rubric data ──────────────────────────────────────────────────────────── */
const Q1_CRITERIA: { id: number; marks: number; text: string; check: (t: string) => boolean }[] = [
  {
    id: 0, marks: 0.5,
    text: 'Indicates the latency period of the primary immune response is 6 days',
    check: t => /\b6\b/.test(t) && /primary|first|latency/.test(t),
  },
  {
    id: 1, marks: 0.5,
    text: 'Indicates the latency period of the secondary immune response is 2 days',
    check: t => /\b2\b/.test(t) && /secondary|second|latency/.test(t),
  },
  {
    id: 2, marks: 1.0,
    text: 'Uses both latency values to conclude that the secondary response is faster',
    check: t => /\b6\b/.test(t) && /\b2\b/.test(t) && /faster|shorter|less|quicker|more rapid/.test(t),
  },
  {
    id: 3, marks: 0.5,
    text: 'Indicates maximum antibody amount during the primary response: 40 a.u.',
    check: t => /\b40\b/.test(t) && /primary|first|peak|maximum|amount|a\.u|au/.test(t),
  },
  {
    id: 4, marks: 0.5,
    text: 'Indicates maximum antibody amount during the secondary response: 120 a.u.',
    check: t => /\b120\b/.test(t) && /secondary|second|peak|maximum|amount|a\.u|au/.test(t),
  },
  {
    id: 5, marks: 1.0,
    text: 'Uses both antibody amounts to conclude that the secondary response is more amplified',
    check: t => /\b40\b/.test(t) && /\b120\b/.test(t) && /amplified|higher|greater|more|stronger|larger|intense/.test(t),
  },
];

const Q2_CRITERIA: { id: number; marks: number; text: string; check: (t: string) => boolean }[] = [
  {
    id: 0, marks: 1.0,
    text: 'Mentions specific memory lymphocytes formed after the first exposure',
    check: t => /memory/.test(t) && /first|primary|form|previous|produc/.test(t),
  },
  {
    id: 1, marks: 1.0,
    text: 'Explains memory lymphocytes rapidly multiply and differentiate into effector cells during the second exposure',
    check: t => /memory/.test(t) && /multipl|differentiat|proliferat|effector|second|rapid|quick/.test(t),
  },
];

const Q1_MODEL = `The latency period of the primary immune response is 6 days, which is longer than the 2-day latency period of the secondary immune response. Therefore, the secondary immune response is faster than the primary immune response.\n\nThe maximum amount of antibodies reaches 40 a.u. during the primary immune response, which is lower than the 120 a.u. reached during the secondary immune response. Therefore, the secondary immune response is more amplified than the primary immune response.`;

const Q2_MODEL = `The secondary immune response is faster and more amplified because specific memory lymphocytes were formed after the first exposure to the antigen. During the second exposure, these memory lymphocytes rapidly multiply and differentiate into effector cells, leading to faster and greater antibody production.`;

/* ─── Graph — exact values: primary 40 a.u., secondary 120 a.u. ─────────────
   Coordinate system
   ─────────────────
   X: day 0  → x=65   day 56 → x=545   scale: 480px / 56 days = 8.5714 px/day
   Y: 0 a.u. → y=242  120 a.u. → y=30  scale: 212px / 120 a.u. = 1.7667 px/a.u.

   Key X positions (px)
     day 0  → x=65   (1st injection)
     day 6  → x=116  (end of primary latency)
     day 14 → x=185  (primary peak)
     day 28 → x=305  (2nd injection)
     day 30 → x=322  (end of secondary latency)
     day 34 → x=359  (secondary peak)

   Key Y positions (px)
     40 a.u.  → y = 242 − 40×(212/120) = 242 − 70.67 ≈ 171
     120 a.u. → y = 30  (top of usable area)

   Peak tangent rule
   ─────────────────
   For a cubic Bézier P0-CP1-CP2-P3 the tangent at P3 = 3*(P3−CP2).
   Setting CP2_y = P3_y makes this tangent horizontal → no overshoot after the peak.
   Likewise, setting CP1_y = P0_y for the following segment makes the exit horizontal.
   Both peaks use this rule so the peak dot sits exactly on the curve's highest point.
──────────────────────────────────────────────────────────────────────────── */
const ImmunoGraph = () => (
  <svg
    viewBox="0 0 580 300"
    className="w-full h-auto"
    aria-label="Primary and secondary immune response — antibody amount over time in days"
    role="img"
  >
    <defs>
      <linearGradient id="epG1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.02" />
      </linearGradient>
      <linearGradient id="epG2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
      </linearGradient>
      <marker id="epAr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 Z" fill="#64748B" />
      </marker>
    </defs>

    {/* Grid lines: 30 / 60 / 90 / 120 a.u. */}
    {[
      { y: 189, label: '30' },
      { y: 136, label: '60' },
      { y: 83,  label: '90' },
      { y: 30,  label: '120' },
    ].map(({ y, label }) => (
      <g key={label}>
        <line x1="65" y1={y} x2="548" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 3" />
        <text x="57" y={y + 4} fontSize="9" fill="#94A3B8" textAnchor="end" fontFamily="DM Sans, sans-serif">{label}</text>
      </g>
    ))}

    {/* Axes */}
    <line x1="65" y1="10" x2="65" y2="247" stroke="#CBD5E1" strokeWidth="1.5" />
    <line x1="65" y1="242" x2="550" y2="242" stroke="#CBD5E1" strokeWidth="1.5" markerEnd="url(#epAr)" />

    {/* Y-axis label */}
    <text x="13" y="140" fontSize="9" fill="#64748B" fontFamily="DM Sans, sans-serif"
      transform="rotate(-90,13,140)" textAnchor="middle">Amount of antibodies (a.u.)</text>

    {/* X-axis ticks & labels — every 7 days */}
    {[0, 7, 14, 21, 28, 35, 42, 49, 56].map(day => {
      const x = 65 + day * (480 / 56);
      return (
        <g key={day}>
          <line x1={x} y1="240" x2={x} y2="247" stroke="#CBD5E1" strokeWidth="1" />
          <text x={x} y="258" fontSize="8.5" fill="#94A3B8" textAnchor="middle" fontFamily="DM Sans, sans-serif">{day}</text>
        </g>
      );
    })}
    <text x="307" y="274" fontSize="9" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">
      Time (days)
    </text>

    {/* 1st injection — day 0, x=65 */}
    <line x1="65" y1="28" x2="65" y2="242" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 3" />
    <circle cx="65" cy="242" r="4" fill="#EF4444" />
    <rect x="24" y="18" width="84" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="66" y="29" fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">
      1st injection (day 0)
    </text>

    {/* 2nd injection — day 28, x=305 */}
    <line x1="305" y1="28" x2="305" y2="242" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 3" />
    <circle cx="305" cy="242" r="4" fill="#EF4444" />
    <rect x="260" y="18" width="90" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="305" y="29" fontSize="7.5" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">
      2nd injection (day 28)
    </text>

    {/* ── Latency annotations ── */}
    {/* Primary latency: day 0 → day 6 (x=65 → x=116) */}
    <line x1="65" y1="280" x2="116" y2="280" stroke="#3B82F6" strokeWidth="1.5" />
    <line x1="65" y1="276" x2="65" y2="284" stroke="#3B82F6" strokeWidth="1.5" />
    <line x1="116" y1="276" x2="116" y2="284" stroke="#3B82F6" strokeWidth="1.5" />
    <text x="90" y="294" fontSize="8" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">6 days</text>

    {/* Secondary latency: day 28 → day 30 (x=305 → x=322) */}
    <line x1="305" y1="280" x2="322" y2="280" stroke="#0EA5E9" strokeWidth="1.5" />
    <line x1="305" y1="276" x2="305" y2="284" stroke="#0EA5E9" strokeWidth="1.5" />
    <line x1="322" y1="276" x2="322" y2="284" stroke="#0EA5E9" strokeWidth="1.5" />
    <text x="313" y="294" fontSize="8" fill="#0369A1" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">2 days</text>

    {/*
      ── PRIMARY IMMUNE RESPONSE ──────────────────────────────────────────────
      Flat baseline from day 0 (x=65) to end of latency day 6 (x=116) at y=242.

      Rise segment  (116,242) → peak (185,171)
        CP1 = (145,242)  — departs horizontally from baseline
        CP2 = (180,171)  — CP2_y equals peak_y → HORIZONTAL tangent at peak  ✓
        No control point pulls the curve above y=171 during the rise.

      Fall segment  (185,171) → (305,242)
        CP1 = (190,171)  — CP1_y equals peak_y → HORIZONTAL tangent leaving peak ✓
        CP2 = (268,240)  — approaches baseline smoothly
        No control point pulls the curve above y=171 during the fall.

      Result: the curve's highest pixel is exactly (185,171) — where the dot sits.
    */}
    <path
      d="M 65,242 L 116,242 C 145,242 180,171 185,171 C 190,171 268,240 305,242 Z"
      fill="url(#epG1)"
    />
    <path
      d="M 65,242 L 116,242 C 145,242 180,171 185,171 C 190,171 268,240 305,242"
      fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/*
      ── SECONDARY IMMUNE RESPONSE ────────────────────────────────────────────
      Continues from end of primary at (305,242).
      Flat from day 28 (x=305) to end of latency day 30 (x=322) at y=242.

      Rise segment  (322,242) → peak (359,30)
        CP1 = (333,242)  — departs horizontally from baseline
        CP2 = (355,30)   — CP2_y equals peak_y (30) → HORIZONTAL tangent at peak ✓
        The curve rises monotonically; no point goes above y=30.

      Fall segment  (359,30) → (545,230)
        CP1 = (363,30)   — CP1_y equals peak_y → HORIZONTAL tangent leaving peak ✓
        CP2 = (460,195)  — controlled long decline
        The curve descends monotonically; no bounce back up.

      Result: the curve's highest pixel is exactly (359,30) — where the dot sits.
    */}
    <path
      d="M 305,242 L 322,242 C 333,242 355,30 359,30 C 363,30 460,195 545,230 L 545,242 Z"
      fill="url(#epG2)"
    />
    <path
      d="M 305,242 L 322,242 C 333,242 355,30 359,30 C 363,30 460,195 545,230"
      fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/* Dotted horizontal reference lines from Y-axis to each peak */}
    <line x1="65" y1="171" x2="185" y2="171" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
    <line x1="65" y1="30"  x2="359" y2="30"  stroke="#0EA5E9" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />

    {/*
      ── PRIMARY PEAK MARKER ─────────────────────────────────────────────────
      Dot at (185,171) — the exact endpoint of the rise segment and start of the
      fall segment, where both tangents are horizontal. This is provably the
      curve's highest point (no control point in either adjacent segment has
      y < 171).
      Label: "Primary maximum: 40 a.u."
    */}
    <circle cx="185" cy="171" r="4.5" fill="#3B82F6" stroke="white" strokeWidth="1.5" />
    <line x1="185" y1="171" x2="200" y2="143" stroke="#3B82F6" strokeWidth="1.2" />
    <rect x="201" y="128" width="137" height="17" rx="3" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
    <text x="269.5" y="140" fontSize="8" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">
      Primary maximum: 40 a.u.
    </text>

    {/*
      ── SECONDARY PEAK MARKER ───────────────────────────────────────────────
      Dot at (359,30) — the exact endpoint of the rise segment and start of the
      fall segment, where both tangents are horizontal. This is the curve's
      highest point (y=30 = 120 a.u.).
      Label: "Secondary maximum: 120 a.u."
    */}
    <circle cx="359" cy="30" r="4.5" fill="#0EA5E9" stroke="white" strokeWidth="1.5" />
    <line x1="359" y1="30" x2="383" y2="16" stroke="#0EA5E9" strokeWidth="1.2" />
    <rect x="385" y="5" width="158" height="17" rx="3" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1" />
    <text x="464" y="17" fontSize="8" fill="#0369A1" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">
      Secondary maximum: 120 a.u.
    </text>

    {/* Legend */}
    <rect x="67" y="46" width="133" height="34" rx="5" fill="white" stroke="#E2E8F0" strokeWidth="1" />
    <line x1="76" y1="58" x2="94" y2="58" stroke="#3B82F6" strokeWidth="2.5" />
    <circle cx="85" cy="58" r="2.5" fill="#3B82F6" />
    <text x="98" y="61" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Primary immune response</text>
    <line x1="76" y1="72" x2="94" y2="72" stroke="#0EA5E9" strokeWidth="2.5" />
    <circle cx="85" cy="72" r="2.5" fill="#0EA5E9" />
    <text x="98" y="75" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Secondary immune response</text>
  </svg>
);

/* ─── Types ────────────────────────────────────────────────────────────────── */
type Step = 'q1' | 'q1-feedback' | 'q2' | 'q2-feedback' | 'results';
type QuestionScore = { achieved: boolean[]; total: number };

function ls(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function lsSet(key: string, val: string) {
  try { localStorage.setItem(key, val); } catch {}
}
function lsRemove(key: string) {
  try { localStorage.removeItem(key); } catch {}
}

/* ─── Page ─────────────────────────────────────────────────────────────────── */
export default function ExamPracticePage() {
  const [, navigate] = useLocation();
  const answerAreaRef = useRef<HTMLDivElement>(null);

  /* ── Persistent state ── */
  const [step, setStep] = useState<Step>(() => (ls('biomonitor-exam-step') as Step) || 'q1');
  const [answer1, setAnswer1] = useState<string>(() => ls('biomonitor-exam-q1-draft') ?? '');
  const [answer2, setAnswer2] = useState<string>(() => ls('biomonitor-exam-q2-draft') ?? '');
  const [q1Scores, setQ1Scores] = useState<QuestionScore | null>(() => {
    const raw = ls('biomonitor-exam-q1-scores');
    return raw ? JSON.parse(raw) : null;
  });
  const [q2Scores, setQ2Scores] = useState<QuestionScore | null>(() => {
    const raw = ls('biomonitor-exam-q2-scores');
    return raw ? JSON.parse(raw) : null;
  });

  /* ── Session-only UI state ── */
  const [q1Improving, setQ1Improving] = useState(false);
  const [q2Improving, setQ2Improving] = useState(false);
  const [showGuide1, setShowGuide1] = useState(false);
  const [showGuide2, setShowGuide2] = useState(false);
  const [graphCollapsed, setGraphCollapsed] = useState(false);
  const [saved1, setSaved1] = useState(false);
  const [saved2, setSaved2] = useState(false);

  /* ── Helpers ── */
  const wc = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

  const goStep = (s: Step) => { setStep(s); lsSet('biomonitor-exam-step', s); };

  const saveDraft = (q: 1 | 2) => {
    if (q === 1) { lsSet('biomonitor-exam-q1-draft', answer1); setSaved1(true); setTimeout(() => setSaved1(false), 2200); }
    else { lsSet('biomonitor-exam-q2-draft', answer2); setSaved2(true); setTimeout(() => setSaved2(false), 2200); }
  };

  const scoreQ1 = (text: string): QuestionScore => {
    const t = text.toLowerCase();
    const achieved = Q1_CRITERIA.map(c => c.check(t));
    const total = Q1_CRITERIA.reduce((s, c, i) => s + (achieved[i] ? c.marks : 0), 0);
    return { achieved, total };
  };

  const scoreQ2 = (text: string): QuestionScore => {
    const t = text.toLowerCase();
    const achieved = Q2_CRITERIA.map(c => c.check(t));
    const total = Q2_CRITERIA.reduce((s, c, i) => s + (achieved[i] ? c.marks : 0), 0);
    return { achieved, total };
  };

  const handleSubmitQ1 = () => {
    if (!answer1.trim()) return;
    const sc = scoreQ1(answer1);
    setQ1Scores(sc);
    lsSet('biomonitor-exam-q1-scores', JSON.stringify(sc));
    setQ1Improving(false);
    goStep('q1-feedback');
    setTimeout(() => document.getElementById('q1-feedback-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  };

  const handleSubmitQ2 = () => {
    if (!answer2.trim()) return;
    const sc = scoreQ2(answer2);
    setQ2Scores(sc);
    lsSet('biomonitor-exam-q2-scores', JSON.stringify(sc));
    setQ2Improving(false);
    goStep('q2-feedback');
    setTimeout(() => document.getElementById('q2-feedback-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  };

  const handleRetry = () => {
    setAnswer1(''); setAnswer2('');
    setQ1Scores(null); setQ2Scores(null);
    setQ1Improving(false); setQ2Improving(false);
    setShowGuide1(false); setShowGuide2(false); setGraphCollapsed(false);
    ['biomonitor-exam-step', 'biomonitor-exam-q1-draft', 'biomonitor-exam-q2-draft',
     'biomonitor-exam-q1-scores', 'biomonitor-exam-q2-scores'].forEach(lsRemove);
    goStep('q1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startImproving1 = () => {
    setQ1Improving(true);
    setTimeout(() => answerAreaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  };
  const startImproving2 = () => {
    setQ2Improving(true);
    setTimeout(() => answerAreaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
  };

  /* ── Derived values ── */
  const isQ1Phase = step === 'q1' || step === 'q1-feedback';
  const isQ2Phase = step === 'q2' || step === 'q2-feedback';
  const progressPct = step === 'results' ? 100 : isQ1Phase ? 50 : 100;
  const progressLabel = step === 'results' ? 'Practice Complete' : isQ1Phase ? 'Question 1 of 2' : 'Question 2 of 2';

  const totalScore = q1Scores && q2Scores ? Math.round((q1Scores.total + q2Scores.total) * 10) / 10 : 0;
  const totalPct = q1Scores && q2Scores ? Math.round(((q1Scores.total + q2Scores.total) / 6) * 100) : 0;

  const q1Well = q1Scores ? Q1_CRITERIA.filter((_, i) => q1Scores.achieved[i]) : [];
  const q1Miss = q1Scores ? Q1_CRITERIA.filter((_, i) => !q1Scores.achieved[i]) : [];
  const q2Well = q2Scores ? Q2_CRITERIA.filter((_, i) => q2Scores.achieved[i]) : [];
  const q2Miss = q2Scores ? Q2_CRITERIA.filter((_, i) => !q2Scores.achieved[i]) : [];
  const q1VerbOk = q1Scores ? (q1Scores.achieved[0] || q1Scores.achieved[3]) && (q1Scores.achieved[1] || q1Scores.achieved[4]) : false;
  const q2VerbOk = q2Scores ? q2Scores.achieved[0] : false;

  const getRec = () => {
    if (totalScore >= 5) return { text: 'Excellent. You are ready for the next topic.', color: '#059669', bg: '#F0FDF4', border: '#A7F3D0' };
    if (totalScore >= 3) return { text: 'Good progress. Review the missing criteria, include numerical values from the graph, and try again.', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' };
    return { text: 'Review the immunological memory section and re-read the graph before retrying. Focus on including specific values.', color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' };
  };

  const fadeIn = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };
  const fadeSlide = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.3 } };

  /* ══════════════════════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════════════════════ */
  return (
    <DashboardLayout activeSection="exam">
      <div className="pb-20">

        {/* ── STICKY HEADER ── */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-border/40 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
              <button onClick={() => navigate('/dashboard')} className="hover:text-primary transition-colors">Dashboard</button>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">Exam Practice</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
              <div className="flex-1 min-w-0">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  Immunology Official Exam Practice
                </h1>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">

          {/* ── INTRO CARD ── */}
          <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-5 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge className="bg-primary/10 text-primary border-primary/20 font-semibold">Official Exam Practice</Badge>
                <Badge variant="outline" className="text-xs font-medium">Grade 12 · Immunology</Badge>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-foreground mb-1.5">
                Immunology Official Exam Practice
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Analyze a biological document, apply the correct action verbs, and improve your official exam answer.
              </p>
            </div>
            <div className="px-5 py-4 flex flex-wrap gap-3">
              {[
                { label: 'Chapter', value: 'Immunology' },
                { label: 'Skills', value: 'Document analysis · Scientific explanation' },
                { label: 'Total score', value: '6 marks' },
                { label: 'Recommended time', value: '8 minutes' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/40 rounded-xl px-3 py-2 border border-border/30">
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 bg-amber-50 border-t border-amber-100 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <p className="text-xs font-semibold text-amber-800">
                Prototype AI-assisted correction based on a teacher-defined rubric.
              </p>
            </div>
          </motion.div>

          {/* ── PROGRESS INDICATOR ── */}
          {step !== 'results' && (
            <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm px-5 py-4">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${isQ1Phase ? 'bg-primary text-white' : 'bg-emerald-500 text-white'}`}>
                    {isQ1Phase ? '1' : <CheckCircle2 className="h-4 w-4" />}
                  </div>
                  <span className="text-sm font-semibold text-foreground">{progressLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{progressPct}%</span>
                  <div className="flex gap-1.5">
                    {[1, 2].map(n => (
                      <div
                        key={n}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          (n === 1 && isQ1Phase) ? 'bg-primary' :
                          (n === 1 && !isQ1Phase) ? 'bg-emerald-500' :
                          (n === 2 && isQ2Phase) ? 'bg-primary' :
                          'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
              {step === 'q1-feedback' && q1Scores && q1Scores.total < 4 && (
                <p className="text-xs text-muted-foreground mt-2 italic">
                  You may improve your answer before continuing to Question 2.
                </p>
              )}
            </motion.div>
          )}

          {/* ══════════════════════════════════════════════════════════════════
               QUESTION 1 PHASE
          ══════════════════════════════════════════════════════════════════ */}
          <AnimatePresence mode="wait">
            {isQ1Phase && (
              <motion.div key="q1-phase" {...fadeSlide} className="space-y-5">

                {/* ── BIOLOGICAL DOCUMENT (always shown on Q1 phase) ── */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-sky-50 to-blue-50/40 flex flex-wrap items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100">
                      <BarChart2 className="h-5 w-5 text-sky-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold uppercase tracking-wide text-sky-700">Document 1</span>
                        <Badge variant="outline" className="text-[10px] border-sky-300 text-sky-700 bg-sky-50">Demonstration biological document</Badge>
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        Graph: Primary and secondary immune responses — amount of antibodies over time
                      </p>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="rounded-xl border border-border/40 bg-muted/10 p-4">
                      <ImmunoGraph />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5"><span className="inline-block w-8 h-0.5 bg-blue-500 rounded" />Primary immune response</span>
                      <span className="flex items-center gap-1.5"><span className="inline-block w-8 h-0.5 bg-sky-400 rounded" />Secondary immune response</span>
                      <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-0.5 border-t-2 border-dashed border-red-500" />Antigen injection</span>
                    </div>
                  </div>
                </div>

                {/* ── Q1 QUESTION CARD ── */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex flex-wrap items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <span className="text-xs font-bold text-primary">Q1</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          Action verb: Show that
                        </span>
                        <span className="text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                          4 marks · 5 minutes
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        Using values from the graph, show that the secondary immune response is faster and more amplified than the primary immune response.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowGuide1(g => !g)}
                    className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors border-b border-border/20"
                  >
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-xs font-semibold text-amber-700">Understand the Action Verb</span>
                    </div>
                    <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showGuide1 ? 'rotate-90' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showGuide1 && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                        <div className="px-5 py-4 bg-amber-50/60">
                          <p className="text-xs text-amber-900 italic leading-relaxed mb-3">
                            To show that a statement is correct, extract precise evidence from the biological document and use it to support every part of the statement.
                          </p>
                          <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-2.5">Expected answer method</p>
                          <ol className="space-y-1.5">
                            {[
                              'Indicate the latency period of the primary immune response.',
                              'Indicate the latency period of the secondary immune response.',
                              'Use both values to show that the secondary response is faster.',
                              'Indicate the maximum amount of antibodies during the primary response.',
                              'Indicate the maximum amount of antibodies during the secondary response.',
                              'Use both values to show that the secondary response is more amplified.',
                            ].map((step, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white text-[9px] font-bold mt-0.5">{i + 1}</span>
                                <span className="text-xs text-amber-900 leading-snug">{step}</span>
                              </li>
                            ))}
                          </ol>
                          <div className="mt-3 p-2.5 rounded-lg border border-amber-200 bg-amber-100/60">
                            <p className="text-[10px] font-bold text-amber-800 mb-0.5">Important</p>
                            <p className="text-xs text-amber-800 leading-snug">
                              Do not explain the biological cause in this question. Only use evidence from the graph to support the observation.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Q1 ANSWER AREA (visible in 'q1' or when improving) ── */}
                <AnimatePresence>
                  {(step === 'q1' || q1Improving) && (
                    <motion.div
                      key="q1-answer"
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                      ref={answerAreaRef}
                    >
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="text-sm font-semibold text-primary">
                              {q1Improving ? 'Improve your answer to Question 1' : 'Your answer to Question 1'}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground tabular-nums">{wc(answer1)} word{wc(answer1) !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="p-4">
                          <Textarea
                            value={answer1}
                            onChange={e => { setAnswer1(e.target.value); lsSet('biomonitor-exam-q1-draft', e.target.value); }}
                            placeholder="Write your answer here. Use specific numerical values from the graph (6 days, 2 days, 40 a.u., 120 a.u.)…"
                            className="min-h-[140px] text-sm resize-none border-border/50 focus:border-primary/50 rounded-xl"
                          />
                          <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Button size="sm" variant="outline" className="rounded-full text-xs border-primary/30 text-primary hover:bg-primary/5" onClick={() => saveDraft(1)}>
                                <Save className="mr-1.5 h-3 w-3" />{saved1 ? 'Saved ✓' : 'Save Draft'}
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer1('')}>
                                <X className="mr-1.5 h-3 w-3" />Clear Answer
                              </Button>
                            </div>
                            <Button
                              onClick={handleSubmitQ1}
                              disabled={!answer1.trim()}
                              className="rounded-full px-5 bg-gradient-to-r from-primary to-accent text-white shadow-md hover:opacity-90 disabled:opacity-40"
                            >
                              <CheckCircle2 className="mr-2 h-4 w-4" />Submit Answer
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Q1 FEEDBACK (visible only when step = 'q1-feedback') ── */}
                <AnimatePresence>
                  {step === 'q1-feedback' && q1Scores && (
                    <motion.div
                      key="q1-feedback"
                      id="q1-feedback-top"
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                      className="space-y-5"
                    >
                      {/* Prototype notice */}
                      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-300 bg-amber-50">
                        <Info className="h-4 w-4 text-amber-700 shrink-0" />
                        <p className="text-xs font-semibold text-amber-800">Prototype AI-assisted correction based on a teacher-defined rubric.</p>
                      </div>

                      {/* Q1 Score card */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                            <Trophy className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-display text-sm font-bold text-foreground">Question 1 Score</h4>
                            <p className="text-xs text-muted-foreground">Show that — Document analysis</p>
                          </div>
                          <div className="ml-auto text-right">
                            <p className="font-display text-3xl font-bold text-primary">{q1Scores.total} <span className="text-lg font-normal text-muted-foreground">/ 4</span></p>
                            <p className="text-xs text-muted-foreground">{Math.round((q1Scores.total / 4) * 100)}%</p>
                          </div>
                        </div>
                        <div className="px-5 py-3">
                          <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted-foreground"><span>Score</span><span>{Math.round((q1Scores.total / 4) * 100)}%</span></div>
                          <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                              initial={{ width: 0 }}
                              animate={{ width: `${(q1Scores.total / 4) * 100}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Q1 Rubric */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                          <span className="text-sm font-bold text-primary">Question 1 Rubric — {q1Scores.total} / 4</span>
                          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Show that</span>
                        </div>
                        <div className="divide-y divide-border/20">
                          {Q1_CRITERIA.map((c, i) => (
                            <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${q1Scores.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                              <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${q1Scores.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                                {q1Scores.achieved[i] ? <CheckCircle2 className="h-3 w-3 text-white" /> : <XCircle className="h-3 w-3 text-muted-foreground" />}
                              </div>
                              <p className="flex-1 text-xs text-foreground/80 leading-snug">{c.text}</p>
                              <span className={`text-xs font-bold shrink-0 tabular-nums ${q1Scores.achieved[i] ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                                {q1Scores.achieved[i] ? `+${c.marks}` : `0 / ${c.marks}`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Q1 analysis 2×2 */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-emerald-100 bg-emerald-50 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span className="text-sm font-bold text-emerald-800">What You Did Well</span>
                          </div>
                          <div className="p-4">
                            {q1Well.length === 0 ? (
                              <p className="text-xs text-muted-foreground italic">No criteria achieved yet — use the guidance to structure your answer.</p>
                            ) : (
                              <ul className="space-y-2">
                                {q1Well.map(c => (
                                  <li key={c.id} className="flex items-start gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                    <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-red-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-red-100 bg-red-50 flex items-center gap-2">
                            <XCircle className="h-4 w-4 text-red-500" />
                            <span className="text-sm font-bold text-red-700">What Is Missing</span>
                          </div>
                          <div className="p-4">
                            {q1Miss.length === 0 ? (
                              <p className="text-xs text-emerald-700 font-semibold">All criteria achieved — excellent work!</p>
                            ) : (
                              <ul className="space-y-2">
                                {q1Miss.map(c => (
                                  <li key={c.id} className="flex items-start gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                                    <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                            <BarChart2 className="h-4 w-4 text-sky-600" />
                            <span className="text-sm font-bold text-sky-800">Numerical Evidence</span>
                          </div>
                          <div className="p-4 space-y-2">
                            {[
                              { label: 'Primary latency: 6 days', achieved: q1Scores.achieved[0] },
                              { label: 'Secondary latency: 2 days', achieved: q1Scores.achieved[1] },
                              { label: 'Primary peak: 40 a.u.', achieved: q1Scores.achieved[3] },
                              { label: 'Secondary peak: 120 a.u.', achieved: q1Scores.achieved[4] },
                            ].map(v => (
                              <div key={v.label} className="flex items-center gap-2.5">
                                {v.achieved ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                                <span className={`text-xs leading-snug ${v.achieved ? 'text-emerald-700 font-semibold' : 'text-muted-foreground line-through'}`}>{v.label}</span>
                              </div>
                            ))}
                            {!q1Scores.achieved[0] && !q1Scores.achieved[1] && !q1Scores.achieved[3] && !q1Scores.achieved[4] && (
                              <p className="text-xs text-amber-700 mt-2 leading-snug">
                                Missing numerical evidence: general statements are not sufficient for "Show that" questions.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-amber-100 bg-amber-50 flex items-center gap-2">
                            <Lightbulb className="h-4 w-4 text-amber-600" />
                            <span className="text-sm font-bold text-amber-800">Action Verb — "Show that"</span>
                          </div>
                          <div className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              {q1VerbOk ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                              <span className="text-xs font-bold text-foreground">Q1 — "Show that"</span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-snug">
                              {q1VerbOk
                                ? 'Numerical values from the graph were used to support the statement. ✓'
                                : '"Show that" requires precise data from the graph. Include: 6 days, 2 days, 40 a.u., 120 a.u. General statements are insufficient.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Q1 Model Answer */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 bg-gradient-to-r from-primary/5 to-secondary/5 flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-primary" />
                          <span className="text-sm font-bold text-foreground">Improved Model Answer — Question 1</span>
                          <span className="ml-auto text-xs text-muted-foreground">4 / 4 marks</span>
                        </div>
                        <div className="p-5">
                          <div className="rounded-xl border border-primary/20 bg-primary/3 p-4">
                            <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-line">{Q1_MODEL}</p>
                          </div>
                        </div>
                      </div>

                      {/* Q1 Action buttons */}
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {!q1Improving && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-full text-xs gap-1.5 border-primary/30 text-primary hover:bg-primary/5"
                            onClick={startImproving1}
                          >
                            <RefreshCw className="h-3.5 w-3.5" />Improve My Answer
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="rounded-full text-xs gap-1.5 bg-gradient-to-r from-primary to-accent text-white shadow-md hover:opacity-90"
                          onClick={() => { goStep('q2'); setQ2Improving(false); setShowGuide2(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        >
                          Continue to Question 2 <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom nav for Q1 phase */}
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30 pb-4">
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/lessons/immunology')}>
                    <BookOpen className="h-3.5 w-3.5" />Return to Lesson
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/ai-tutor')}>
                    <Brain className="h-3.5 w-3.5" />Ask the AI Tutor
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/')}>
                    <Home className="h-3.5 w-3.5" />Back to Home
                  </Button>
                </div>

              </motion.div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
                 QUESTION 2 PHASE
            ══════════════════════════════════════════════════════════════════ */}
            {isQ2Phase && (
              <motion.div key="q2-phase" {...fadeSlide} className="space-y-5">

                {/* Back to Q1 */}
                <button
                  onClick={() => { goStep('q1-feedback'); setQ1Improving(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />Back to Question 1
                </button>

                {/* Collapsible graph */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <button
                    onClick={() => setGraphCollapsed(g => !g)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-100">
                        <BarChart2 className="h-4 w-4 text-sky-600" />
                      </div>
                      <span className="text-sm font-semibold text-foreground">View Document Again — Graph</span>
                    </div>
                    {graphCollapsed ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronUp className="h-4 w-4 text-muted-foreground" />}
                  </button>
                  <AnimatePresence>
                    {!graphCollapsed && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <div className="px-5 pb-5 border-t border-border/20">
                          <div className="rounded-xl border border-border/40 bg-muted/10 p-4 mt-4">
                            <ImmunoGraph />
                          </div>
                          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5"><span className="inline-block w-8 h-0.5 bg-blue-500 rounded" />Primary immune response</span>
                            <span className="flex items-center gap-1.5"><span className="inline-block w-8 h-0.5 bg-sky-400 rounded" />Secondary immune response</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Q2 Question card */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-secondary/5 to-accent/5 flex flex-wrap items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-secondary/10">
                      <span className="text-xs font-bold text-secondary">Q2</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                          Action verb: Explain
                        </span>
                        <span className="text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                          2 marks · 3 minutes
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        Explain why the secondary immune response is faster and more amplified than the primary immune response.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowGuide2(g => !g)}
                    className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors border-b border-border/20"
                  >
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                      <span className="text-xs font-semibold text-amber-700">Understand the Action Verb</span>
                    </div>
                    <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showGuide2 ? 'rotate-90' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showGuide2 && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                        <div className="px-5 py-4 bg-amber-50/60">
                          <p className="text-xs text-amber-900 italic leading-relaxed mb-3">
                            To explain, identify the biological mechanism responsible for the observed result.
                          </p>
                          <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-2.5">Expected scientific ideas</p>
                          <ul className="space-y-1.5">
                            {[
                              'Specific memory lymphocytes were formed after the first exposure.',
                              'During the second exposure, these cells rapidly multiply.',
                              'They differentiate into effector cells.',
                              'This causes faster and greater antibody production.',
                            ].map((idea, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                                <span className="text-xs text-amber-900 leading-snug">{idea}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Q2 Answer area */}
                <AnimatePresence>
                  {(step === 'q2' || q2Improving) && (
                    <motion.div
                      key="q2-answer"
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                      ref={q2Improving ? answerAreaRef : undefined}
                    >
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-secondary" />
                            <span className="text-sm font-semibold text-secondary">
                              {q2Improving ? 'Improve your answer to Question 2' : 'Your answer to Question 2'}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground tabular-nums">{wc(answer2)} word{wc(answer2) !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="p-4">
                          <Textarea
                            value={answer2}
                            onChange={e => { setAnswer2(e.target.value); lsSet('biomonitor-exam-q2-draft', e.target.value); }}
                            placeholder="Explain the biological mechanism. Focus on memory lymphocytes, their rapid multiplication, and differentiation into effector cells…"
                            className="min-h-[120px] text-sm resize-none border-border/50 focus:border-secondary/50 rounded-xl"
                          />
                          <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Button size="sm" variant="outline" className="rounded-full text-xs border-secondary/30 text-secondary hover:bg-secondary/5" onClick={() => saveDraft(2)}>
                                <Save className="mr-1.5 h-3 w-3" />{saved2 ? 'Saved ✓' : 'Save Draft'}
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer2('')}>
                                <X className="mr-1.5 h-3 w-3" />Clear Answer
                              </Button>
                            </div>
                            <Button
                              onClick={handleSubmitQ2}
                              disabled={!answer2.trim()}
                              className="rounded-full px-5 bg-gradient-to-r from-secondary to-accent text-white shadow-md hover:opacity-90 disabled:opacity-40"
                            >
                              <CheckCircle2 className="mr-2 h-4 w-4" />Submit Answer
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Q2 Feedback */}
                <AnimatePresence>
                  {step === 'q2-feedback' && q2Scores && (
                    <motion.div
                      key="q2-feedback"
                      id="q2-feedback-top"
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                      className="space-y-5"
                    >
                      {/* Prototype notice */}
                      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-300 bg-amber-50">
                        <Info className="h-4 w-4 text-amber-700 shrink-0" />
                        <p className="text-xs font-semibold text-amber-800">Prototype AI-assisted correction based on a teacher-defined rubric.</p>
                      </div>

                      {/* Q2 Score */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-secondary/5 to-accent/5 flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/10">
                            <Trophy className="h-5 w-5 text-secondary" />
                          </div>
                          <div>
                            <h4 className="font-display text-sm font-bold text-foreground">Question 2 Score</h4>
                            <p className="text-xs text-muted-foreground">Explain — Scientific mechanism</p>
                          </div>
                          <div className="ml-auto text-right">
                            <p className="font-display text-3xl font-bold text-secondary">{q2Scores.total} <span className="text-lg font-normal text-muted-foreground">/ 2</span></p>
                            <p className="text-xs text-muted-foreground">{Math.round((q2Scores.total / 2) * 100)}%</p>
                          </div>
                        </div>
                        <div className="px-5 py-3">
                          <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted-foreground"><span>Score</span><span>{Math.round((q2Scores.total / 2) * 100)}%</span></div>
                          <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-secondary to-accent"
                              initial={{ width: 0 }}
                              animate={{ width: `${(q2Scores.total / 2) * 100}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Q2 Rubric */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                          <span className="text-sm font-bold text-secondary">Question 2 Rubric — {q2Scores.total} / 2</span>
                          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Explain</span>
                        </div>
                        <div className="divide-y divide-border/20">
                          {Q2_CRITERIA.map((c, i) => (
                            <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${q2Scores.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                              <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${q2Scores.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                                {q2Scores.achieved[i] ? <CheckCircle2 className="h-3 w-3 text-white" /> : <XCircle className="h-3 w-3 text-muted-foreground" />}
                              </div>
                              <p className="flex-1 text-xs text-foreground/80 leading-snug">{c.text}</p>
                              <span className={`text-xs font-bold shrink-0 tabular-nums ${q2Scores.achieved[i] ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                                {q2Scores.achieved[i] ? `+${c.marks}` : `0 / ${c.marks}`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Q2 analysis */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-emerald-100 bg-emerald-50 flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span className="text-sm font-bold text-emerald-800">What You Did Well</span>
                          </div>
                          <div className="p-4">
                            {q2Well.length === 0 ? (
                              <p className="text-xs text-muted-foreground italic">No criteria achieved yet.</p>
                            ) : (
                              <ul className="space-y-2">
                                {q2Well.map(c => (
                                  <li key={c.id} className="flex items-start gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                    <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-red-200 bg-white shadow-sm overflow-hidden">
                          <div className="px-4 py-3 border-b border-red-100 bg-red-50 flex items-center gap-2">
                            <XCircle className="h-4 w-4 text-red-500" />
                            <span className="text-sm font-bold text-red-700">Missing Scientific Ideas</span>
                          </div>
                          <div className="p-4">
                            {q2Miss.length === 0 ? (
                              <p className="text-xs text-emerald-700 font-semibold">All criteria achieved — excellent!</p>
                            ) : (
                              <ul className="space-y-2">
                                {q2Miss.map(c => (
                                  <li key={c.id} className="flex items-start gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                                    <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden sm:col-span-2">
                          <div className="px-4 py-3 border-b border-amber-100 bg-amber-50 flex items-center gap-2">
                            <Lightbulb className="h-4 w-4 text-amber-600" />
                            <span className="text-sm font-bold text-amber-800">Action Verb — "Explain"</span>
                          </div>
                          <div className="p-4">
                            <div className="flex items-center gap-2 mb-2">
                              {q2VerbOk ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                              <span className="text-xs font-bold text-foreground">Q2 — "Explain"</span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-snug">
                              {q2VerbOk
                                ? 'The biological cause was identified (memory lymphocytes). ✓'
                                : '"Explain" requires identifying the biological cause. Mention memory lymphocytes formed during the first exposure, their rapid multiplication, and differentiation into effector cells.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Q2 Model Answer */}
                      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                        <div className="px-5 py-3 border-b border-border/30 bg-gradient-to-r from-secondary/5 to-accent/5 flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-secondary" />
                          <span className="text-sm font-bold text-foreground">Improved Model Answer — Question 2</span>
                          <span className="ml-auto text-xs text-muted-foreground">2 / 2 marks</span>
                        </div>
                        <div className="p-5">
                          <div className="rounded-xl border border-secondary/20 bg-secondary/5 p-4">
                            <p className="text-sm text-foreground/85 leading-relaxed">{Q2_MODEL}</p>
                          </div>
                        </div>
                      </div>

                      {/* Q2 Action buttons */}
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {!q2Improving && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-full text-xs gap-1.5 border-secondary/30 text-secondary hover:bg-secondary/5"
                            onClick={startImproving2}
                          >
                            <RefreshCw className="h-3.5 w-3.5" />Improve My Answer
                          </Button>
                        )}
                        <Button
                          size="sm"
                          className="rounded-full text-xs gap-1.5 bg-gradient-to-r from-primary to-accent text-white shadow-md hover:opacity-90"
                          onClick={() => { goStep('results'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        >
                          <Trophy className="h-3.5 w-3.5" />Finish Practice
                        </Button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom nav for Q2 phase */}
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30 pb-4">
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/lessons/immunology')}>
                    <BookOpen className="h-3.5 w-3.5" />Return to Lesson
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/ai-tutor')}>
                    <Brain className="h-3.5 w-3.5" />Ask the AI Tutor
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/')}>
                    <Home className="h-3.5 w-3.5" />Back to Home
                  </Button>
                </div>

              </motion.div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
                 RESULTS SCREEN
            ══════════════════════════════════════════════════════════════════ */}
            {step === 'results' && q1Scores && q2Scores && (
              <motion.div key="results" {...fadeSlide} className="space-y-5">

                {/* Completion header */}
                <div className="rounded-2xl border border-border/50 bg-gradient-to-br from-primary/5 to-accent/5 shadow-sm overflow-hidden">
                  <div className="px-5 py-6 text-center">
                    <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg mb-4">
                      <Trophy className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-foreground mb-1">Practice Complete!</h2>
                    <p className="text-sm text-muted-foreground">Here is your full performance summary.</p>
                  </div>
                </div>

                {/* Score overview */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border/30">
                    {[
                      { label: 'Question 1', value: `${q1Scores.total} / 4`, sub: 'Show that', color: '#1D4ED8' },
                      { label: 'Question 2', value: `${q2Scores.total} / 2`, sub: 'Explain', color: '#0D9488' },
                      { label: 'Total Score', value: `${totalScore} / 6`, sub: 'Combined', color: totalPct >= 83 ? '#059669' : totalPct >= 50 ? '#0369A1' : '#B45309' },
                      { label: 'Percentage', value: `${totalPct}%`, sub: 'Overall', color: totalPct >= 83 ? '#059669' : totalPct >= 50 ? '#0369A1' : '#B45309' },
                    ].map(s => (
                      <div key={s.label} className="px-4 py-5 text-center">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5">{s.label}</p>
                        <p className="font-display text-2xl font-bold mb-0.5" style={{ color: s.color }}>{s.value}</p>
                        <p className="text-[10px] text-muted-foreground">{s.sub}</p>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted-foreground">
                      <span>Overall Performance</span><span>{totalPct}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${totalPct}%` }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Performance breakdown */}
                <div className="grid sm:grid-cols-2 gap-4">

                  {/* Numerical evidence */}
                  <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                      <BarChart2 className="h-4 w-4 text-sky-600" />
                      <span className="text-sm font-bold text-sky-800">Numerical Evidence (Q1)</span>
                    </div>
                    <div className="p-4 space-y-2">
                      {[
                        { label: 'Primary latency: 6 days', achieved: q1Scores.achieved[0] },
                        { label: 'Secondary latency: 2 days', achieved: q1Scores.achieved[1] },
                        { label: 'Primary peak: 40 a.u.', achieved: q1Scores.achieved[3] },
                        { label: 'Secondary peak: 120 a.u.', achieved: q1Scores.achieved[4] },
                      ].map(v => (
                        <div key={v.label} className="flex items-center gap-2.5">
                          {v.achieved ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                          <span className={`text-xs ${v.achieved ? 'text-emerald-700 font-semibold' : 'text-muted-foreground line-through'}`}>{v.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scientific explanation */}
                  <div className="rounded-2xl border border-violet-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-violet-100 bg-violet-50 flex items-center gap-2">
                      <Brain className="h-4 w-4 text-violet-600" />
                      <span className="text-sm font-bold text-violet-800">Scientific Explanation (Q2)</span>
                    </div>
                    <div className="p-4 space-y-2">
                      {Q2_CRITERIA.map((c, i) => (
                        <div key={c.id} className="flex items-start gap-2.5">
                          {q2Scores.achieved[i] ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />}
                          <span className={`text-xs leading-snug ${q2Scores.achieved[i] ? 'text-emerald-700 font-semibold' : 'text-muted-foreground'}`}>{c.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action verb performance */}
                  <div className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-amber-100 bg-amber-50 flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-bold text-amber-800">Action Verb Performance</span>
                    </div>
                    <div className="p-4 space-y-3">
                      {[
                        { verb: 'Show that (Q1)', ok: q1VerbOk, msg: q1VerbOk ? 'Numerical evidence used correctly. ✓' : 'Required specific graph values (6 d, 2 d, 40 a.u., 120 a.u.).' },
                        { verb: 'Explain (Q2)', ok: q2VerbOk, msg: q2VerbOk ? 'Biological mechanism identified. ✓' : 'Required: memory lymphocytes + mechanism of rapid multiplication and differentiation.' },
                      ].map(({ verb, ok, msg }) => (
                        <div key={verb}>
                          <div className="flex items-center gap-2 mb-1">
                            {ok ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                            <span className="text-xs font-bold text-foreground">{verb}</span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-snug ml-5">{msg}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation */}
                  {(() => {
                    const rec = getRec();
                    return (
                      <div className="rounded-2xl border p-4 flex items-start gap-3" style={{ background: rec.bg, borderColor: rec.border }}>
                        <ArrowRight className="h-4 w-4 shrink-0 mt-0.5" style={{ color: rec.color }} />
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide mb-0.5" style={{ color: rec.color }}>Next Recommendation</p>
                          <p className="text-sm font-semibold leading-snug" style={{ color: rec.color }}>{rec.text}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Navigation buttons */}
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30 pb-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
                    onClick={() => { goStep('q1-feedback'); setQ1Improving(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  >
                    <FileText className="h-3.5 w-3.5" />Review Question 1
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
                    onClick={() => { goStep('q2-feedback'); setQ2Improving(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  >
                    <FileText className="h-3.5 w-3.5" />Review Question 2
                  </Button>
                  <Button
                    size="sm"
                    className="rounded-full text-xs gap-1.5 bg-primary text-white hover:opacity-90"
                    onClick={handleRetry}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />Retry Practice
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
                    onClick={() => navigate('/lessons/immunology')}
                  >
                    <BookOpen className="h-3.5 w-3.5" />Return to Immunology Lesson
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
                    onClick={() => navigate('/ai-tutor')}
                  >
                    <Brain className="h-3.5 w-3.5" />Ask the AI Tutor
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
                    onClick={() => navigate('/')}
                  >
                    <Home className="h-3.5 w-3.5" />Back to Home
                  </Button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </DashboardLayout>
  );
}
