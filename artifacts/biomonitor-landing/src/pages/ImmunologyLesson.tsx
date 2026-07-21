import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  ArrowLeft, ChevronRight, Clock, BarChart2, BookOpen, PlayCircle,
  BookmarkPlus, CheckCircle2, AlertCircle, Search,
  RefreshCw, ChevronLeft, FileText, Lightbulb, Save, Eye, Info,
  XCircle, RotateCcw, Trophy, X,
  GraduationCap, Award, ListChecks, ArrowRight, Sparkles,
} from 'lucide-react';
import {
  PathwayIllustration, PhagoCellIllustration,
  T4ActivationDiagram, HumoralDiagram, CellMediatedDiagram,
  StageIcon,
  InnateAdaptiveIcon, InflammationIcon, AdaptiveIcon,
  SynapseIcon, AntibodyIcon, CTLAttackIcon,
  PathwayIcon, NeuronIcon,
} from '@/components/immunology/ImmunologyVisuals';

/* ─────────────────── PATHWAY DATA ─────────────────── */

const PATHWAY_STAGES = [
  {
    id: 0, title: 'Pathogen Entry', short: 'Entry',
    color: '#DC2626', bgStyle: { background: '#FEF2F2' }, dotStyle: { background: '#DC2626' },
    explanation: "A pathogen crosses one of the body's natural barriers and enters the internal environment.",
    cells: ['Epithelial cells (barrier)', 'Tissue cells'],
    terms: ['Pathogen', 'Antigen', 'Natural barrier'],
  },
  {
    id: 1, title: 'Inflammation', short: 'Inflam.',
    color: '#EA580C', bgStyle: { background: '#FFF7ED' }, dotStyle: { background: '#EA580C' },
    explanation: 'Injured tissues and immune cells release chemical mediators that cause vasodilation and attract phagocytic cells.',
    cells: ['Mast cells', 'Basophils', 'Damaged tissue cells'],
    terms: ['Inflammation', 'Vasodilation', 'Chemotaxis', 'Chemical mediators'],
  },
  {
    id: 2, title: 'Phagocytosis', short: 'Phago.',
    color: '#1D4ED8', bgStyle: { background: '#EFF6FF' }, dotStyle: { background: '#1D4ED8' },
    explanation: 'A macrophage surrounds, engulfs, and digests the pathogen inside a phagolysosome.',
    cells: ['Macrophage', 'Neutrophil'],
    terms: ['Macrophage', 'Phagosome', 'Lysosome', 'Digestion'],
  },
  {
    id: 3, title: 'Antigen Presentation', short: 'APC',
    color: '#4338CA', bgStyle: { background: '#EEF2FF' }, dotStyle: { background: '#4338CA' },
    explanation: 'The macrophage displays an antigenic peptide associated with MHC-II on its membrane, acting as an antigen-presenting cell.',
    cells: ['Macrophage (APC)', 'Dendritic cells'],
    terms: ['Antigen-presenting cell', 'Antigenic peptide', 'MHC-II'],
  },
  {
    id: 4, title: 'T4 Activation', short: 'T4',
    color: '#0D9488', bgStyle: { background: '#F0FDFA' }, dotStyle: { background: '#0D9488' },
    explanation: 'A specific helper T lymphocyte recognizes the antigen-MHC-II complex through its TCR and becomes activated, releasing interleukins.',
    cells: ['Helper T lymphocyte (CD4+)', 'Activated macrophage (APC)'],
    terms: ['T4 lymphocyte', 'TCR', 'MHC-II', 'Interleukins', 'Clonal expansion'],
  },
  {
    id: 5, title: 'Humoral Response', short: 'Humoral',
    color: '#0369A1', bgStyle: { background: '#F0F9FF' }, dotStyle: { background: '#0369A1' },
    explanation: 'Activated B lymphocytes multiply and differentiate into plasma cells and memory B cells. Plasma cells secrete specific antibodies.',
    cells: ['B lymphocyte', 'Plasma cell', 'Memory B cell'],
    terms: ['B lymphocyte', 'Plasma cell', 'Antibody', 'Memory cell'],
  },
  {
    id: 6, title: 'Cell-Mediated Response', short: 'CTL',
    color: '#7C3AED', bgStyle: { background: '#F5F3FF' }, dotStyle: { background: '#7C3AED' },
    explanation: 'Activated cytotoxic T lymphocytes recognize infected cells presenting antigen with MHC-I and destroy them via perforin and granzymes.',
    cells: ['Cytotoxic T lymphocyte (CD8+)', 'Infected target cell'],
    terms: ['T8 lymphocyte', 'CTL', 'TCR', 'MHC-I', 'Perforin', 'Granzymes', 'Apoptosis'],
  },
  {
    id: 7, title: 'Pathogen Elimination', short: 'Elim.',
    color: '#059669', bgStyle: { background: '#F0FDF4' }, dotStyle: { background: '#059669' },
    explanation: 'Antibodies neutralize free pathogens while cytotoxic T cells eliminate infected cells, clearing the infection.',
    cells: ['Plasma cells', 'Cytotoxic T cells', 'Natural killer cells'],
    terms: ['Neutralization', 'Immune complex', 'Apoptosis'],
  },
  {
    id: 8, title: 'Memory Cells', short: 'Memory',
    color: '#6D28D9', bgStyle: { background: '#F5F3FF' }, dotStyle: { background: '#6D28D9' },
    explanation: 'Memory lymphocytes remain in the body and mount a faster and stronger response during a second exposure to the same antigen.',
    cells: ['Memory B cells', 'Memory T cells'],
    terms: ['Immunological memory', 'Secondary response'],
  },
] as const;

/* ─────────────────── PHAGO STEPS ─────────────────── */

const PHAGO_STEPS = [
  {
    title: 'Adhesion',
    desc: 'The macrophage recognizes and adheres to the surface of the pathogen via specific surface receptors (pattern recognition receptors).',
    detail: 'Toll-like receptors detect pathogen-associated molecular patterns (PAMPs) on the pathogen surface.',
  },
  {
    title: 'Engulfment',
    desc: 'Pseudopods extend around the pathogen, surrounding it completely on all sides.',
    detail: 'The cytoskeleton rearranges to push membrane extensions (pseudopods) around the target.',
  },
  {
    title: 'Phagosome Formation',
    desc: 'The pathogen is enclosed in a membrane-bound vesicle called a phagosome, formed from the cell membrane.',
    detail: 'The phagosome membrane is continuous with the plasma membrane and seals the pathogen inside.',
  },
  {
    title: 'Fusion with Lysosome',
    desc: 'A lysosome fuses with the phagosome to form a phagolysosome, mixing its enzymes with the enclosed pathogen.',
    detail: 'The lysosome contains proteases, lipases, and other hydrolytic enzymes activated at low pH.',
  },
  {
    title: 'Digestion',
    desc: 'Lysosomal enzymes break down the pathogen into small molecular fragments, including antigenic peptides.',
    detail: 'The pH drops inside the phagolysosome, fully activating the hydrolytic enzymes.',
  },
  {
    title: 'Waste Release',
    desc: 'Antigenic fragments are exported to the cell surface for MHC-II presentation. Degraded waste is expelled by exocytosis.',
    detail: 'This step links innate immunity (phagocytosis) to adaptive immunity (antigen presentation).',
  },
];

/* ─────────────────── PHAGO IMAGE STEPS ─────────────────── */

const PHAGO_IMAGE_STEPS = [
  {
    title: 'Recognition and Adhesion',
    explanation: 'The phagocyte recognizes the pathogen through membrane receptors and adheres to its surface.',
    alt: 'Phagocyte recognizing and adhering to a pathogen',
  },
  {
    title: 'Engulfment',
    explanation: 'The phagocyte extends pseudopods around the pathogen and encloses it.',
    alt: 'Phagocyte engulfing a pathogen',
  },
  {
    title: 'Phagosome Formation',
    explanation: 'The pathogen becomes enclosed inside a membrane-bound vesicle called a phagosome.',
    alt: 'Pathogen enclosed inside a phagosome',
  },
  {
    title: 'Fusion with Lysosome',
    explanation: 'The phagosome fuses with a lysosome containing digestive enzymes, forming a phagolysosome.',
    alt: 'Phagosome fusing with a lysosome',
  },
  {
    title: 'Digestion',
    explanation: 'Digestive enzymes break down the pathogen into small, harmless fragments.',
    alt: 'Pathogen undergoing enzymatic digestion',
  },
  {
    title: 'Elimination',
    explanation: 'Undigested residues are expelled from the phagocyte by exocytosis.',
    alt: 'Phagocyte eliminating undigested residues',
  },
] as const;

/* ─────────────────── QUIZ DATA ─────────────────── */

const QUIZ_QUESTIONS = [
  {
    id: 0,
    question: 'Which immune response acts first after a pathogen enters the body?',
    options: ['Humoral response', 'Innate response', 'Secondary response', 'Memory response'],
    correct: 'Innate response',
    explanation: 'The innate immune response acts within minutes to hours. It is non-specific and provides the first line of defence through inflammation and phagocytosis, before the adaptive (specific) immune response develops.',
  },
  {
    id: 1,
    question: 'Which cell can perform phagocytosis and present an antigen?',
    options: ['Red blood cell', 'Macrophage', 'Plasma cell', 'Infected body cell'],
    correct: 'Macrophage',
    explanation: 'The macrophage ingests the pathogen (phagocytosis) and then presents antigenic peptides on MHC-II molecules, making it a key antigen-presenting cell (APC) that bridges innate and specific immunity.',
  },
  {
    id: 2,
    question: 'Which molecule presents an antigenic peptide to a helper T lymphocyte?',
    options: ['Antibody', 'MHC-II', 'Perforin', 'Histamine'],
    correct: 'MHC-II',
    explanation: 'MHC-II (Major Histocompatibility Complex class II) is found on antigen-presenting cells. It binds antigenic peptides derived from phagocytosed pathogens and presents them to the TCR of helper T4 lymphocytes.',
  },
  {
    id: 3,
    question: 'Which cells produce antibodies?',
    options: ['Plasma cells', 'Macrophages', 'Cytotoxic T lymphocytes', 'Red blood cells'],
    correct: 'Plasma cells',
    explanation: 'Plasma cells are B lymphocytes that have differentiated after activation. They are specialized secretory cells that produce large quantities of specific antibodies directed against a particular antigen.',
  },
  {
    id: 4,
    question: 'How do cytotoxic T lymphocytes destroy infected cells?',
    options: [
      'By producing antibodies',
      'By releasing perforin and granzymes',
      'By producing red blood cells',
      'By performing only phagocytosis',
    ],
    correct: 'By releasing perforin and granzymes',
    explanation: 'Cytotoxic T8 lymphocytes release perforin, which forms pores in the target cell membrane, and granzymes, which enter through these pores and trigger apoptosis (programmed cell death) of the infected cell.',
  },
  {
    id: 5,
    question: 'Why is the secondary immune response faster?',
    options: [
      'Because the pathogen is weaker',
      'Because memory cells are already present',
      'Because inflammation does not occur',
      'Because antibodies are non-specific',
    ],
    correct: 'Because memory cells are already present',
    explanation: 'Memory B and T lymphocytes formed during the primary response persist in the body. Upon re-exposure to the same antigen, they rapidly proliferate and differentiate, producing a faster and more intense immune response.',
  },
];

/* ─────────────────── ANTIBODY GRAPH ─────────────────── */

const AntibodyGraph = () => (
  <svg viewBox="0 0 560 260" className="w-full h-auto" aria-label="Antibody concentration over time">
    <defs>
      <linearGradient id="abGrad1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.02" />
      </linearGradient>
      <linearGradient id="abGrad2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
      </linearGradient>
      <marker id="abArr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 Z" fill="#64748B" />
      </marker>
    </defs>
    {[185, 130, 75, 20].map(y => (
      <line key={y} x1="60" y1={y} x2="540" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 3" />
    ))}
    {[{ y: 190, label: '25' }, { y: 135, label: '50' }, { y: 80, label: '75' }, { y: 25, label: '100' }].map(({ y, label }) => (
      <text key={label} x="52" y={y + 4} fontSize="9" fill="#94A3B8" textAnchor="end" fontFamily="DM Sans, sans-serif">{label}</text>
    ))}
    <text x="14" y="140" fontSize="9" fill="#64748B" fontFamily="DM Sans, sans-serif" transform="rotate(-90,14,140)" textAnchor="middle">Antibody concentration (relative units)</text>
    <line x1="60" y1="240" x2="545" y2="240" stroke="#CBD5E1" strokeWidth="1.5" markerEnd="url(#abArr)" />
    <line x1="60" y1="10" x2="60" y2="245" stroke="#CBD5E1" strokeWidth="1.5" />
    {[0, 2, 4, 6, 8, 10, 12, 14].map(w => {
      const x = 60 + w * 34.3;
      return (
        <g key={w}>
          <line x1={x} y1="238" x2={x} y2="244" stroke="#CBD5E1" strokeWidth="1" />
          <text x={x} y="253" fontSize="8.5" fill="#94A3B8" textAnchor="middle" fontFamily="DM Sans, sans-serif">{w}</text>
        </g>
      );
    })}
    <text x="300" y="265" fontSize="9" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Time (weeks)</text>
    <path d="M 60,240 L 129,240 C 140,240 154,224 168,208 C 181,193 190,170 197,162 C 208,153 218,172 232,190 C 250,212 285,232 334,238 Z" fill="url(#abGrad1)" />
    <path d="M 60,240 L 129,240 C 140,240 154,224 168,208 C 181,193 190,170 197,162 C 208,153 218,172 232,190 C 250,212 285,232 334,238" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 334,238 L 403,238 C 408,238 413,220 420,194 C 427,168 436,116 448,84 C 457,60 466,45 471,46 C 490,56 518,104 540,158 L 540,240 Z" fill="url(#abGrad2)" />
    <path d="M 334,238 L 403,238 C 408,238 413,220 420,194 C 427,168 436,116 448,84 C 457,60 466,45 471,46 C 490,56 518,104 540,158" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="129" y1="30" x2="129" y2="240" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="5 3" />
    <circle cx="129" cy="240" r="3.5" fill="#EF4444" />
    <rect x="92" y="22" width="74" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="129" y="33" fontSize="8" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">1st antigen exposure</text>
    <line x1="403" y1="30" x2="403" y2="240" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="5 3" />
    <circle cx="403" cy="240" r="3.5" fill="#EF4444" />
    <rect x="366" y="22" width="74" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="403" y="33" fontSize="8" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">2nd antigen exposure</text>
    <circle cx="197" cy="162" r="4" fill="#3B82F6" />
    <line x1="197" y1="162" x2="220" y2="138" stroke="#3B82F6" strokeWidth="1" />
    <rect x="200" y="126" width="68" height="14" rx="3" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
    <text x="234" y="136" fontSize="8" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif">Primary peak ~35</text>
    <circle cx="471" cy="46" r="4" fill="#0EA5E9" />
    <line x1="471" y1="46" x2="494" y2="34" stroke="#0EA5E9" strokeWidth="1" />
    <rect x="475" y="24" width="68" height="14" rx="3" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1" />
    <text x="509" y="34" fontSize="8" fill="#0369A1" textAnchor="middle" fontFamily="DM Sans, sans-serif">Secondary ~90</text>
    <rect x="62" y="14" width="120" height="30" rx="5" fill="white" stroke="#E2E8F0" strokeWidth="1" />
    <line x1="70" y1="24" x2="88" y2="24" stroke="#3B82F6" strokeWidth="2.5" />
    <circle cx="79" cy="24" r="2.5" fill="#3B82F6" />
    <text x="92" y="27" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Primary response</text>
    <line x1="70" y1="36" x2="88" y2="36" stroke="#0EA5E9" strokeWidth="2.5" />
    <circle cx="79" cy="36" r="2.5" fill="#0EA5E9" />
    <text x="92" y="39" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Secondary response</text>
  </svg>
);

/* ─────────────────── EXAM PRACTICE GRAPH ─────────────────── */

const ExamPracticeGraph = () => (
  <svg viewBox="0 0 580 290" className="w-full h-auto" aria-label="Primary and secondary immune response — antibody concentration over time in days">
    <defs>
      <linearGradient id="epGrad1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.02" />
      </linearGradient>
      <linearGradient id="epGrad2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.02" />
      </linearGradient>
      <marker id="epArr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 Z" fill="#64748B" />
      </marker>
    </defs>

    {/* Grid lines at 30 / 60 / 90 / 120 a.u. */}
    {[{ y: 187, label: '30' }, { y: 135, label: '60' }, { y: 82, label: '90' }, { y: 30, label: '120' }].map(({ y, label }) => (
      <g key={label}>
        <line x1="65" y1={y} x2="545" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 3" />
        <text x="57" y={y + 4} fontSize="9" fill="#94A3B8" textAnchor="end" fontFamily="DM Sans, sans-serif">{label}</text>
      </g>
    ))}

    {/* Axes */}
    <line x1="65" y1="10" x2="65" y2="245" stroke="#CBD5E1" strokeWidth="1.5" />
    <line x1="65" y1="240" x2="548" y2="240" stroke="#CBD5E1" strokeWidth="1.5" markerEnd="url(#epArr)" />

    {/* Y axis label */}
    <text x="13" y="140" fontSize="9" fill="#64748B" fontFamily="DM Sans, sans-serif" transform="rotate(-90,13,140)" textAnchor="middle">Antibody concentration (a.u.)</text>

    {/* X axis ticks & labels */}
    {[0, 7, 14, 21, 28, 35, 42, 49, 56].map(day => {
      const x = 65 + day * (480 / 56);
      return (
        <g key={day}>
          <line x1={x} y1="238" x2={x} y2="244" stroke="#CBD5E1" strokeWidth="1" />
          <text x={x} y="255" fontSize="8.5" fill="#94A3B8" textAnchor="middle" fontFamily="DM Sans, sans-serif">{day}</text>
        </g>
      );
    })}
    <text x="305" y="270" fontSize="9" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Time (days)</text>

    {/* 1st antigen injection — day 0 */}
    <line x1="65" y1="30" x2="65" y2="240" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 3" />
    <circle cx="65" cy="240" r="4" fill="#EF4444" />
    <rect x="24" y="20" width="82" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="65" y="31" fontSize="8" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">1st injection (day 0)</text>

    {/* 2nd antigen injection — day 28 (x = 65 + 28*(480/56) = 65+240 = 305) */}
    <line x1="305" y1="30" x2="305" y2="240" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 3" />
    <circle cx="305" cy="240" r="4" fill="#EF4444" />
    <rect x="261" y="20" width="88" height="16" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
    <text x="305" y="31" fontSize="8" fill="#DC2626" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="600">2nd injection (day 28)</text>

    {/* Primary response fill */}
    <path
      d="M 65,240 C 80,240 100,236 112,228 C 135,210 162,192 185,188 C 210,188 230,210 248,228 C 268,237 288,239 305,239 Z"
      fill="url(#epGrad1)"
    />
    {/* Primary response curve */}
    <path
      d="M 65,240 C 80,240 100,236 112,228 C 135,210 162,192 185,188 C 210,188 230,210 248,228 C 268,237 288,239 305,239"
      fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/* Secondary response fill */}
    <path
      d="M 305,239 C 315,230 325,185 340,120 C 352,70 360,48 365,47 C 375,46 398,90 425,135 C 452,178 470,205 545,228 L 545,240 Z"
      fill="url(#epGrad2)"
    />
    {/* Secondary response curve */}
    <path
      d="M 305,239 C 315,230 325,185 340,120 C 352,70 360,48 365,47 C 375,46 398,90 425,135 C 452,178 470,205 545,228"
      fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    />

    {/* Primary peak annotation (~30 a.u. at day 14, x=185, y=188) */}
    <circle cx="185" cy="188" r="4" fill="#3B82F6" />
    <line x1="185" y1="188" x2="208" y2="165" stroke="#3B82F6" strokeWidth="1" />
    <rect x="188" y="152" width="78" height="14" rx="3" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
    <text x="227" y="162" fontSize="8" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif">Primary peak ~30 a.u.</text>

    {/* Secondary peak annotation (~110 a.u. at day 35, x=65+35*(480/56)=65+300=365, y≈47) */}
    <circle cx="365" cy="47" r="4" fill="#0EA5E9" />
    <line x1="365" y1="47" x2="392" y2="35" stroke="#0EA5E9" strokeWidth="1" />
    <rect x="393" y="25" width="88" height="14" rx="3" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1" />
    <text x="437" y="35" fontSize="8" fill="#0369A1" textAnchor="middle" fontFamily="DM Sans, sans-serif">Secondary peak ~110 a.u.</text>

    {/* Legend */}
    <rect x="67" y="13" width="130" height="32" rx="5" fill="white" stroke="#E2E8F0" strokeWidth="1" />
    <line x1="76" y1="24" x2="94" y2="24" stroke="#3B82F6" strokeWidth="2.5" />
    <circle cx="85" cy="24" r="2.5" fill="#3B82F6" />
    <text x="98" y="27" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Primary response</text>
    <line x1="76" y1="37" x2="94" y2="37" stroke="#0EA5E9" strokeWidth="2.5" />
    <circle cx="85" cy="37" r="2.5" fill="#0EA5E9" />
    <text x="98" y="40" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">Secondary response</text>
  </svg>
);

/* ─────────────────── PHAGO SVG ─────────────────── */

const PhagoCellSVG = ({ step }: { step: number }) => {
  const svgs = [
    /* 0 – Adhesion */
    <svg key={0} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <ellipse cx="75" cy="55" rx="48" ry="38" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="72" cy="53" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      {[0,1,2,3,4,5,6,7].map(i => {
        const a = (i / 8) * Math.PI * 2;
        const rx = 48, ry = 38;
        const nx = Math.cos(a), ny = Math.sin(a);
        const sc = Math.sqrt((nx*nx)/(rx*rx) + (ny*ny)/(ry*ry));
        return <line key={i} x1={75 + nx/sc} y1={55 + ny/sc} x2={75 + (nx/sc)*1.22} y2={55 + (ny/sc)*1.22} stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx="24" cy="55" r="14" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
      {[45,90,135,180,225,270,315,0].map(deg => {
        const r = deg * Math.PI / 180;
        return <line key={deg} x1={24+Math.cos(r)*14} y1={55+Math.sin(r)*14} x2={24+Math.cos(r)*18} y2={55+Math.sin(r)*18} stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />;
      })}
      <line x1="38" y1="55" x2="27" y2="55" stroke="#DC2626" strokeWidth="2" strokeDasharray="2 1.5" />
      <text x="72" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Macrophage approaching pathogen</text>
    </svg>,

    /* 1 – Engulfment */
    <svg key={1} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <ellipse cx="68" cy="55" rx="48" ry="38" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="68" cy="53" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <path d="M 24,45 C 10,35 8,20 20,18 Q 30,17 38,28 Q 45,36 50,44" stroke="#2D6FBF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M 24,65 C 10,75 8,90 20,92 Q 30,93 38,82 Q 45,74 50,66" stroke="#2D6FBF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="55" r="13" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.8" />
      {[0,60,120,180,240,300].map(deg => {
        const r = deg * Math.PI / 180;
        return <line key={deg} x1={22+Math.cos(r)*13} y1={55+Math.sin(r)*13} x2={22+Math.cos(r)*17} y2={55+Math.sin(r)*17} stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />;
      })}
      <text x="68" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Pseudopods extending around pathogen</text>
    </svg>,

    /* 2 – Phagosome */
    <svg key={2} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <ellipse cx="68" cy="55" rx="48" ry="38" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="65" cy="52" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="35" cy="55" r="16" fill="#FEE2E2" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="35" cy="55" r="10" fill="#FECACA" stroke="#EF4444" strokeWidth="1.5" />
      {[0,60,120,180,240,300].map(deg => {
        const r = deg * Math.PI / 180;
        return <line key={deg} x1={35+Math.cos(r)*10} y1={55+Math.sin(r)*10} x2={35+Math.cos(r)*13} y2={55+Math.sin(r)*13} stroke="#EF4444" strokeWidth="1" strokeLinecap="round" />;
      })}
      <text x="35" y="76" fontSize="7" fill="#1D4ED8" textAnchor="middle" fontFamily="DM Sans, sans-serif">Phagosome</text>
      <text x="68" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Pathogen enclosed in vesicle</text>
    </svg>,

    /* 3 – Lysosome fusion */
    <svg key={3} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <defs><marker id="phArr3" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0,0 L0,5 L5,2.5 Z" fill="#D97706"/></marker></defs>
      <ellipse cx="68" cy="55" rx="48" ry="38" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="65" cy="52" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="40" cy="58" r="16" fill="#FEE2E2" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="40" cy="58" r="10" fill="#FECACA" />
      <circle cx="58" cy="42" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <text x="58" y="46" fontSize="7" fill="#92400E" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">Ly</text>
      <path d="M 50,48 Q 46,53 43,55" stroke="#D97706" strokeWidth="2" strokeLinecap="round" fill="none" markerEnd="url(#phArr3)" />
      <text x="68" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Lysosome fuses with phagosome</text>
    </svg>,

    /* 4 – Digestion */
    <svg key={4} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <ellipse cx="68" cy="55" rx="48" ry="38" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="65" cy="52" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="40" cy="55" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      {[[36,50],[44,50],[38,58],[46,58],[34,55],[48,54],[40,52]].map(([x,y],i) => (
        <ellipse key={i} cx={x} cy={y} rx="3.5" ry="2.5" fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.8" transform={`rotate(${i*25},${x},${y})`} />
      ))}
      <text x="40" y="78" fontSize="7" fill="#92400E" textAnchor="middle" fontFamily="DM Sans, sans-serif">Digestion</text>
      <text x="68" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Enzymes break down the pathogen</text>
    </svg>,

    /* 5 – Waste release */
    <svg key={5} viewBox="0 0 130 100" fill="none" className="w-full h-auto">
      <ellipse cx="68" cy="56" rx="48" ry="36" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" />
      <circle cx="65" cy="54" r="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.2" />
      <circle cx="45" cy="58" r="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
      {[[39,55],[48,54],[43,62],[50,62]].map(([x,y],i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.5" ry="1.8" fill="#86EFAC" stroke="#059669" strokeWidth="0.8" />
      ))}
      {[[20,36],[16,52],[14,66]].map(([x,y],i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="4" ry="3" fill="#FCA5A5" stroke="#EF4444" strokeWidth="0.8" />
          <path d={`M ${x+12},${55} L ${x+4},${y}`} stroke="#64748B" strokeWidth="1" strokeDasharray="2 1.5" />
        </g>
      ))}
      <rect x="80" y="40" width="28" height="14" rx="3" fill="#BBF7D0" stroke="#059669" strokeWidth="1.2" />
      <text x="94" y="50" fontSize="6.5" fill="#065F46" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700">MHC-II</text>
      <text x="68" y="92" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="DM Sans, sans-serif">Peptides presented on MHC-II</text>
    </svg>,
  ];
  return svgs[step] ?? svgs[0];
};

/* ─────────────────── QUIZ COMPONENT ─────────────────── */

const QuizSection = ({ onContinue }: { onContinue?: () => void }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const score = submitted
    ? QUIZ_QUESTIONS.filter(q => answers[q.id] === q.correct).length
    : 0;

  const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  const mistakes = QUIZ_QUESTIONS.filter(q => answers[q.id] !== q.correct);

  const getScoreMeta = () => {
    if (pct === 100) return { label: 'Perfect score!', color: '#059669', bg: '#F0FDF4', border: '#A7F3D0' };
    if (pct >= 67) return { label: 'Good work', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' };
    return { label: 'Keep studying', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' };
  };

  const getPerformanceMessage = () => {
    if (score >= 5) return 'Excellent work. You understand the main immune-response mechanisms.';
    if (score >= 3) return 'Good progress. Review the mechanisms you answered incorrectly.';
    return 'Review the visual lesson before continuing to official exam practice.';
  };

  const getPerformanceMeta = () => {
    if (score >= 5) return { color: '#059669', bg: '#F0FDF4', border: '#A7F3D0', icon: '🎯' };
    if (score >= 3) return { color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD', icon: '📖' };
    return { color: '#B45309', bg: '#FFFBEB', border: '#FDE68A', icon: '🔍' };
  };

  const meta = getScoreMeta();

  const handleSelect = (qid: number, option: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qid]: option }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < QUIZ_QUESTIONS.length) return;
    setSubmitted(true);
    setShowBanner(true);
    setReviewMode(false);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowBanner(false);
    setReviewMode(false);
  };

  const questionsToShow = reviewMode
    ? QUIZ_QUESTIONS.filter(q => answers[q.id] !== q.correct)
    : QUIZ_QUESTIONS;

  return (
    <div id="quiz-section-card" className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
          <div className="h-5 w-5"><NeuronIcon /></div>
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-foreground">Quick Knowledge Check</h3>
          <p className="text-xs text-muted-foreground">6 questions · Immunology · Grade 12</p>
        </div>
        {!submitted && (
          <div className="ml-auto text-xs font-semibold text-muted-foreground">
            {Object.keys(answers).length}/{QUIZ_QUESTIONS.length} answered
          </div>
        )}
      </div>

      {/* Score banner */}
      <AnimatePresence>
        {submitted && showBanner && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="px-5 py-5 border-b border-border/30 relative" style={{ background: meta.bg }}>
              <button
                onClick={() => setShowBanner(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg text-muted-foreground hover:bg-black/8 hover:text-foreground transition-colors"
                aria-label="Dismiss results"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Trophy / score */}
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-md shrink-0" style={{ background: meta.color }}>
                    <Trophy className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold" style={{ color: meta.color }}>
                      {score}/{QUIZ_QUESTIONS.length}
                    </p>
                    <p className="text-sm font-semibold" style={{ color: meta.color }}>{meta.label}</p>
                  </div>
                </div>

                {/* Score bar */}
                <div className="flex-1 w-full">
                  <div className="flex justify-between text-xs font-semibold mb-1.5" style={{ color: meta.color }}>
                    <span>Score</span><span>{pct}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/60 border overflow-hidden" style={{ borderColor: meta.border }}>
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      style={{ background: meta.color }}
                    />
                  </div>
                  {/* Correct / incorrect counts */}
                  <div className="flex gap-4 mt-2">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-xs font-semibold text-emerald-700">{score} correct</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <XCircle className="h-3.5 w-3.5 text-red-500" />
                      <span className="text-xs font-semibold text-red-600">{QUIZ_QUESTIONS.length - score} incorrect</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  {mistakes.length > 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full text-xs"
                      style={{ borderColor: meta.color + '60', color: meta.color }}
                      onClick={() => setReviewMode(r => !r)}
                    >
                      <Eye className="mr-1.5 h-3.5 w-3.5" />
                      {reviewMode ? 'Show All' : `Review Mistakes (${mistakes.length})`}
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs border-border text-muted-foreground"
                    onClick={handleReset}
                  >
                    <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Retake
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Questions */}
      <div className="divide-y divide-border/30">
        {questionsToShow.map((q, displayIdx) => {
          const userAnswer = answers[q.id];
          const isCorrect = userAnswer === q.correct;
          const isWrong = submitted && userAnswer && !isCorrect;

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: displayIdx * 0.05 }}
              className="px-5 py-5"
            >
              {/* Question header */}
              <div className="flex items-start gap-3 mb-3">
                <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shrink-0 mt-0.5 ${
                  !submitted ? 'bg-primary/10 text-primary' :
                  isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                }`}>
                  {submitted
                    ? isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />
                    : q.id + 1
                  }
                </div>
                <p className="text-sm font-semibold text-foreground leading-snug">{q.question}</p>
              </div>

              {/* Options grid */}
              <div className="grid sm:grid-cols-2 gap-2 ml-10">
                {q.options.map(option => {
                  const selected = userAnswer === option;
                  const isThisCorrect = option === q.correct;

                  let optionClass = 'border border-border/50 bg-muted/30 text-foreground/80 hover:border-primary/40 hover:bg-primary/5';
                  if (submitted) {
                    if (isThisCorrect) {
                      optionClass = 'border-2 border-emerald-500 bg-emerald-50 text-emerald-800';
                    } else if (selected && !isThisCorrect) {
                      optionClass = 'border-2 border-red-400 bg-red-50 text-red-800';
                    } else {
                      optionClass = 'border border-border/30 bg-white/60 text-foreground/50';
                    }
                  } else if (selected) {
                    optionClass = 'border-2 border-primary bg-primary/8 text-primary font-semibold';
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleSelect(q.id, option)}
                      disabled={submitted}
                      className={`flex items-center gap-2.5 text-left px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer disabled:cursor-default ${optionClass}`}
                    >
                      {/* Indicator dot */}
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-colors ${
                        submitted && isThisCorrect ? 'border-emerald-500 bg-emerald-500 text-white' :
                        submitted && selected && !isThisCorrect ? 'border-red-400 bg-red-400 text-white' :
                        !submitted && selected ? 'border-primary bg-primary text-white' :
                        'border-border bg-white'
                      }`}>
                        {submitted && isThisCorrect && <CheckCircle2 className="h-2.5 w-2.5" />}
                        {submitted && selected && !isThisCorrect && <XCircle className="h-2.5 w-2.5" />}
                      </div>
                      <span className="leading-snug">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation (shown after submit) */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="overflow-hidden"
                  >
                    <div className={`ml-10 mt-3 rounded-xl p-3 flex items-start gap-2.5 ${
                      isCorrect
                        ? 'bg-emerald-50 border border-emerald-200'
                        : 'bg-amber-50 border border-amber-200'
                    }`}>
                      <Info className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${isCorrect ? 'text-emerald-600' : 'text-amber-600'}`} />
                      <div>
                        {isWrong && (
                          <p className="text-xs font-bold text-red-700 mb-1">
                            Your answer: <span className="italic">{userAnswer}</span>
                          </p>
                        )}
                        <p className="text-xs leading-relaxed text-foreground/80">{q.explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Submit button */}
      {!submitted && (
        <div className="px-5 pb-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <p className="text-xs text-muted-foreground">
              {Object.keys(answers).length < QUIZ_QUESTIONS.length
                ? `Answer all ${QUIZ_QUESTIONS.length} questions to submit`
                : 'All questions answered — ready to submit'}
            </p>
            <Button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < QUIZ_QUESTIONS.length}
              className="rounded-full px-6 bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-md hover:opacity-90 disabled:opacity-40"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Submit Answers
            </Button>
          </div>
        </div>
      )}

      {/* ── DETAILED RESULTS PANEL ── */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border-t-2 border-border/40"
          >
            {/* Performance message */}
            {(() => {
              const pm = getPerformanceMeta();
              return (
                <div className="px-5 py-4 flex items-start gap-3" style={{ background: pm.bg, borderBottom: `1px solid ${pm.border}` }}>
                  <span className="text-2xl leading-none shrink-0 mt-0.5">{pm.icon}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide mb-0.5" style={{ color: pm.color }}>Performance Feedback</p>
                    <p className="text-sm font-semibold leading-snug" style={{ color: pm.color }}>{getPerformanceMessage()}</p>
                  </div>
                </div>
              );
            })()}

            {/* Score stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border/30 border-b border-border/30">
              {[
                { label: 'Score', value: `${score} / ${QUIZ_QUESTIONS.length}`, accent: getScoreMeta().color },
                { label: 'Percentage', value: `${pct}%`, accent: getScoreMeta().color },
                { label: 'Correct', value: String(score), accent: '#059669' },
                { label: 'Incorrect', value: String(QUIZ_QUESTIONS.length - score), accent: '#DC2626' },
              ].map(stat => (
                <div key={stat.label} className="px-4 py-3 text-center bg-white">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">{stat.label}</p>
                  <p className="font-display text-2xl font-bold" style={{ color: stat.accent }}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Per-question correct answers & explanations */}
            <div className="px-5 pt-5 pb-3">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
                <ListChecks className="h-3.5 w-3.5" /> Correct Answers &amp; Explanations
              </p>
              <div className="space-y-3">
                {QUIZ_QUESTIONS.map((q, i) => {
                  const isCorrect = answers[q.id] === q.correct;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border overflow-hidden ${isCorrect ? 'border-emerald-200' : 'border-red-200'}`}
                    >
                      <div className={`px-4 py-2.5 flex items-start gap-2.5 ${isCorrect ? 'bg-emerald-50' : 'bg-red-50'}`}>
                        <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white mt-0.5 ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`}>
                          {isCorrect
                            ? <CheckCircle2 className="h-3 w-3" />
                            : <XCircle className="h-3 w-3" />}
                        </div>
                        <p className="text-xs font-semibold text-foreground/90 leading-snug flex-1">
                          <span className={`font-bold mr-1 ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>Q{i + 1}.</span>
                          {q.question}
                        </p>
                      </div>
                      <div className="bg-white px-4 py-3 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">Correct answer:</span>
                          <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">{q.correct}</span>
                        </div>
                        {!isCorrect && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wide text-red-600">Your answer:</span>
                            <span className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-lg">{answers[q.id]}</span>
                          </div>
                        )}
                        <p className="text-xs text-foreground/75 leading-relaxed pt-0.5">{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action buttons */}
            <div className="px-5 py-4 bg-muted/20 border-t border-border/30 flex flex-wrap gap-2.5 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {mistakes.length > 0 && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full text-xs"
                    onClick={() => {
                      setReviewMode(r => !r);
                      setShowBanner(true);
                      // scroll to top of quiz card
                      const el = document.getElementById('quiz-section-card');
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                  >
                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                    {reviewMode ? 'Show All Questions' : `Review Mistakes (${mistakes.length})`}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full text-xs border-border text-muted-foreground"
                  onClick={handleReset}
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Retry Quiz
                </Button>
              </div>
              <Button
                size="sm"
                className="rounded-full text-xs bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-sm hover:opacity-90"
                onClick={onContinue}
              >
                Continue to Exam Practice <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─────────────────── EXAM PRACTICE CRITERIA & COMPONENT ─────────────────── */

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
    text: 'Uses both latency values to show the secondary response is faster',
    check: t => /\b6\b/.test(t) && /\b2\b/.test(t) && /faster|shorter|less|quicker|more rapid/.test(t),
  },
  {
    id: 3, marks: 0.5,
    text: 'Indicates maximum antibody concentration during the primary response (40 a.u.)',
    check: t => /\b40\b/.test(t) && /primary|first|peak|maximum|concentration|a\.u/.test(t),
  },
  {
    id: 4, marks: 0.5,
    text: 'Indicates maximum antibody concentration during the secondary response (120 a.u.)',
    check: t => /\b120\b/.test(t) && /secondary|second|peak|maximum|concentration|a\.u/.test(t),
  },
  {
    id: 5, marks: 1.0,
    text: 'Uses both concentration values to show the secondary response is more amplified',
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

const Q1_MODEL_ANSWER = `The latency period of the primary immune response is 6 days, whereas that of the secondary immune response is 2 days. Therefore, the secondary immune response is faster than the primary immune response. In addition, the maximum antibody concentration reaches 40 a.u. during the primary immune response and 120 a.u. during the secondary immune response. Therefore, the secondary immune response is more amplified than the primary immune response.`;

const Q2_MODEL_ANSWER = `The secondary immune response is faster and more amplified because specific memory lymphocytes were formed during the first exposure to the antigen. During the second exposure, these memory lymphocytes rapidly multiply and differentiate into effector cells, resulting in faster and greater antibody production.`;

const ExamPracticeQuestions = () => {
  const [answer1, setAnswer1] = useState<string>(() => {
    try { return localStorage.getItem('biomonitor-exam-q1-draft') ?? ''; } catch { return ''; }
  });
  const [answer2, setAnswer2] = useState<string>(() => {
    try { return localStorage.getItem('biomonitor-exam-q2-draft') ?? ''; } catch { return ''; }
  });
  const [submitted, setSubmitted] = useState(false);
  const [improving, setImproving] = useState(false);
  const [showGuidance1, setShowGuidance1] = useState(true);
  const [showGuidance2, setShowGuidance2] = useState(true);
  const [savedNotice1, setSavedNotice1] = useState(false);
  const [savedNotice2, setSavedNotice2] = useState(false);
  const [scores, setScores] = useState<{
    q1: { achieved: boolean[]; total: number };
    q2: { achieved: boolean[]; total: number };
  } | null>(null);

  const wc = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

  const saveDraft = (q: 1 | 2) => {
    try {
      if (q === 1) {
        localStorage.setItem('biomonitor-exam-q1-draft', answer1);
        setSavedNotice1(true);
        setTimeout(() => setSavedNotice1(false), 2200);
      } else {
        localStorage.setItem('biomonitor-exam-q2-draft', answer2);
        setSavedNotice2(true);
        setTimeout(() => setSavedNotice2(false), 2200);
      }
    } catch {}
  };

  const handleSubmit = () => {
    if (!answer1.trim() && !answer2.trim()) return;
    const t1 = answer1.toLowerCase();
    const t2 = answer2.toLowerCase();
    const q1achieved = Q1_CRITERIA.map(c => c.check(t1));
    const q1total = Q1_CRITERIA.reduce((sum, c, i) => sum + (q1achieved[i] ? c.marks : 0), 0);
    const q2achieved = Q2_CRITERIA.map(c => c.check(t2));
    const q2total = Q2_CRITERIA.reduce((sum, c, i) => sum + (q2achieved[i] ? c.marks : 0), 0);
    setScores({ q1: { achieved: q1achieved, total: q1total }, q2: { achieved: q2achieved, total: q2total } });
    setSubmitted(true);
    setImproving(false);
  };

  const handleImprove = () => setImproving(true);

  const handleNewAttempt = () => {
    setSubmitted(false);
    setImproving(false);
    setScores(null);
    setAnswer1('');
    setAnswer2('');
    try {
      localStorage.removeItem('biomonitor-exam-q1-draft');
      localStorage.removeItem('biomonitor-exam-q2-draft');
    } catch {}
  };

  const showAnswerAreas = !submitted || improving;
  const totalScore = scores ? Math.round((scores.q1.total + scores.q2.total) * 10) / 10 : 0;
  const totalPct = scores ? Math.round(((scores.q1.total + scores.q2.total) / 6) * 100) : 0;

  const q1WellItems = scores ? Q1_CRITERIA.filter((_, i) => scores.q1.achieved[i]) : [];
  const q1MissingItems = scores ? Q1_CRITERIA.filter((_, i) => !scores.q1.achieved[i]) : [];
  const q2WellItems = scores ? Q2_CRITERIA.filter((_, i) => scores.q2.achieved[i]) : [];
  const q2MissingItems = scores ? Q2_CRITERIA.filter((_, i) => !scores.q2.achieved[i]) : [];

  const q1ActionVerbOk = scores
    ? (scores.q1.achieved[0] || scores.q1.achieved[3]) && (scores.q1.achieved[1] || scores.q1.achieved[4])
    : false;
  const q2ActionVerbOk = scores ? scores.q2.achieved[0] : false;

  const getRecommendation = () => {
    if (totalScore >= 5) return { text: 'Excellent performance. You are ready to move to the next lesson topic.', color: '#059669', bg: '#F0FDF4', border: '#A7F3D0' };
    if (totalScore >= 3) return { text: 'Good progress. Review the missing criteria, focus on using numerical values from the graph, and try again.', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' };
    return { text: 'Review the sections on immunological memory and the graph before retrying. Focus on including specific values from the document in your answer.', color: '#B45309', bg: '#FFFBEB', border: '#FDE68A' };
  };

  return (
    <div className="space-y-5 mt-6">

      {/* ── Q1 Card ── */}
      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex flex-wrap items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 mt-0.5">
            <span className="text-xs font-bold text-primary">Q1</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Action verb: Show that</span>
              <span className="text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">4 marks · 5 min</span>
            </div>
            <p className="text-sm font-semibold text-foreground leading-snug">Show, by referring to the graph, that the secondary immune response is faster and more amplified than the primary immune response.</p>
          </div>
        </div>
        {/* Q1 Guidance toggle */}
        <button
          onClick={() => setShowGuidance1(g => !g)}
          className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors border-b border-border/20"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
            <span className="text-xs font-semibold text-amber-700">Understand the Question</span>
          </div>
          <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showGuidance1 ? 'rotate-90' : ''}`} />
        </button>
        <AnimatePresence>
          {showGuidance1 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
              <div className="px-5 py-4 bg-amber-50/60 border-b border-amber-100/60">
                <p className="text-xs text-amber-900 leading-relaxed mb-3 italic">
                  To show that a statement is correct, extract precise evidence from the document and use it to support each part of the statement.
                </p>
                <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-2.5">Expected answer structure</p>
                <ol className="space-y-1.5">
                  {[
                    'Indicate the latency period of the primary immune response.',
                    'Indicate the latency period of the secondary immune response.',
                    'Use both values to show that the secondary immune response is faster.',
                    'Indicate the maximum antibody concentration during the primary immune response.',
                    'Indicate the maximum antibody concentration during the secondary immune response.',
                    'Use both values to show that the secondary immune response is more amplified.',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white text-[9px] font-bold mt-0.5">{i + 1}</span>
                      <span className="text-xs text-amber-900 leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Q2 Card ── */}
      <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-secondary/5 to-accent/5 flex flex-wrap items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-secondary/10 mt-0.5">
            <span className="text-xs font-bold text-secondary">Q2</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20">Action verb: Explain</span>
              <span className="text-[10px] font-semibold text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">2 marks · 3 min</span>
            </div>
            <p className="text-sm font-semibold text-foreground leading-snug">Explain why the secondary immune response is faster and more amplified than the primary immune response.</p>
          </div>
        </div>
        {/* Q2 Guidance toggle */}
        <button
          onClick={() => setShowGuidance2(g => !g)}
          className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-muted/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
            <span className="text-xs font-semibold text-amber-700">Understand the Question</span>
          </div>
          <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${showGuidance2 ? 'rotate-90' : ''}`} />
        </button>
        <AnimatePresence>
          {showGuidance2 && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
              <div className="px-5 py-4 bg-amber-50/60">
                <p className="text-xs text-amber-900 leading-relaxed mb-3 italic">
                  To explain, identify the biological cause responsible for the observed result.
                </p>
                <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-2.5">Expected scientific ideas</p>
                <ul className="space-y-1.5">
                  {[
                    'Specific memory lymphocytes were formed after the first exposure.',
                    'During the second exposure, these memory lymphocytes rapidly multiply and differentiate into effector cells.',
                    'This leads to a faster and more amplified immune response.',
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

      {/* ── Answer Areas ── */}
      <AnimatePresence>
        {showAnswerAreas && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="space-y-4"
          >
            {/* Answer 1 */}
            <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-border/30 bg-primary/3 flex items-center justify-between">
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
                    <Save className="mr-1.5 h-3 w-3" />{savedNotice1 ? 'Saved ✓' : 'Save Draft'}
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer1('')}>
                    <X className="mr-1.5 h-3 w-3" />Clear Answer
                  </Button>
                </div>
              </div>
            </div>

            {/* Answer 2 */}
            <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-border/30 bg-secondary/5 flex items-center justify-between">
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
                    <Save className="mr-1.5 h-3 w-3" />{savedNotice2 ? 'Saved ✓' : 'Save Draft'}
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full text-xs text-muted-foreground hover:text-foreground" onClick={() => setAnswer2('')}>
                    <X className="mr-1.5 h-3 w-3" />Clear Answer
                  </Button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
              <p className="text-xs text-muted-foreground leading-snug max-w-sm">Answer one or both questions before submitting for demonstration correction.</p>
              <Button
                onClick={handleSubmit}
                disabled={!answer1.trim() && !answer2.trim()}
                className="rounded-full px-6 bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-md hover:opacity-90 disabled:opacity-40"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />Submit My Answers
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Correction Section ── */}
      <AnimatePresence>
        {submitted && !improving && scores && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            {/* Demo label */}
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-300 bg-amber-50">
              <Info className="h-4 w-4 text-amber-700 shrink-0" />
              <p className="text-xs font-semibold text-amber-800">Demonstration correction — real AI correction will be connected later.</p>
            </div>

            {/* Score overview */}
            <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-foreground">Your Score</h4>
                  <p className="text-xs text-muted-foreground">Demonstration correction based on keyword detection</p>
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
                    className="h-full rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${totalPct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            {/* Q1 rubric */}
            <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-border/30 bg-primary/3 flex items-center justify-between">
                <span className="text-sm font-bold text-primary">Question 1 Rubric — {scores.q1.total} / 4</span>
                <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Show that</span>
              </div>
              <div className="divide-y divide-border/20">
                {Q1_CRITERIA.map((c, i) => (
                  <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${scores.q1.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${scores.q1.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                      {scores.q1.achieved[i]
                        ? <CheckCircle2 className="h-3 w-3 text-white" />
                        : <XCircle className="h-3 w-3 text-muted-foreground" />}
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
              <div className="px-5 py-3 border-b border-border/30 bg-secondary/5 flex items-center justify-between">
                <span className="text-sm font-bold text-secondary">Question 2 Rubric — {scores.q2.total} / 2</span>
                <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Explain</span>
              </div>
              <div className="divide-y divide-border/20">
                {Q2_CRITERIA.map((c, i) => (
                  <div key={c.id} className={`px-5 py-3 flex items-start gap-3 ${scores.q2.achieved[i] ? 'bg-emerald-50/50' : ''}`}>
                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${scores.q2.achieved[i] ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                      {scores.q2.achieved[i]
                        ? <CheckCircle2 className="h-3 w-3 text-white" />
                        : <XCircle className="h-3 w-3 text-muted-foreground" />}
                    </div>
                    <p className="flex-1 text-xs text-foreground/80 leading-snug">{c.text}</p>
                    <span className={`text-xs font-bold shrink-0 tabular-nums ${scores.q2.achieved[i] ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                      {scores.q2.achieved[i] ? `+${c.marks}` : `0 / ${c.marks}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Analysis cards 2×2 grid */}
            <div className="grid sm:grid-cols-2 gap-4">

              {/* What You Did Well */}
              <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-emerald-100 bg-emerald-50 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-bold text-emerald-800">What You Did Well</span>
                </div>
                <div className="p-4">
                  {(q1WellItems.length + q2WellItems.length) === 0 ? (
                    <p className="text-xs text-muted-foreground italic">No criteria achieved yet — use the guidance to structure your answer.</p>
                  ) : (
                    <ul className="space-y-2">
                      {q1WellItems.map(c => (
                        <li key={`q1-${c.id}`} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                          <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                        </li>
                      ))}
                      {q2WellItems.map(c => (
                        <li key={`q2-${c.id}`} className="flex items-start gap-2">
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
                  {(q1MissingItems.length + q2MissingItems.length) === 0 ? (
                    <p className="text-xs text-emerald-700 font-semibold">All criteria achieved — excellent work!</p>
                  ) : (
                    <ul className="space-y-2">
                      {q1MissingItems.map(c => (
                        <li key={`q1-${c.id}`} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                          <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                        </li>
                      ))}
                      {q2MissingItems.map(c => (
                        <li key={`q2-${c.id}`} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                          <span className="text-xs text-foreground/80 leading-snug">{c.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Values correctly extracted */}
              <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                  <BarChart2 className="h-4 w-4 text-sky-600" />
                  <span className="text-sm font-bold text-sky-800">Values Extracted from Graph</span>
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
                      {q1ActionVerbOk
                        ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                      <span className="text-xs font-bold text-foreground">Q1 — "Show that"</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug ml-5.5">
                      {q1ActionVerbOk
                        ? 'Numerical values from the graph were used to support the statement. ✓'
                        : '"Show that" requires precise data from the graph. Include: 6 days, 2 days, 40 a.u., 120 a.u. General statements such as "the secondary response is faster" are insufficient.'}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {q2ActionVerbOk
                        ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                      <span className="text-xs font-bold text-foreground">Q2 — "Explain"</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug ml-5.5">
                      {q2ActionVerbOk
                        ? 'The biological cause was identified (memory lymphocytes). ✓'
                        : '"Explain" requires identifying the biological cause. Mention memory lymphocytes formed during the first exposure.'}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Improved Answers */}
            <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-border/30 bg-gradient-to-r from-primary/5 to-secondary/5 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-foreground">Improved Answer</span>
                <span className="ml-auto text-xs text-muted-foreground">Model answers based on curriculum criteria</span>
              </div>
              <div className="p-5 space-y-5">
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-wide mb-2">Question 1 — Model Answer (4 / 4)</p>
                  <div className="rounded-xl border border-primary/20 bg-primary/3 p-4">
                    <p className="text-sm text-foreground/85 leading-relaxed">{Q1_MODEL_ANSWER}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-secondary uppercase tracking-wide mb-2">Question 2 — Model Answer (2 / 2)</p>
                  <div className="rounded-xl border border-secondary/20 bg-secondary/5 p-4">
                    <p className="text-sm text-foreground/85 leading-relaxed">{Q2_MODEL_ANSWER}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Recommendation */}
            {(() => {
              const rec = getRecommendation();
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

            {/* Follow-up buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border/30">
              <Button
                size="sm"
                className="rounded-full text-xs bg-primary text-white hover:opacity-90"
                onClick={handleImprove}
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />Improve My Answer
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full text-xs"
                onClick={handleNewAttempt}
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />Try Another Question
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full text-xs"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />Return to Lesson
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full text-xs"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <BarChart2 className="mr-1.5 h-3.5 w-3.5" />View Progress
              </Button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

/* ─────────────────── DOCUMENT ANALYSIS SCORING ─────────────────── */

interface DocScores {
  correctType: boolean;
  wrongType: boolean;
  hasZero: boolean;
  has35: boolean;
  hasIncrease: boolean;
  c2Pass: boolean;
  c3Pass: boolean;
  c1: number;
  c2: number;
  c3: number;
  total: number;
}

const DOC_MODEL_ANSWER =
  'This is a humoral specific immune response. The graph shows that after the first antigen exposure, the antibody concentration increases from 0 a.u. to 35 a.u. Antibodies are the effector molecules of the humoral immune response.';

function scoreDocAnswer(text: string): DocScores {
  const t = text.toLowerCase();

  const correctType =
    t.includes('humoral') ||
    t.includes('humorale') ||
    t.includes('humoraux');

  const wrongType =
    !correctType &&
    (t.includes('cell') || t.includes('cellul') || t.includes('innate') ||
     t.includes('innée') || t.includes('non spéc') || t.includes('cytotox'));

  const hasZero    = /\b0\b/.test(t) || t.includes('zéro') || t.includes('zero');
  const has35      = t.includes('35');
  const hasIncrease =
    t.includes('increas') || t.includes('augment') || t.includes('rise') ||
    t.includes('rises') || t.includes('rose') || t.includes('croît') ||
    t.includes('croit') || t.includes('hausse') || t.includes('monte');

  const c2Pass = hasZero && has35 && hasIncrease;

  const c3Pass =
    (t.includes('antibod') || t.includes('anticorp') || t.includes('immunoglobulin')) &&
    (t.includes('effector') || t.includes('effecteur') || t.includes('molecule') ||
     t.includes('molécule') || t.includes('produc') || t.includes('sécrét') ||
     t.includes('secret'));

  const c1 = wrongType ? 0 : correctType ? 0.5 : 0;
  const c2 = wrongType ? 0 : c2Pass ? 1 : 0;
  const c3 = wrongType ? 0 : c3Pass ? 0.5 : 0;
  const total = Math.round((c1 + c2 + c3) * 10) / 10;

  return { correctType, wrongType, hasZero, has35, hasIncrease, c2Pass, c3Pass, c1, c2, c3, total };
}

/* ─────────────────── MAIN PAGE ─────────────────── */

const ImmunologyLesson = () => {
  const [, navigate] = useLocation();
  const [selectedStage, setSelectedStage] = useState<number>(() => {
    try {
      const mode = new URLSearchParams(window.location.search).get('mode');
      if (mode === 'continue') {
        const saved = localStorage.getItem('biomonitor-immunology-last-stage');
        if (saved !== null) return Math.max(0, Math.min(parseInt(saved, 10), PATHWAY_STAGES.length - 1));
      }
    } catch {}
    return 0;
  });
  const [visitedStages, setVisitedStages] = useState<Set<number>>(() => {
    try {
      const mode = new URLSearchParams(window.location.search).get('mode');
      if (mode === 'continue') {
        const saved = localStorage.getItem('biomonitor-immunology-visited-stages');
        if (saved) return new Set(JSON.parse(saved) as number[]);
      }
    } catch {}
    return new Set([0]);
  });
  // viewStage = current display position (session-only, does not persist progress)
  // selectedStage = last saved progress position (persisted to localStorage)
  const [viewStage, setViewStage] = useState<number>(selectedStage);
  const [phagoCStep, setPhagoCStep] = useState(0);
  const [phagoCPlaying, setPhagoCPlaying] = useState(false);
  const phagoCTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (phagoCTimerRef.current) clearInterval(phagoCTimerRef.current);
    if (phagoCPlaying) {
      phagoCTimerRef.current = setInterval(() => {
        setPhagoCStep(s => {
          if (s >= 5) { setPhagoCPlaying(false); return s; }
          return s + 1;
        });
      }, 2000);
    }
    return () => { if (phagoCTimerRef.current) clearInterval(phagoCTimerRef.current); };
  }, [phagoCPlaying]);

  const [studentAnswer, setStudentAnswer] = useState('');
  const [showExample, setShowExample] = useState(false);
  const [saved, setSaved] = useState(false);
  const [docSubmitted, setDocSubmitted] = useState(false);
  const [docImproving, setDocImproving] = useState(false);
  const [docScores, setDocScores] = useState<DocScores | null>(null);

  const handleDocSubmit = () => {
    const result = scoreDocAnswer(studentAnswer);
    setDocScores(result);
    setDocSubmitted(true);
    setDocImproving(false);
  };

  const [lessonComplete, setLessonComplete] = useState<boolean>(() => {
    try { return localStorage.getItem('biomonitor-immunology-complete') === 'true'; }
    catch { return false; }
  });
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);
  const pathwayRef = useRef<HTMLDivElement>(null);
  const examPracticeRef = useRef<HTMLDivElement>(null);

  const progress = Math.round((visitedStages.size / PATHWAY_STAGES.length) * 100);
  const displayProgress = lessonComplete ? 100 : progress;

  const scrollToExamPractice = () => {
    examPracticeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMarkComplete = () => {
    setLessonComplete(true);
    try { localStorage.setItem('biomonitor-immunology-complete', 'true'); } catch {}
  };

  const handleSelectStage = (idx: number) => {
    setViewStage(idx);
    setSelectedStage(idx);
    setVisitedStages(prev => new Set([...prev, idx]));
  };

  // "Start from Beginning" — resets visual position only, preserves all saved progress
  const handleStartFromBeginning = () => {
    setViewStage(0);
    setPhagoCStep(0);
    setPhagoCPlaying(false);
    setTimeout(() => {
      const el = document.getElementById('lesson-start');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleRestart = () => {
    setViewStage(0);
    setSelectedStage(0);
    setVisitedStages(new Set([0]));
    setPhagoCStep(0);
    setPhagoCPlaying(false);
    setStudentAnswer('');
    setShowExample(false);
    setShowRestartConfirm(false);
    try {
      localStorage.setItem('biomonitor-immunology-last-stage', '0');
      localStorage.setItem('biomonitor-immunology-visited-stages', JSON.stringify([0]));
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist stage progress so the dashboard can offer "Continue" / "View Again"
  useEffect(() => {
    try { localStorage.setItem('biomonitor-immunology-last-stage', String(selectedStage)); } catch {}
  }, [selectedStage]);

  useEffect(() => {
    try { localStorage.setItem('biomonitor-immunology-visited-stages', JSON.stringify([...visitedStages])); } catch {}
  }, [visitedStages]);

  // Auto-scroll to the pathway section when reopened in continue mode
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      if (new URLSearchParams(window.location.search).get('mode') === 'continue') {
        timer = setTimeout(() => {
          pathwayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 500);
      }
    } catch {}
    return () => { if (timer !== undefined) clearTimeout(timer); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const currentStage = PATHWAY_STAGES[viewStage];

  const fadeIn = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  };

  return (
    <DashboardLayout activeSection="lessons">
      <div className="pb-20">

        {/* ── STICKY HEADER ── */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-border/40 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2 flex-wrap">
              <button onClick={() => navigate('/dashboard')} className="hover:text-primary transition-colors">Dashboard</button>
              <ChevronRight className="h-3 w-3" />
              <button onClick={() => navigate('/lessons')} className="hover:text-primary transition-colors">Lessons</button>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">Immunology</span>
            </div>
            <div className="flex items-start gap-3 flex-wrap">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors shrink-0 mt-0.5"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to Dashboard</span>
              </button>
              <div className="flex-1 min-w-0">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-tight">
                  From Infection to Immune Defense
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Discover how the body detects pathogens, activates immune cells, and eliminates infected cells.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── LESSON CONTROLS BAR ── */}
        <div className="border-b border-border/30 bg-muted/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant="outline"
              className="rounded-full text-xs h-7 px-3 gap-1.5"
              onClick={() => {
                setViewStage(selectedStage);
                setTimeout(() => pathwayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
              }}
            >
              <PlayCircle className="h-3.5 w-3.5" />Continue from Last Section
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="rounded-full text-xs h-7 px-3 gap-1.5"
              onClick={handleStartFromBeginning}
            >
              <RotateCcw className="h-3.5 w-3.5" />Start from Beginning
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="rounded-full text-xs h-7 px-3 gap-1.5 text-muted-foreground"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="h-3.5 w-3.5" />Back to My Learning Path
            </Button>
          </div>
        </div>

        <div id="lesson-start" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">

          {/* ── META + CTA ── */}
          <motion.div {...fadeIn} className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
                <Clock className="h-4 w-4 text-primary" /><span>25 minutes</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
                <BarChart2 className="h-4 w-4 text-accent" /><span>Intermediate</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
                <BookOpen className="h-4 w-4 text-secondary" /><span>Immunology</span>
              </div>
              <Badge variant="outline" className="border-primary/25 text-primary bg-primary/5 px-3 py-1.5 text-xs font-semibold">
                Official Lebanese Curriculum
              </Badge>
            </div>
            <div className="mb-5">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Lesson Progress</span>
                <span className="text-xs font-bold text-primary">{displayProgress}%</span>
              </div>
              <Progress value={displayProgress} className="h-2" />
              {lessonComplete && (
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <p className="text-xs font-semibold text-emerald-700">Lesson completed. You are ready to practise an official exam question.</p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="rounded-full px-7 bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-md shadow-primary/20 hover:opacity-90 hover:scale-[1.02] transition-all"
                onClick={() => {
                  if (visitedStages.size <= 1 && !lessonComplete) handleSelectStage(0);
                  pathwayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <PlayCircle className="mr-2 h-4 w-4" />
                {lessonComplete
                  ? 'Review Lesson'
                  : visitedStages.size > 1
                    ? 'Continue Lesson'
                    : 'Start Lesson'}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 border-primary/25 text-primary hover:bg-primary/5"
                onClick={() => setSaved(s => !s)}
              >
                <BookmarkPlus className="mr-2 h-4 w-4" />
                {saved ? 'Saved ✓' : 'Save for Later'}
              </Button>
            </div>
          </motion.div>

          {/* ── LEARNING OBJECTIVES ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">What You Will Learn</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Distinguish between innate and specific immune responses',
                'Explain the role of macrophages in phagocytosis and antigen presentation',
                'Describe the activation of helper T lymphocytes',
                'Explain the humoral and cell-mediated immune responses',
                'Interpret biological documents related to immune responses',
                'Improve answers using official exam action verbs',
              ].map((obj, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-xl border border-border/40 p-4 shadow-sm">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                  <p className="text-sm text-foreground/80 leading-snug">{obj}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── CLINICAL SCENARIO ── */}
          <motion.section {...fadeIn}>
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden shadow-sm">
              <div className="bg-amber-500/10 border-b border-amber-200/60 px-5 py-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <span className="text-sm font-bold text-amber-800 uppercase tracking-wide">Clinical Scenario</span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="grid sm:grid-cols-2 gap-6 items-start">
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-3">Patient Presentation</h3>
                    <div className="space-y-2 mb-4">
                      {[
                        { label: 'Fever', value: '38.7°C', icon: '🌡️' },
                        { label: 'Fatigue', value: 'Severe', icon: '😓' },
                        { label: 'Sore throat', value: 'Inflammation visible', icon: '🦷' },
                        { label: 'White blood cell count', value: '↑ Elevated (12,000/µL)', icon: '🔬' },
                      ].map(({ label, value, icon }) => (
                        <div key={label} className="flex items-center gap-3 bg-white/70 rounded-xl px-3 py-2.5 border border-amber-100">
                          <span className="text-lg leading-none">{icon}</span>
                          <div>
                            <p className="text-xs font-semibold text-amber-900">{label}</p>
                            <p className="text-sm text-foreground/80">{value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="bg-white/80 rounded-xl border border-amber-200/60 p-4 mb-4">
                      <p className="text-sm text-foreground/85 leading-relaxed italic">
                        "A pathogen has entered the patient's body. Follow the immune response and discover how the body identifies and eliminates the threat."
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      The elevated white blood cell count indicates the immune system is already responding. Trace the complete pathway from pathogen entry to immune memory.
                    </p>
                    <Button
                      className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
                      onClick={() => {
                        handleSelectStage(0);
                        pathwayRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <Search className="mr-2 h-4 w-4" />Begin the Investigation
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── INTERACTIVE PATHWAY ── */}
          <motion.section ref={pathwayRef} {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/10">
                <div className="h-5 w-5"><PathwayIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Interactive Immune-Response Pathway</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5">Click each stage to explore the response step by step. Your progress updates automatically.</p>

            {/* Stage selector */}
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-4 mb-4 overflow-x-auto">
              <div className="flex gap-2 min-w-max pb-1">
                {PATHWAY_STAGES.map((stage, idx) => {
                  const isSelected = selectedStage === idx;
                  const isVisited = visitedStages.has(idx);
                  return (
                    <React.Fragment key={stage.id}>
                      <button onClick={() => handleSelectStage(idx)} className="flex flex-col items-center gap-1.5 group transition-all duration-200" style={{ minWidth: 72 }}>
                        <div
                          className={`relative flex h-12 w-12 items-center justify-center rounded-xl border-2 transition-all duration-200 shadow-sm ${isSelected ? 'scale-110 shadow-lg' : 'hover:scale-105'}`}
                          style={{
                            background: isSelected ? `${stage.color}22` : isVisited ? `${stage.color}12` : '#F8FAFC',
                            borderColor: isSelected || isVisited ? stage.color : '#E2E8F0',
                          }}
                        >
                          <div className="h-7 w-7">
                            <StageIcon stageId={stage.id} />
                          </div>
                          {isVisited && !isSelected && (
                            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                              <CheckCircle2 className="h-2.5 w-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <span className="text-[10px] font-medium text-center leading-tight max-w-[72px]" style={{ color: isSelected ? stage.color : '#64748B' }}>{stage.short}</span>
                      </button>
                      {idx < PATHWAY_STAGES.length - 1 && (
                        <div className="flex items-center pb-5">
                          <div className="h-0.5 w-4" style={{ background: visitedStages.has(idx + 1) ? '#10B981' : '#E2E8F0' }} />
                          <ChevronRight className="h-3.5 w-3.5 shrink-0" style={{ color: visitedStages.has(idx + 1) ? '#10B981' : '#CBD5E1' }} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="mt-3 pt-3 border-t border-border/30">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>{visitedStages.size}/{PATHWAY_STAGES.length} stages explored</span>
                  <span>{progress}% complete</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
                </div>
              </div>
            </div>

            {/* Detail panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={viewStage}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border-2 overflow-hidden shadow-sm"
                style={{ borderColor: currentStage.color + '40' }}
              >
                <div className="px-5 py-4 flex items-center gap-3" style={{ background: currentStage.color + '18' }}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl shrink-0 bg-white" style={{ border: `1.5px solid ${currentStage.color}50`, boxShadow: `0 0 0 2px ${currentStage.color}18` }}>
                    <div className="h-7 w-7"><StageIcon stageId={viewStage} /></div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: currentStage.color }}>Stage {viewStage + 1} of {PATHWAY_STAGES.length}</span>
                    <h3 className="font-display text-lg font-bold text-foreground leading-tight">{currentStage.title}</h3>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <button onClick={() => handleSelectStage(Math.max(0, viewStage - 1))} disabled={viewStage === 0} className="p-1.5 rounded-lg border border-border/40 bg-white/80 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleSelectStage(Math.min(PATHWAY_STAGES.length - 1, viewStage + 1))} disabled={viewStage === PATHWAY_STAGES.length - 1} className="p-1.5 rounded-lg border border-border/40 bg-white/80 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="bg-white p-5 grid sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-1">
                    <div className="rounded-xl overflow-hidden border border-border/30 p-3" style={currentStage.bgStyle}>
                      <PathwayIllustration stageId={viewStage} />
                      <div className="flex flex-wrap gap-1.5 justify-center mt-2">
                        {currentStage.cells.map(cell => (
                          <span key={cell} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/80 border" style={{ color: currentStage.color, borderColor: currentStage.color + '30' }}>{cell}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-base text-foreground/85 leading-relaxed mb-4">{currentStage.explanation}</p>
                    <div className="mb-4">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">Key Scientific Terms</p>
                      <div className="flex flex-wrap gap-2">
                        {currentStage.terms.map(term => (
                          <span key={term} className="text-xs font-semibold px-2.5 py-1 rounded-lg border" style={{ background: currentStage.color + '10', color: currentStage.color, borderColor: currentStage.color + '25' }}>{term}</span>
                        ))}
                      </div>
                    </div>
                    {viewStage < PATHWAY_STAGES.length - 1 ? (
                      <Button size="sm" className="rounded-full text-white shadow-sm hover:opacity-90" style={{ background: currentStage.color }} onClick={() => handleSelectStage(viewStage + 1)}>
                        Next Stage <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    ) : (
                      <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                        <CheckCircle2 className="h-4 w-4" /> Pathway complete!
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.section>

          {/* ── INNATE VS SPECIFIC ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/10">
                <div className="h-5 w-5"><InnateAdaptiveIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Innate vs. Specific Immunity</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6 mb-4">
              <div className="flex justify-center mb-5">
                <img
                  src="/images/innate-vs-adaptive.png"
                  alt="Comparison between innate and specific adaptive immune responses"
                  className="w-full max-w-3xl rounded-xl shadow-md object-contain"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-orange-200 overflow-hidden">
                  <div className="bg-orange-50 px-4 py-3 border-b border-orange-100 flex items-center gap-2">
                    <div className="h-5 w-5"><InflammationIcon /></div>
                    <h3 className="font-semibold text-orange-800 text-sm">Innate Immune Response</h3>
                  </div>
                  <div className="bg-white p-4 space-y-2">
                    {['Acts rapidly (minutes to hours)', 'Is non-specific — targets all pathogens equally', 'Includes inflammation and phagocytosis', 'Does not create specific immunological memory'].map(point => (
                      <div key={point} className="flex items-start gap-2.5">
                        <div className="h-4 w-4 rounded-full bg-orange-100 border border-orange-300 flex items-center justify-center shrink-0 mt-0.5"><div className="h-1.5 w-1.5 rounded-full bg-orange-500" /></div>
                        <p className="text-sm text-foreground/80 leading-snug">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-primary/20 overflow-hidden">
                  <div className="bg-primary/6 px-4 py-3 border-b border-primary/15 flex items-center gap-2">
                    <div className="h-5 w-5"><AdaptiveIcon /></div>
                    <h3 className="font-semibold text-primary text-sm">Specific (Adaptive) Immunity</h3>
                  </div>
                  <div className="bg-white p-4 space-y-2">
                    {['Develops more slowly during first exposure', 'Targets a specific antigen (highly selective)', 'Involves B and T lymphocytes', 'Produces memory cells for rapid future response'].map(point => (
                      <div key={point} className="flex items-start gap-2.5">
                        <div className="h-4 w-4 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5"><div className="h-1.5 w-1.5 rounded-full bg-primary" /></div>
                        <p className="text-sm text-foreground/80 leading-snug">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── PHAGOCYTOSIS SEQUENCE ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50">
                <div className="h-5 w-5"><StageIcon stageId={2} /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Phagocytosis: Step by Step</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">

              {/* Step selector tabs */}
              <div className="border-b border-border/30 px-4 py-3 flex items-center gap-1.5 overflow-x-auto">
                {PHAGO_IMAGE_STEPS.map((step, i) => (
                  <React.Fragment key={i}>
                    <button
                      onClick={() => { setPhagoCStep(i); setPhagoCPlaying(false); }}
                      className="flex items-center gap-1.5 shrink-0 transition-all"
                      aria-label={`Step ${i + 1}: ${step.title}`}
                      aria-pressed={i === phagoCStep}
                    >
                      <div className={`h-7 w-7 rounded-full text-xs font-bold flex items-center justify-center transition-all duration-200 ${
                        i === phagoCStep
                          ? 'bg-blue-700 text-white shadow-md scale-110'
                          : i < phagoCStep
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                          : 'bg-muted text-muted-foreground border border-border'
                      }`}>
                        {i < phagoCStep ? '✓' : i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden md:inline ${i === phagoCStep ? 'text-blue-700' : 'text-muted-foreground'}`}>
                        {step.title}
                      </span>
                    </button>
                    {i < PHAGO_IMAGE_STEPS.length - 1 && (
                      <div className={`h-0.5 w-4 shrink-0 rounded-full transition-colors duration-300 ${i < phagoCStep ? 'bg-emerald-400' : 'bg-border'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Progress bar */}
              <div className="px-5 pt-4 pb-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-blue-700">Step {phagoCStep + 1} of 6</span>
                  <span className="text-muted-foreground">{Math.round(((phagoCStep + 1) / 6) * 100)}% complete</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-blue-600"
                    animate={{ width: `${((phagoCStep + 1) / 6) * 100}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Cropped stage image */}
              <div className="px-5 pb-4 space-y-4">
                <div className="overflow-hidden rounded-xl border border-blue-100 bg-blue-50/40 w-full">
                  <img
                    src="/images/phagocytosis-steps.png"
                    alt={PHAGO_IMAGE_STEPS[phagoCStep].alt}
                    className="w-[600%] max-w-none block select-none"
                    style={{
                      transform: `translateX(-${phagoCStep * (100 / 6)}%)`,
                      transition: 'transform 0.5s ease-in-out',
                    }}
                    draggable={false}
                  />
                </div>

                {/* Explanation card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={phagoCStep}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl border border-blue-100 bg-blue-50 p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="h-6 w-6 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {phagoCStep + 1}
                      </div>
                      <h3 className="font-display text-base font-bold text-blue-900">
                        {PHAGO_IMAGE_STEPS[phagoCStep].title}
                      </h3>
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {PHAGO_IMAGE_STEPS[phagoCStep].explanation}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="border-t border-border/30 px-4 py-3 flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={phagoCStep === 0}
                  onClick={() => { setPhagoCStep(s => s - 1); setPhagoCPlaying(false); }}
                >
                  <ChevronLeft className="mr-1 h-3.5 w-3.5" />Previous Step
                </Button>
                <Button
                  size="sm"
                  className="rounded-full bg-blue-700 hover:bg-blue-800 text-white"
                  disabled={phagoCStep === 5}
                  onClick={() => { setPhagoCStep(s => s + 1); setPhagoCPlaying(false); }}
                >
                  Next Step<ChevronRight className="ml-1 h-3.5 w-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full border-blue-200 text-blue-700 hover:bg-blue-50"
                  onClick={() => { setPhagoCStep(0); setPhagoCPlaying(false); }}
                >
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" />Replay Process
                </Button>
                <Button
                  size="sm"
                  variant={phagoCPlaying ? 'outline' : 'outline'}
                  className={`rounded-full ml-auto ${phagoCPlaying ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-blue-200 text-blue-700 hover:bg-blue-50'}`}
                  onClick={() => {
                    if (phagoCPlaying) {
                      setPhagoCPlaying(false);
                    } else {
                      if (phagoCStep >= 5) setPhagoCStep(0);
                      setPhagoCPlaying(true);
                    }
                  }}
                >
                  {phagoCPlaying
                    ? <><X className="mr-1.5 h-3.5 w-3.5" />Pause</>
                    : <><PlayCircle className="mr-1.5 h-3.5 w-3.5" />Play Full Process</>}
                </Button>
              </div>

            </div>
          </motion.section>

          {/* ── T4 ACTIVATION ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ background: '#F0FDFA' }}>
                <div className="h-5 w-5"><SynapseIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">How Is the Specific Response Activated?</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6 space-y-5">

              {/* Explanation paragraph */}
              <div className="bg-teal-50 rounded-xl border border-teal-200 p-4">
                <div className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-teal-700 mt-0.5 shrink-0" />
                  <p className="text-sm text-teal-900 leading-relaxed">
                    A macrophage acts as an <strong>antigen-presenting cell</strong> by displaying an antigenic peptide on <strong>MHC II</strong>. A specific helper T lymphocyte (<strong>T4</strong>) recognizes the antigen–MHC II complex through its <strong>TCR</strong>. After activation, the T4 lymphocyte secretes <strong>interleukins</strong>, which activate <strong>B lymphocytes</strong> and <strong>T8 lymphocytes</strong>.
                  </p>
                </div>
              </div>

              {/* Main illustration */}
              <div className="flex justify-center">
                <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-md border border-border/40">
                  <img
                    src="/images/specific-response-activation.png"
                    alt="Activation of the specific immune response by antigen presentation, T4 recognition, and interleukin secretion"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>

              {/* Step-by-step summary */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Step-by-step summary</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    {
                      n: 1,
                      title: 'Antigen presentation',
                      body: 'The macrophage presents an antigenic peptide on MHC II.',
                      color: '#1D4ED8',
                      bg: '#EFF6FF',
                      border: '#BFDBFE',
                    },
                    {
                      n: 2,
                      title: 'Specific recognition',
                      body: 'The TCR of a helper T lymphocyte (T4) recognizes the antigen–MHC II complex.',
                      color: '#4338CA',
                      bg: '#EEF2FF',
                      border: '#C7D2FE',
                    },
                    {
                      n: 3,
                      title: 'T4 activation',
                      body: 'The helper T lymphocyte becomes activated.',
                      color: '#0D9488',
                      bg: '#F0FDFA',
                      border: '#99F6E4',
                    },
                    {
                      n: 4,
                      title: 'Interleukin secretion',
                      body: 'The activated T4 lymphocyte secretes interleukins.',
                      color: '#7C3AED',
                      bg: '#F5F3FF',
                      border: '#DDD6FE',
                    },
                    {
                      n: 5,
                      title: 'Activation of other lymphocytes',
                      body: 'Interleukins activate B lymphocytes and T8 lymphocytes.',
                      color: '#059669',
                      bg: '#ECFDF5',
                      border: '#A7F3D0',
                    },
                  ].map(step => (
                    <div
                      key={step.n}
                      className="rounded-xl border p-3.5 flex gap-3 items-start"
                      style={{ background: step.bg, borderColor: step.border }}
                    >
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold mt-0.5"
                        style={{ background: step.color }}
                      >
                        {step.n}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-tight mb-1" style={{ color: step.color }}>{step.title}</p>
                        <p className="text-xs text-slate-700 leading-snug">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.section>

          {/* ── HUMORAL RESPONSE ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50">
                <div className="h-5 w-5"><AntibodyIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Humoral Immune Response</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6 space-y-5">

              {/* Explanation paragraph */}
              <div className="bg-sky-50 rounded-xl border border-sky-200 p-4">
                <div className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-sky-700 mt-0.5 shrink-0" />
                  <p className="text-sm text-sky-900 leading-relaxed">
                    In the humoral immune response, a <strong>specific B lymphocyte</strong> binds its matching antigen. After helper T4 activation, the <strong>T4 lymphocyte</strong> secretes <strong>IL-4</strong>, which helps activate the specific B lymphocyte. The B lymphocyte undergoes <strong>clonal expansion</strong> and differentiates into <strong>plasma cells</strong> and <strong>memory B cells</strong>. Plasma cells produce <strong>specific antibodies</strong> that bind to the antigen and <strong>neutralize</strong> it.
                  </p>
                </div>
              </div>

              {/* Main illustration */}
              <div className="flex justify-center">
                <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-md border border-border/40">
                  <img
                    src="/images/humoral-response-simple.png"
                    alt="Humoral immune response showing B-cell activation, IL-4 secretion, clonal expansion, plasma cells, memory B cells, antibody neutralization, and specificity"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>

              {/* Step-by-step summary */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Step-by-step summary</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { n: 1, title: 'Antigen binding', body: 'A specific B lymphocyte binds its matching antigen.', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' },
                    { n: 2, title: 'T4 activation', body: 'A helper T lymphocyte (T4) is activated after antigen presentation.', color: '#4338CA', bg: '#EEF2FF', border: '#C7D2FE' },
                    { n: 3, title: 'IL-4 secretion', body: 'The activated T4 lymphocyte secretes IL-4.', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
                    { n: 4, title: 'B lymphocyte activation', body: 'IL-4 helps activate the specific B lymphocyte.', color: '#0D9488', bg: '#F0FDFA', border: '#99F6E4' },
                    { n: 5, title: 'Clonal expansion', body: 'The B lymphocyte undergoes clonal expansion.', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' },
                    { n: 6, title: 'Differentiation', body: 'The B lymphocyte differentiates into plasma cells and memory B cells.', color: '#0EA5E9', bg: '#E0F2FE', border: '#BAE6FD' },
                    { n: 7, title: 'Antibody secretion', body: 'Plasma cells secrete specific antibodies.', color: '#0284C7', bg: '#F0F9FF', border: '#7DD3FC' },
                    { n: 8, title: 'Neutralization', body: 'Antibodies bind specifically to the antigen and neutralize it.', color: '#059669', bg: '#ECFDF5', border: '#A7F3D0' },
                  ].map(step => (
                    <div
                      key={step.n}
                      className="rounded-xl border p-3.5 flex gap-3 items-start"
                      style={{ background: step.bg, borderColor: step.border }}
                    >
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold mt-0.5"
                        style={{ background: step.color }}
                      >
                        {step.n}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-tight mb-1" style={{ color: step.color }}>{step.title}</p>
                        <p className="text-xs text-slate-700 leading-snug">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.section>

          {/* ── CELL-MEDIATED RESPONSE ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50">
                <div className="h-5 w-5"><CTLAttackIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Cell-Mediated Immune Response</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6">
              <div className="overflow-x-auto mb-5">
                <div className="flex items-center gap-1.5 min-w-max py-2">
                  {[
                    { label: 'Infected Cell + MHC-I', color: '#6D28D9' },
                    { label: 'T8 Recognition via TCR', color: '#7C3AED' },
                    { label: 'CTL Activation', color: '#6D28D9' },
                    { label: 'Perforin + Granzymes', color: '#4C1D95' },
                    { label: 'Apoptosis', color: '#059669' },
                  ].map((step, i) => (
                    <React.Fragment key={i}>
                      <div className="h-11 rounded-xl px-3 flex items-center justify-center text-white shadow-sm min-w-[100px]" style={{ background: step.color }}>
                        <span className="text-[11px] font-bold text-center leading-tight">{step.label}</span>
                      </div>
                      {i < 4 && <ChevronRight className="h-4 w-4 text-purple-300 shrink-0" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="mb-5 rounded-xl border border-purple-100 overflow-hidden">
                <img
                  src="/images/cell-mediated-immune-response.png"
                  alt="Cell-Mediated Immune Response — Activation of T8 Cytotoxic Lymphocytes and Elimination of Infected Cells"
                  className="w-full h-auto block"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
                  <div className="flex items-center gap-2 mb-2"><div className="h-4 w-4"><AntibodyIcon /></div><span className="text-xs font-bold text-sky-800 uppercase tracking-wide">Humoral</span></div>
                  <p className="text-sm text-foreground/80 leading-snug"><strong>Target:</strong> Free pathogens in blood/lymph<br /><strong>Mechanism:</strong> Antibodies neutralize pathogens<br /><strong>Effector:</strong> Plasma cells → antibodies</p>
                </div>
                <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
                  <div className="flex items-center gap-2 mb-2"><div className="h-4 w-4"><CTLAttackIcon /></div><span className="text-xs font-bold text-purple-800 uppercase tracking-wide">Cell-Mediated</span></div>
                  <p className="text-sm text-foreground/80 leading-snug"><strong>Target:</strong> Infected body cells<br /><strong>Mechanism:</strong> Perforin + granzymes → apoptosis<br /><strong>Effector:</strong> Cytotoxic T8 lymphocytes</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ── DOCUMENT ANALYSIS ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50">
                <FileText className="h-4 w-4 text-emerald-700" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Analyze a Biological Document</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6 space-y-4">

              {/* Graph */}
              <p className="text-sm text-muted-foreground leading-relaxed">The graph below shows the change in antibody concentration following a first exposure to an antigen.</p>
              <div className="bg-gray-50 rounded-xl border border-border/30 p-4">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-3">Figure 1 — Antibody Concentration Following Antigen Exposure</p>
                <AntibodyGraph />
              </div>

              {/* Question */}
              <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4">
                <div className="flex items-start gap-2.5">
                  <div className="h-5 w-5 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 mt-0.5"><span className="text-white text-xs font-bold">Q</span></div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-900 leading-snug">Indicate the type of specific immune response revealed by the graph. Justify your answer using information from the graph.</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-800 border border-emerald-300">Action verbs: Indicate · Justify</span>
                      <span className="text-[10px] font-semibold text-emerald-700">2 marks</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Answer area — shown before submission or when improving */}
              {(!docSubmitted || docImproving) && (
                <div className="space-y-3">
                  <Textarea
                    value={studentAnswer}
                    onChange={e => setStudentAnswer(e.target.value)}
                    placeholder="Name the type of immune response, then justify using values from the graph…"
                    className="min-h-[120px] text-sm resize-none border-border/60 focus:border-primary/50 rounded-xl"
                  />
                  <div className="flex flex-wrap gap-2.5">
                    <Button size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}>
                      <Save className="mr-1.5 h-3.5 w-3.5" />{saved ? 'Saved ✓' : 'Save Answer'}
                    </Button>
                    <Button size="sm" variant="outline" className="rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50" onClick={() => setShowExample(e => !e)}>
                      <Eye className="mr-1.5 h-3.5 w-3.5" />{showExample ? 'Hide' : 'Show'} Model Answer
                    </Button>
                    <Button
                      size="sm"
                      className="rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white ml-auto"
                      disabled={!studentAnswer.trim()}
                      onClick={handleDocSubmit}
                    >
                      <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />Submit for Correction
                    </Button>
                  </div>
                </div>
              )}

              {/* Model answer toggle */}
              <AnimatePresence>
                {showExample && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                    <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Model Answer — 2 / 2</span>
                      </div>
                      <p className="text-sm text-emerald-900 leading-relaxed">{DOC_MODEL_ANSWER}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Correction results ── */}
              <AnimatePresence>
                {docSubmitted && !docImproving && docScores && (
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.38 }} className="space-y-4">

                    {/* Wrong-type coherence alert */}
                    {docScores.wrongType && (
                      <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl border border-red-300 bg-red-50">
                        <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-xs font-semibold text-red-800">
                          The type of immune response you identified is incorrect. Because the three criteria form one coherent justification, all marks are forfeited when the type is wrong. The graph shows antibodies — this identifies a <strong>humoral</strong> immune response.
                        </p>
                      </div>
                    )}

                    {/* Score bar */}
                    <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                      <div className="px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10"><Trophy className="h-5 w-5 text-primary" /></div>
                          <div>
                            <h4 className="font-display text-sm font-bold text-foreground">Your Score</h4>
                            <p className="text-xs text-muted-foreground">Demonstration correction based on keyword detection</p>
                          </div>
                        </div>
                        <p className="font-display text-2xl font-bold" style={{ color: docScores.total >= 1.5 ? '#059669' : docScores.total >= 1 ? '#0369A1' : '#B45309' }}>
                          {docScores.total} / 2
                        </p>
                      </div>
                      <div className="px-5 py-3">
                        <div className="flex justify-between text-xs font-semibold mb-1.5 text-muted-foreground">
                          <span>Score</span><span>{Math.round((docScores.total / 2) * 100)}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.round((docScores.total / 2) * 100)}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Rubric */}
                    <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                      <div className="px-5 py-3 border-b border-border/30 bg-emerald-50 flex items-center justify-between">
                        <span className="text-sm font-bold text-emerald-800">Marking Rubric — {docScores.total} / 2</span>
                        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Indicate + Justify</span>
                      </div>
                      <div className="divide-y divide-border/20">
                        {([
                          {
                            label: 'Correctly identifies a humoral immune response',
                            marks: 0.5,
                            earned: docScores.c1,
                            note: docScores.wrongType
                              ? 'Incorrect type identified — all criteria score 0 due to coherence rule.'
                              : !docScores.correctType
                                ? 'Type not mentioned. State explicitly: "humoral immune response".'
                                : '',
                          },
                          {
                            label: 'States that antibody amount increases after the first exposure, with values from 0 to 35 a.u.',
                            marks: 1,
                            earned: docScores.c2,
                            note: docScores.wrongType
                              ? 'Numerical evidence cannot support an incorrect conclusion.'
                              : !docScores.c2Pass
                                ? `Include both values (0 a.u. and 35 a.u.) and state that the amount increases.${!docScores.hasZero ? ' Missing: initial value 0 a.u.' : ''}${!docScores.has35 ? ' Missing: peak value 35 a.u.' : ''}${!docScores.hasIncrease ? ' Missing: state that it increases.' : ''}`
                                : '',
                          },
                          {
                            label: 'States that antibodies are the effector molecules of the humoral immune response',
                            marks: 0.5,
                            earned: docScores.c3,
                            note: docScores.wrongType
                              ? 'Scientifically contradictory when linked to an incorrect immune response type.'
                              : !docScores.c3Pass
                                ? 'Add: "Antibodies are the effector molecules of the humoral immune response."'
                                : '',
                          },
                        ] as { label: string; marks: number; earned: number; note: string }[]).map((c, i) => (
                          <div key={i} className={`px-5 py-3.5 flex items-start gap-3 ${c.earned > 0 ? 'bg-emerald-50/40' : ''}`}>
                            <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full mt-0.5 ${c.earned > 0 ? 'bg-emerald-500' : 'bg-muted border border-border/60'}`}>
                              {c.earned > 0 ? <CheckCircle2 className="h-3 w-3 text-white" /> : <XCircle className="h-3 w-3 text-muted-foreground" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-foreground/80 leading-snug">{c.label}</p>
                              {c.note && <p className="text-[10px] text-amber-700 mt-1 leading-snug italic">{c.note}</p>}
                            </div>
                            <span className={`text-xs font-bold shrink-0 tabular-nums ${c.earned > 0 ? 'text-emerald-600' : 'text-muted-foreground'}`}>
                              {c.earned > 0 ? `+${c.earned}` : `0 / ${c.marks}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2×2 analysis grid */}
                    <div className="grid sm:grid-cols-2 gap-4">

                      {/* Immune response type status */}
                      <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                          <BarChart2 className="h-4 w-4 text-sky-600" />
                          <span className="text-sm font-bold text-sky-800">Immune Response Type</span>
                        </div>
                        <div className="p-4">
                          {docScores.correctType
                            ? <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" /><span className="text-xs text-emerald-700 font-semibold">Humoral immune response — correctly identified ✓</span></div>
                            : docScores.wrongType
                              ? <div className="flex items-start gap-2"><XCircle className="h-3.5 w-3.5 text-red-500 shrink-0 mt-0.5" /><span className="text-xs text-red-700 font-semibold leading-snug">Incorrect type identified. The presence of antibodies in the graph indicates a humoral immune response.</span></div>
                              : <div className="flex items-start gap-2"><XCircle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" /><span className="text-xs text-amber-700 font-semibold leading-snug">Type not stated. Add: "The graph reveals a humoral immune response."</span></div>
                          }
                        </div>
                      </div>

                      {/* Numerical evidence */}
                      <div className="rounded-2xl border border-sky-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-sky-100 bg-sky-50 flex items-center gap-2">
                          <BarChart2 className="h-4 w-4 text-sky-600" />
                          <span className="text-sm font-bold text-sky-800">Numerical Evidence</span>
                        </div>
                        <div className="p-4 space-y-2">
                          {([
                            { label: 'Initial value: 0 a.u.', achieved: docScores.hasZero },
                            { label: 'Peak value: 35 a.u.', achieved: docScores.has35 },
                            { label: 'Increase stated', achieved: docScores.hasIncrease },
                          ] as { label: string; achieved: boolean }[]).map(v => (
                            <div key={v.label} className="flex items-center gap-2.5">
                              {v.achieved
                                ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                : <XCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                              <span className={`text-xs ${v.achieved ? 'text-emerald-700 font-semibold' : 'text-muted-foreground line-through'}`}>{v.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* What You Did Well */}
                      <div className="rounded-2xl border border-emerald-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-emerald-100 bg-emerald-50 flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span className="text-sm font-bold text-emerald-800">What You Did Well</span>
                        </div>
                        <div className="p-4">
                          {docScores.total === 0
                            ? <p className="text-xs text-muted-foreground italic">No criteria achieved — review the humoral immune response section and retry.</p>
                            : (
                              <ul className="space-y-2">
                                {docScores.c1 > 0 && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Correctly identified the humoral immune response.</span></li>}
                                {docScores.c2 > 0 && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Provided complete numerical evidence (0 → 35 a.u.) and stated the increase.</span></li>}
                                {docScores.c3 > 0 && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Correctly stated that antibodies are the effector molecules of the humoral immune response.</span></li>}
                              </ul>
                            )
                          }
                        </div>
                      </div>

                      {/* What Is Missing */}
                      <div className="rounded-2xl border border-red-200 bg-white shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-red-100 bg-red-50 flex items-center gap-2">
                          <XCircle className="h-4 w-4 text-red-500" />
                          <span className="text-sm font-bold text-red-700">What Is Missing</span>
                        </div>
                        <div className="p-4">
                          {docScores.total >= 2
                            ? <p className="text-xs text-emerald-700 font-semibold">All criteria achieved — excellent work!</p>
                            : (
                              <ul className="space-y-2">
                                {docScores.c1 === 0 && !docScores.wrongType && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Name the type: "humoral immune response".</span></li>}
                                {docScores.c2 === 0 && !docScores.wrongType && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">State that antibody concentration increases from 0 to 35 a.u. after the first exposure.</span></li>}
                                {docScores.c3 === 0 && !docScores.wrongType && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Add: "Antibodies are the effector molecules of the humoral immune response."</span></li>}
                                {docScores.wrongType && <li className="flex items-start gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" /><span className="text-xs text-foreground/80 leading-snug">Correct the type — the graph shows antibodies, which identifies a <strong>humoral</strong> immune response, not a cell-mediated or innate response.</span></li>}
                              </ul>
                            )
                          }
                        </div>
                      </div>

                    </div>

                    {/* Scientific coherence check */}
                    <div className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden">
                      <div className="px-4 py-3 border-b border-amber-100 bg-amber-50 flex items-center gap-2">
                        <Lightbulb className="h-4 w-4 text-amber-600" />
                        <span className="text-sm font-bold text-amber-800">Scientific Coherence Check</span>
                      </div>
                      <div className="p-4">
                        {docScores.wrongType ? (
                          <div>
                            <p className="text-xs text-red-700 font-semibold mb-1">⚠ Scientifically contradictory answer detected</p>
                            <p className="text-xs text-foreground/75 leading-snug">Your answer uses antibody evidence to justify a cell-mediated or innate response. Antibodies are the effector molecules of the <strong>humoral</strong> immune response, not the cell-mediated response. A coherent answer must link the evidence (presence of antibodies) to the correct type (humoral).</p>
                          </div>
                        ) : docScores.correctType ? (
                          <p className="text-xs text-emerald-700 font-semibold">✓ Answer is scientifically coherent — the identified type matches the evidence from the graph.</p>
                        ) : (
                          <p className="text-xs text-muted-foreground leading-snug">
                            Structure your answer: <em>"The graph reveals a <strong>humoral</strong> immune response. Indeed, after the first exposure, the amount of antibodies increases from 0 to 35 a.u. Antibodies are the effector molecules of the humoral immune response."</em>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Model answer */}
                    <div className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
                      <div className="px-5 py-3 border-b border-border/30 bg-gradient-to-r from-primary/5 to-secondary/5 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span className="text-sm font-bold text-foreground">Model Answer</span>
                        <span className="ml-auto text-xs text-muted-foreground">2 / 2</span>
                      </div>
                      <div className="p-5">
                        <div className="rounded-xl border border-primary/20 bg-primary/3 p-4">
                          <p className="text-sm text-foreground/85 leading-relaxed">{DOC_MODEL_ANSWER}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3 justify-end">
                      <Button size="sm" variant="outline" className="rounded-full" onClick={() => setDocImproving(true)}>
                        <Eye className="mr-1.5 h-3.5 w-3.5" />Improve My Answer
                      </Button>
                      <Button size="sm" variant="outline" className="rounded-full text-muted-foreground" onClick={() => { setDocSubmitted(false); setDocScores(null); setDocImproving(false); setStudentAnswer(''); }}>
                        <RotateCcw className="mr-1.5 h-3.5 w-3.5" />New Attempt
                      </Button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.section>

          {/* ── EXAM TIPS ── */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50">
                <Lightbulb className="h-4 w-4 text-amber-600" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Official Exam Action-Verb Tips</h2>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border-l-4 border-amber-500 bg-white border border-border/50 shadow-sm overflow-hidden">
                <div className="bg-amber-50 px-5 py-3 border-b border-amber-100 flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-amber-500 flex items-center justify-center shrink-0"><Lightbulb className="h-3.5 w-3.5 text-white" /></div>
                  <p className="text-sm font-bold text-amber-900">Official Exam Tip: <span className="italic">Indicate &amp; Justify</span></p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4"><strong>Indicate</strong> means state a fact directly and precisely from the document — one clear sentence, no explanation needed. <strong>Justify</strong> means back up that statement with evidence or biological reasoning from the document.</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3"><p className="text-xs font-bold text-red-700 uppercase tracking-wide mb-1.5">❌ Weak answer</p><p className="text-sm text-foreground/70 italic">"It is a secondary response because it is stronger."</p></div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3"><p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-1.5">✓ Improved answer</p><p className="text-sm text-foreground/80 leading-snug">"This is a secondary humoral immune response. The graph shows a faster onset and a peak antibody level of 120 a.u. — three times higher than the primary response — indicating prior sensitisation to the antigen."</p></div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border-l-4 border-primary bg-white border border-border/50 shadow-sm overflow-hidden">
                <div className="bg-primary/6 px-5 py-3 border-b border-primary/12 flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-primary flex items-center justify-center shrink-0"><Info className="h-3.5 w-3.5 text-white" /></div>
                  <p className="text-sm font-bold text-primary">Official Exam Tip: <span className="italic">Explain</span></p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-foreground/80 leading-relaxed mb-3">To <strong>explain</strong>, state the observation and connect it to the biological mechanism. Always link what you observe to why it happens.</p>
                  <div className="bg-primary/5 rounded-xl border border-primary/15 p-3">
                    <p className="text-xs font-bold text-primary uppercase tracking-wide mb-2">Structure of a good explanation</p>
                    <div className="space-y-1.5">
                      {['1. State what you observe: "The antibody concentration rises more rapidly during the secondary response…"', '2. Connect to the mechanism: "…because memory B lymphocytes formed during the first exposure respond quickly without activating naïve lymphocytes again."'].map((line, i) => (
                        <div key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" /><p className="text-xs text-foreground/80 leading-snug">{line}</p></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ══════════════ KNOWLEDGE CHECK QUIZ ══════════════ */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
                <div className="h-5 w-5"><NeuronIcon /></div>
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Quick Knowledge Check</h2>
            </div>
            <QuizSection onContinue={scrollToExamPractice} />
          </motion.section>

          {/* ══════════════ LESSON SUMMARY ══════════════ */}
          <motion.section {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50">
                <ListChecks className="h-4 w-4 text-emerald-700" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Lesson Summary</h2>
            </div>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <div className="p-5 sm:p-6">
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">Six essential concepts you must master for the official Lebanese Biology exam.</p>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {[
                    { n: 1, text: 'Innate immunity acts rapidly and non-specifically', color: '#EA580C', bg: '#FFF7ED', border: '#FED7AA' },
                    { n: 2, text: 'Macrophages perform phagocytosis and antigen presentation', color: '#1D4ED8', bg: '#EFF6FF', border: '#BFDBFE' },
                    { n: 3, text: 'Helper T lymphocytes coordinate the specific immune response', color: '#0D9488', bg: '#F0FDFA', border: '#99F6E4' },
                    { n: 4, text: 'Plasma cells produce specific antibodies', color: '#0369A1', bg: '#F0F9FF', border: '#BAE6FD' },
                    { n: 5, text: 'Cytotoxic T lymphocytes destroy infected cells', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
                    { n: 6, text: 'Memory lymphocytes produce a faster secondary response', color: '#6D28D9', bg: '#F5F3FF', border: '#C4B5FD' },
                  ].map(({ n, text, color, bg, border }) => (
                    <div key={n} className="flex items-start gap-3 rounded-xl p-4 border" style={{ background: bg, borderColor: border }}>
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold shadow-sm" style={{ background: color }}>{n}</div>
                      <p className="text-sm font-semibold leading-snug" style={{ color }}>{text}</p>
                    </div>
                  ))}
                </div>

                {/* Mark complete */}
                <div className={`rounded-xl border-2 p-5 transition-all ${lessonComplete ? 'border-emerald-400 bg-emerald-50' : 'border-dashed border-border bg-muted/30'}`}>
                  {lessonComplete ? (
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 shadow-md shrink-0">
                        <Award className="h-7 w-7 text-white" />
                      </div>
                      <div className="text-center sm:text-left">
                        <p className="font-display text-base font-bold text-emerald-800 mb-0.5">✓ Lesson Completed</p>
                        <p className="text-sm text-emerald-700 leading-snug">Lesson completed. You are ready to practise an official exam question.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted shrink-0">
                        <GraduationCap className="h-7 w-7 text-muted-foreground" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <p className="font-semibold text-foreground mb-0.5">Ready to mark this lesson as complete?</p>
                        <p className="text-sm text-muted-foreground">Your progress will be saved in this browser and your lesson score updated to 100%.</p>
                      </div>
                      <Button
                        className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shrink-0"
                        onClick={handleMarkComplete}
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Mark Lesson as Complete
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.section>

          {/* ══════════════ OFFICIAL EXAM PRACTICE ══════════════ */}
          <motion.section ref={examPracticeRef} {...fadeIn}>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
                <GraduationCap className="h-4 w-4 text-primary" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">Official Exam Practice</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">Apply your knowledge to an exam-style question based on the official Lebanese Grade 12 Biology curriculum.</p>

            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Question label */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/30 bg-gradient-to-r from-primary/5 to-accent/5 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">Immunology Practice — Question 1</h3>
                    <p className="text-xs text-muted-foreground">Primary and Secondary Immune Responses · Document Interpretation</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 border border-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-xs font-semibold text-amber-800">Demonstration — Full question coming soon</span>
                </div>
              </div>

              {/* Scientific document area */}
              <div className="p-5 sm:p-6">
                <div className="rounded-xl border border-border/40 bg-gray-50 overflow-hidden mb-6">
                  {/* Document header */}
                  <div className="bg-white border-b border-border/30 px-4 py-3 flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Scientific Document — Demonstration</p>
                      <p className="font-display text-sm font-bold text-foreground">Figure 1 — Primary and Secondary Immune Responses</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Antibody concentration (a.u.) as a function of time (days) following two antigen exposures</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 shrink-0">Demo content</span>
                  </div>

                  {/* Graph */}
                  <div className="p-4">
                    <ExamPracticeGraph />
                  </div>

                  {/* Graph key data table */}
                  <div className="border-t border-border/30 px-4 py-3 bg-white">
                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: '1st Injection', value: 'Day 0', sub: 'Start of primary response', color: '#EF4444' },
                        { label: 'Primary peak', value: '~30 a.u.', sub: 'Day 14 — slow, moderate rise', color: '#3B82F6' },
                        { label: '2nd Injection', value: 'Day 28', sub: 'Triggers secondary response', color: '#EF4444' },
                        { label: 'Secondary peak', value: '~110 a.u.', sub: 'Day 35 — faster, much stronger', color: '#0EA5E9' },
                        { label: 'Response ratio', value: '~3.7×', sub: 'Secondary vs primary peak', color: '#7C3AED' },
                        { label: 'Mechanism', value: 'Memory cells', sub: 'Rapid re-activation on 2nd exposure', color: '#059669' },
                      ].map(item => (
                        <div key={item.label} className="rounded-lg border border-border/40 p-2.5 bg-muted/30">
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-0.5">{item.label}</p>
                          <p className="text-sm font-bold" style={{ color: item.color }}>{item.value}</p>
                          <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{item.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <ExamPracticeQuestions />
              </div>
            </div>
          </motion.section>

          {/* ── RESTART LESSON ── */}
          <motion.div {...fadeIn} className="rounded-2xl border border-border/50 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-sm font-semibold text-foreground">Reset your progress</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Restart from the beginning. Your quiz score and completion status are always kept.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="rounded-full shrink-0 gap-1.5 text-muted-foreground border-border/60"
                onClick={() => setShowRestartConfirm(true)}
              >
                <RotateCcw className="h-3.5 w-3.5" />Restart Lesson
              </Button>
            </div>

            <AnimatePresence>
              {showRestartConfirm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-amber-200 bg-amber-50"
                >
                  <div className="px-5 py-4 flex items-start gap-3">
                    <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-amber-900 mb-0.5">
                        Do you want to restart the lesson from the beginning?
                      </p>
                      <p className="text-xs text-amber-700 mb-3">
                        Your previous quiz score and completion status will remain saved.
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        <Button
                          size="sm"
                          className="rounded-full bg-amber-600 hover:bg-amber-700 text-white gap-1.5"
                          onClick={handleRestart}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />Restart Lesson
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full border-amber-300 text-amber-800 hover:bg-amber-100"
                          onClick={() => setShowRestartConfirm(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Bottom nav */}
          <motion.div {...fadeIn} className="flex items-center justify-between py-4">
            <Button variant="outline" className="rounded-full" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to My Learning Path
            </Button>
            <div className="text-sm text-muted-foreground">
              Progress: <span className="font-bold text-primary">{displayProgress}%</span> complete
            </div>
          </motion.div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default ImmunologyLesson;
