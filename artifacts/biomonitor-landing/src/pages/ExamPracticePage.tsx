import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  ArrowLeft, ArrowRight, ChevronRight, CheckCircle2, XCircle,
  Lightbulb, FileText, Save, X, Trophy, BarChart2,
  Sparkles, RefreshCw, RotateCcw, Info, BookOpen, Brain, Home,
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
   X: day 0 (x=65) → day 56 (x=545), 480 px / 56 days = 8.571 px/day
   Y: 0 a.u. (y=240) → 120 a.u. (y=30), 210 px / 120 a.u. = 1.75 px/a.u.
   Primary peak: day 14 (x=185), 40 a.u. → y=240−70=170
   1st injection: day 0 (x=65); 2nd injection: day 28 (x=305)
   Secondary latency: 2 days → starts day 30 (x=322); peak day 34 (x=356), y=30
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
      { y: 187.5, label: '30' },
      { y: 135,   label: '60' },
      { y: 82.5,  label: '90' },
      { y: 30,    label: '120' },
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

    {/* ── Latency period annotations ── */}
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

    {/* ── Primary response: flat 0–6 days, peak day 14 at 40 a.u. (y=170), back to 0 by day 28 ── */}
    <path
      d="M 65,242 L 116,242 C 140,242 162,210 185,170 C 208,130 222,158 248,196 C 268,224 290,240 305,241 Z"
      fill="url(#epG1)"
    />
    <path
      d="M 65,242 L 116,242 C 140,242 162,210 185,170 C 208,130 222,158 248,196 C 268,224 290,240 305,241"
      fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/* ── Secondary response: flat 28–30 days, peak day 34 at 120 a.u. (y=30), decline ── */}
    <path
      d="M 305,241 L 322,241 C 335,230 345,120 356,30 C 367,30 384,75 408,120 C 432,165 470,208 545,230 L 545,242 Z"
      fill="url(#epG2)"
    />
    <path
      d="M 305,241 L 322,241 C 335,230 345,120 356,30 C 367,30 384,75 408,120 C 432,165 470,208 545,230"
      fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/* Dotted horizontal reference: 40 a.u. (y=170) from y-axis to primary peak */}
    <line x1="65" y1="170" x2="185" y2="170" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
    {/* Dotted horizontal reference: 120 a.u. (y=30) from y-axis to secondary peak */}
    <line x1="65" y1="30" x2="356" y2="30" stroke="#0EA5E9" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />

    {/* Primary peak annotation — day 14, 40 a.u. */}
    <circle cx="185" cy="170" r="4" fill="#3B82F6" />
    <line x1="185" y1="170" x2="208" y2="148" stroke="#3B82F6" strokeWidth="1" />
    <rect x="186" y="134" width="78" height="16" rx="3" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
    <text x="225" y="144.5" fontSize="8.5" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">
      40 a.u. — day 14
    </text>

    {/* Secondary peak annotation — day 34, 120 a.u. */}
    <circle cx="356" cy="30" r="4" fill="#0EA5E9" />
    <line x1="356" y1="30" x2="390" y2="18" stroke="#0EA5E9" strokeWidth="1" />
    <rect x="391" y="8" width="86" height="16" rx="3" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1" />
    <text x="434" y="18.5" fontSize="8.5" fill="#0369A1" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">
      120 a.u. — day 34
    </text>

    {/* Legend */}
    <rect x="67" y="44" width="130" height="34" rx="5" fill="white" stroke="#E2E8F0" strokeWidth="1" />
    <line x1="76" y1="56" x2="94" y2="56" stroke="#3B82F6" strokeWidth="2.5" />
    <circle cx="85" cy="56" r="2.5" fill="#3B82F6" />
    <text x="98" y="59" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Primary immune response</text>
    <line x1="76" y1="70" x2="94" y2="70" stroke="#0EA5E9" strokeWidth="2.5" />
    <circle cx="85" cy="70" r="2.5" fill="#0EA5E9" />
    <text x="98" y="73" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Secondary immune response</text>
  </svg>
);

/* ─── Page ─────────────────────────────────────────────────────────────────── */
export default function ExamPracticePage() {
  const [, navigate] = useLocation();

  const [answer1, setAnswer1] = useState<string>(() => {
    try { return localStorage.getItem('biomonitor-exam-q1-draft') ?? ''; } catch { return ''; }
  });
  const [answer2, setAnswer2] = useState<string>(() => {
    try { return localStorage.getItem('biomonitor-exam-q2-draft') ?? ''; } catch { return ''; }
  });
  const [submitted, setSubmitted] = useState(false);
  const [improving, setImproving] = useState(false);
  const [showG1, setShowG1] = useState(true);
  const [showG2, setShowG2] = useState(true);
  const [saved1, setSaved1] = useState(false);
  const [saved2, setSaved2] = useState(false);
  const [scores, setScores] = useState<{
    q1: { achieved: boolean[]; total: number };
    q2: { achieved: boolean[]; total: number };
  } | null>(null);

  const wc = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

  const saveDraft = (q: 1 | 2) => {
    try {
      if (q === 1) { localStorage.setItem('biomonitor-exam-q1-draft', answer1); setSaved1(true); setTimeout(() => setSaved1(false), 2200); }
      else { localStorage.setItem('biomonitor-exam-q2-draft', answer2); setSaved2(true); setTimeout(() => setSaved2(false), 2200); }
    } catch {}
  };

  const handleSubmit = () => {
    if (!answer1.trim() && !answer2.trim()) return;
    const t1 = answer1.toLowerCase();
    const t2 = answer2.toLowerCase();
    const q1a = Q1_CRITERIA.map(c => c.check(t1));
    const q1t = Q1_CRITERIA.reduce((s, c, i) => s + (q1a[i] ? c.marks : 0), 0);
    const q2a = Q2_CRITERIA.map(c => c.check(t2));
    const q2t = Q2_CRITERIA.reduce((s, c, i) => s + (q2a[i] ? c.marks : 0), 0);
    setScores({ q1: { achieved: q1a, total: q1t }, q2: { achieved: q2a, total: q2t } });
    setSubmitted(true);
    setImproving(false);
    setTimeout(() => {
      document.getElementById('correction-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  const handleRetry = () => {
    setSubmitted(false); setImproving(false); setScores(null);
    setAnswer1(''); setAnswer2('');
    try { localStorage.removeItem('biomonitor-exam-q1-draft'); localStorage.removeItem('biomonitor-exam-q2-draft'); } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showAnswerAreas = !submitted || improving;
  const totalScore = scores ? Math.round((scores.q1.total + scores.q2.total) * 10) / 10 : 0;
  const totalPct = scores ? Math.round(((scores.q1.total + scores.q2.total) / 6) * 100) : 0;

  const q1Well = scores ? Q1_CRITERIA.filter((_, i) => scores.q1.achieved[i]) : [];
  const q1Miss = scores ? Q1_CRITERIA.filter((_, i) => !scores.q1.achieved[i]) : [];
  const q2Well = scores ? Q2_CRITERIA.filter((_, i) => scores.q2.achieved[i]) : [];
  const q2Miss = scores ? Q2_CRITERIA.filter((_, i) => !scores.q2.achieved[i]) : [];
  const q1VerbOk = scores ? (scores.q1.achieved[0] || scores.q1.achieved[3]) && (scores.q1.achieved[1] || scores.q1.achieved[4]) : false;
  const q2VerbOk = scores ? scores.q2.achieved[0] : false;

  const getRec = () => {
    if (totalScore >= 5) return { text: 'Excellent. You are ready for the next topic.', color: '#059669', bg: '#F0FDF4', border: '#A7F3D0' };
    if (totalScore >= 3) return { text: 'Good progress. Review the missing criteria, include numerical values from the graph, and try again.', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' };
    return { text: 'Review the immunological memory section and re-read the graph before retrying. Focus on including specific values.', color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' };
  };

  const fadeIn = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

  return (
    <DashboardLayout activeSection="exam">
      <div className="pb-20">

        {/* ── HEADER ── */}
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

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">

          {/* ── INTRODUCTION ── */}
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
            {/* Prototype label */}
            <div className="px-5 py-3 bg-amber-50 border-t border-amber-100 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <p className="text-xs font-semibold text-amber-800">
                Prototype AI-assisted correction based on a teacher-defined rubric.
              </p>
            </div>
          </motion.div>

          {/* ── BIOLOGICAL DOCUMENT ── */}
          <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-sky-50 to-blue-50/40 flex flex-wrap items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100">
                <BarChart2 className="h-5 w-5 text-sky-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="text-xs font-bold uppercase tracking-wide text-sky-700">Document 1</span>
                  <Badge variant="outline" className="text-[10px] border-sky-300 text-sky-700 bg-sky-50">
                    Demonstration biological document
                  </Badge>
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
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-8 h-0.5 bg-blue-500 rounded" />
                  Primary immune response
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-8 h-0.5 bg-sky-400 rounded" />
                  Secondary immune response
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-0.5 border-t-2 border-dashed border-red-500" />
                  Antigen injection
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── QUESTION 1 ── */}
          <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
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
              onClick={() => setShowG1(g => !g)}
              className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors border-b border-border/20"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">Understand the Action Verb</span>
              </div>
              <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showG1 ? 'rotate-90' : ''}`} />
            </button>

            <AnimatePresence>
              {showG1 && (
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
          </motion.div>

          {/* ── QUESTION 2 ── */}
          <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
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
              onClick={() => setShowG2(g => !g)}
              className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">Understand the Action Verb</span>
              </div>
              <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showG2 ? 'rotate-90' : ''}`} />
            </button>

            <AnimatePresence>
              {showG2 && (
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
          </motion.div>

          {/* ── ANSWER AREAS ── */}
          <AnimatePresence>
            {showAnswerAreas && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}
                className="space-y-4"
              >
                {/* Answer 1 */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold text-primary">Answer to Question 1</span>
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums">{wc(answer1)} word{wc(answer1) !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="p-4">
                    <Textarea
                      value={answer1}
                      onChange={e => setAnswer1(e.target.value)}
                      placeholder="Write or paste your answer here…"
                      className="min-h-[130px] text-sm resize-none border-border/50 focus:border-primary/50 rounded-xl"
                    />
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <Button size="sm" variant="outline" className="rounded-full text-xs border-primary/30 text-primary hover:bg-primary/5" onClick={() => saveDraft(1)}>
                        <Save className="mr-1.5 h-3 w-3" />{saved1 ? 'Saved ✓' : 'Save Draft'}
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer1('')}>
                        <X className="mr-1.5 h-3 w-3" />Clear Answer
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Answer 2 */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-secondary" />
                      <span className="text-sm font-semibold text-secondary">Answer to Question 2</span>
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums">{wc(answer2)} word{wc(answer2) !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="p-4">
                    <Textarea
                      value={answer2}
                      onChange={e => setAnswer2(e.target.value)}
                      placeholder="Write or paste your answer here…"
                      className="min-h-[110px] text-sm resize-none border-border/50 focus:border-secondary/50 rounded-xl"
                    />
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <Button size="sm" variant="outline" className="rounded-full text-xs border-secondary/30 text-secondary hover:bg-secondary/5" onClick={() => saveDraft(2)}>
                        <Save className="mr-1.5 h-3 w-3" />{saved2 ? 'Saved ✓' : 'Save Draft'}
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer2('')}>
                        <X className="mr-1.5 h-3 w-3" />Clear Answer
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
                  <p className="text-xs text-muted-foreground max-w-sm leading-snug">
                    Answer one or both questions. Numerical values from the graph are required for Question 1.
                  </p>
                  <Button
                    onClick={handleSubmit}
                    disabled={!answer1.trim() && !answer2.trim()}
                    className="rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white shadow-md hover:opacity-90 disabled:opacity-40"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />Submit My Answers
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── CORRECTION RESULTS ── */}
          <AnimatePresence>
            {submitted && !improving && scores && (
              <motion.div
                id="correction-section"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                className="space-y-5"
              >
                {/* Prototype label */}
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-300 bg-amber-50">
                  <Info className="h-4 w-4 text-amber-700 shrink-0" />
                  <p className="text-xs font-semibold text-amber-800">
                    Prototype AI-assisted correction based on a teacher-defined rubric.
                  </p>
                </div>

                {/* Score overview */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                      <Trophy className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-foreground">Your Score</h4>
                      <p className="text-xs text-muted-foreground">Rubric-based demonstration correction</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-border/30">
                    {[
                      { label: 'Question 1', value: `${scores.q1.total} / 4`, color: '#1D4ED8' },
                      { label: 'Question 2', value: `${scores.q2.total} / 2`, color: '#0D9488' },
                      { label: 'Total', value: `${totalScore} / 6`, color: totalPct >= 83 ? '#059669' : totalPct >= 50 ? '#0369A1' : '#B45309' },
                    ].map(s => (
                      <div key={s.label} className="px-4 py-4 text-center">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">{s.label}</p>
                        <p className="font-display text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 pb-4 pt-1">
                    <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted-foreground">
                      <span>Overall</span><span>{totalPct}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${totalPct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Q1 rubric */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                    <span className="text-sm font-bold text-primary">Question 1 Rubric — {scores.q1.total} / 4</span>
                    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Show that</span>
                  </div>
                  <div className="divide-y divide-border/20">
                    {Q1_CRITERIA.map((c, i) => (
                      <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${scores.q1.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                        <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${scores.q1.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                          {scores.q1.achieved[i] ? <CheckCircle2 className="h-3 w-3 text-white" /> : <XCircle className="h-3 w-3 text-muted-foreground" />}
                        </div>
                        <p className="flex-1 text-xs text-foreground/80 leading-snug">{c.text}</p>
                        <span className={`text-xs font-bold shrink-0 tabular-nums ${scores.q1.achieved[i] ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                          {scores.q1.achieved[i] ? `+${c.marks}` : `0 / ${c.marks}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Q2 rubric */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-border/30 flex items-center justify-between">
                    <span className="text-sm font-bold text-secondary">Question 2 Rubric — {scores.q2.total} / 2</span>
                    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Explain</span>
                  </div>
                  <div className="divide-y divide-border/20">
                    {Q2_CRITERIA.map((c, i) => (
                      <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${scores.q2.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                        <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${scores.q2.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                          {scores.q2.achieved[i] ? <CheckCircle2 className="h-3 w-3 text-white" /> : <XCircle className="h-3 w-3 text-muted-foreground" />}
                        </div>
                        <p className="flex-1 text-xs text-foreground/80 leading-snug">{c.text}</p>
                        <span className={`text-xs font-bold shrink-0 tabular-nums ${scores.q2.achieved[i] ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                          {scores.q2.achieved[i] ? `+${c.marks}` : `0 / ${c.marks}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Analysis 2×2 grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* What You Did Well */}
                  <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-emerald-100 bg-emerald-50 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm font-bold text-emerald-800">What You Did Well</span>
                    </div>
                    <div className="p-4">
                      {(q1Well.length + q2Well.length) === 0 ? (
                        <p className="text-xs text-muted-foreground italic">No criteria achieved yet — use the guidance to structure your answer.</p>
                      ) : (
                        <ul className="space-y-2">
                          {[...q1Well, ...q2Well].map(c => (
                            <li key={c.id} className="flex items-start gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                              <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* What Is Missing */}
                  <div className="rounded-2xl border border-red-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-red-100 bg-red-50 flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-bold text-red-700">What Is Missing</span>
                    </div>
                    <div className="p-4">
                      {(q1Miss.length + q2Miss.length) === 0 ? (
                        <p className="text-xs text-emerald-700 font-semibold">All criteria achieved — excellent work!</p>
                      ) : (
                        <ul className="space-y-2">
                          {[...q1Miss, ...q2Miss].map(c => (
                            <li key={c.id} className="flex items-start gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                              <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Document evidence */}
                  <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                      <BarChart2 className="h-4 w-4 text-sky-600" />
                      <span className="text-sm font-bold text-sky-800">Document Evidence</span>
                    </div>
                    <div className="p-4 space-y-2">
                      {[
                        { label: 'Primary latency: 6 days', achieved: scores.q1.achieved[0] },
                        { label: 'Secondary latency: 2 days', achieved: scores.q1.achieved[1] },
                        { label: 'Primary peak: 40 a.u.', achieved: scores.q1.achieved[3] },
                        { label: 'Secondary peak: 120 a.u.', achieved: scores.q1.achieved[4] },
                      ].map(v => (
                        <div key={v.label} className="flex items-center gap-2.5">
                          {v.achieved
                            ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                          <span className={`text-xs leading-snug ${v.achieved ? 'text-emerald-700 font-semibold' : 'text-muted-foreground line-through'}`}>{v.label}</span>
                        </div>
                      ))}
                      {!scores.q1.achieved[0] && !scores.q1.achieved[1] && !scores.q1.achieved[3] && !scores.q1.achieved[4] && (
                        <p className="text-xs text-amber-700 mt-2 leading-snug">
                          Missing numerical evidence: general statements such as "the secondary response is faster" are not sufficient for "Show that" questions.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Verb Check */}
                  <div className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-amber-100 bg-amber-50 flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-bold text-amber-800">Action Verb Check</span>
                    </div>
                    <div className="p-4 space-y-3.5">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {q1VerbOk ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                          <span className="text-xs font-bold text-foreground">Q1 — "Show that"</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-snug ml-5">
                          {q1VerbOk
                            ? 'Numerical values from the graph were used to support the statement. ✓'
                            : '"Show that" requires precise data from the graph. Include: 6 days, 2 days, 40 a.u., 120 a.u. General statements are insufficient.'}
                        </p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {q2VerbOk ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /> : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                          <span className="text-xs font-bold text-foreground">Q2 — "Explain"</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-snug ml-5">
                          {q2VerbOk
                            ? 'The biological cause was identified (memory lymphocytes). ✓'
                            : '"Explain" requires identifying the biological cause. Mention memory lymphocytes formed during the first exposure.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Improved answers */}
                <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                  <div className="px-5 py-3 border-b border-border/30 bg-gradient-to-r from-primary/5 to-secondary/5 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-bold text-foreground">Improved Answers</span>
                    <span className="ml-auto text-xs text-muted-foreground">Model answers based on curriculum criteria</span>
                  </div>
                  <div className="p-5 space-y-5">
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-wide mb-2">Question 1 — Model Answer (4 / 4)</p>
                      <div className="rounded-xl border border-primary/20 bg-primary/3 p-4">
                        <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-line">{Q1_MODEL}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-secondary uppercase tracking-wide mb-2">Question 2 — Model Answer (2 / 2)</p>
                      <div className="rounded-xl border border-secondary/20 bg-secondary/5 p-4">
                        <p className="text-sm text-foreground/85 leading-relaxed">{Q2_MODEL}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendation */}
                {(() => {
                  const rec = getRec();
                  return (
                    <div className="rounded-xl border p-4 flex items-start gap-3" style={{ background: rec.bg, borderColor: rec.border }}>
                      <ArrowRight className="h-4 w-4 shrink-0 mt-0.5" style={{ color: rec.color }} />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide mb-0.5" style={{ color: rec.color }}>Next Recommendation</p>
                        <p className="text-sm font-semibold leading-snug" style={{ color: rec.color }}>{rec.text}</p>
                      </div>
                    </div>
                  );
                })()}

                {/* Navigation buttons */}
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30">
                  <Button
                    size="sm"
                    className="rounded-full text-xs bg-primary text-white hover:opacity-90 gap-1.5"
                    onClick={() => { setImproving(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />Improve My Answer
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs gap-1.5"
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

          {/* ── ALWAYS-VISIBLE BOTTOM NAV (before results) ── */}
          {!submitted && (
            <motion.div {...fadeIn} className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30 pb-4">
              <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/lessons/immunology')}>
                <BookOpen className="h-3.5 w-3.5" />Return to Immunology Lesson
              </Button>
              <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/ai-tutor')}>
                <Brain className="h-3.5 w-3.5" />Ask the AI Tutor
              </Button>
              <Button size="sm" variant="outline" className="rounded-full text-xs gap-1.5" onClick={() => navigate('/')}>
                <Home className="h-3.5 w-3.5" />Back to Home
              </Button>
            </motion.div>
          )}

        </div>
      </div>
    </DashboardLayout>
  );
}
