import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Microscope, Dna, Activity, Brain, Target,
  CheckCircle2, Zap, BookOpen,
  ArrowRight, FileText, Star, Quote,
  Menu, X, FlaskConical, Leaf, BarChart2,
  TrendingUp, Lightbulb, Users, GraduationCap,
  MessageSquare, Eye, ClipboardList, Award
} from 'lucide-react';

/* ─────────────────────────── animation helpers ─────────────────────────── */
const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const slideLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const slideRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

/* ══════════════════════════════════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════════════════════════════════ */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#' },
    { label: 'Features', href: '#features' },
    { label: 'About', href: '#why' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-sm py-3'
            : 'bg-white/80 backdrop-blur-md border-b border-border/30 shadow-sm py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group" onClick={() => setMobileOpen(false)}>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
              <FlaskConical className="h-5 w-5 text-white" />
              <Activity className="absolute -bottom-1 -right-1 h-3.5 w-3.5 text-white/90 bg-accent rounded-full p-0.5" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight leading-tight text-foreground">
              BioMonitor AI{' '}
              <span className="font-normal text-primary">Lebanon</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Button
              className="hidden sm:flex rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
              onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Learning
            </Button>
            <button
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col pt-24 px-8 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-2xl font-display font-semibold text-foreground hover:text-primary transition-colors border-b border-border/40 pb-4"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                size="lg"
                className="mt-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold"
                onClick={() => {
                  setMobileOpen(false);
                  document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Start Learning
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   HERO — Biology learning illustration (SVG-based, no external image)
══════════════════════════════════════════════════════════════════════════ */

/** Inline SVG illustration: student-centric Biology + AI platform */
const BiologyIllustration = () => (
  <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/15 border border-border/40 bg-gradient-to-br from-[hsl(210_33%_98%)] to-[hsl(191_40%_96%)] aspect-[4/3]">

    {/* ── App chrome bar ── */}
    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/30 bg-white/70 backdrop-blur-sm">
      <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
      <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
      <div className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
      <div className="ml-3 h-4 flex-1 max-w-[160px] rounded-full bg-muted/60 flex items-center px-3">
        <span className="text-[9px] text-muted-foreground font-medium truncate">biomonitor.ai/learn</span>
      </div>
      <Badge className="ml-auto text-[9px] px-2 py-0.5 bg-secondary/10 text-secondary border-secondary/20 font-semibold">
        Live
      </Badge>
    </div>

    {/* ── Main content grid ── */}
    <div className="p-4 grid grid-cols-5 grid-rows-3 gap-3 h-[calc(100%-44px)]">

      {/* Panel A — Biology topic list (col 1–2, row 1–2) */}
      <div className="col-span-2 row-span-2 bg-white/80 rounded-2xl border border-border/30 shadow-sm p-3 flex flex-col gap-2 overflow-hidden">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Chapters</p>
        {[
          { icon: Dna, label: 'Molecular Biology', color: 'text-primary bg-primary/10' },
          { icon: Brain, label: 'Nervous System', color: 'text-accent bg-accent/10' },
          { icon: Leaf, label: 'Ecology & Plants', color: 'text-secondary bg-secondary/10' },
          { icon: Target, label: 'Genetics', color: 'text-primary bg-primary/10' },
          { icon: Activity, label: 'Immunity', color: 'text-accent bg-accent/10' },
          { icon: Users, label: 'Reproduction', color: 'text-secondary bg-secondary/10' },
        ].map(({ icon: Icon, label, color }) => (
          <div key={label} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/30 transition-colors">
            <div className={`h-6 w-6 rounded-md flex items-center justify-center flex-shrink-0 ${color}`}>
              <Icon className="h-3.5 w-3.5" />
            </div>
            <span className="text-[11px] font-medium text-foreground/80 leading-tight">{label}</span>
          </div>
        ))}
      </div>

      {/* Panel B — Concept diagram (col 3–5, row 1) */}
      <div className="col-span-3 row-span-1 bg-gradient-to-br from-primary/8 to-accent/8 rounded-2xl border border-primary/10 shadow-sm p-3 flex items-center gap-3 overflow-hidden relative">
        <div className="flex-shrink-0">
          {/* SVG mini-DNA helix */}
          <svg width="48" height="56" viewBox="0 0 48 56" className="opacity-90">
            <defs>
              <linearGradient id="dnaG1" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(211,79%,28%)" />
                <stop offset="100%" stopColor="hsl(191,95%,38%)" />
              </linearGradient>
            </defs>
            {/* Left strand */}
            {[0,1,2,3,4,5].map(i => (
              <circle key={`l${i}`} cx={14 + Math.sin(i * 1.05) * 10} cy={6 + i * 9} r="4" fill="url(#dnaG1)" opacity="0.85" />
            ))}
            {/* Right strand */}
            {[0,1,2,3,4,5].map(i => (
              <circle key={`r${i}`} cx={34 + Math.sin(i * 1.05 + Math.PI) * 10} cy={6 + i * 9} r="4" fill="hsl(165,60%,45%)" opacity="0.75" />
            ))}
            {/* Rungs */}
            {[0,1,2,3,4,5].map(i => (
              <line key={`rng${i}`}
                x1={14 + Math.sin(i * 1.05) * 10} y1={6 + i * 9}
                x2={34 + Math.sin(i * 1.05 + Math.PI) * 10} y2={6 + i * 9}
                stroke="hsl(191,95%,44%)" strokeWidth="1.5" opacity="0.4"
              />
            ))}
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Current Lesson</p>
          <p className="text-sm font-bold text-foreground leading-tight">DNA Replication & Protein Synthesis</p>
          <div className="mt-2 flex gap-1.5">
            <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <span className="text-[9px] text-muted-foreground">68%</span>
          </div>
        </div>
        {/* Decorative cell */}
        <svg className="absolute -right-2 -top-2 opacity-10" width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill="none" stroke="hsl(211,79%,28%)" strokeWidth="2" />
          <circle cx="32" cy="32" r="10" fill="hsl(211,79%,28%)" opacity="0.4" />
          <ellipse cx="22" cy="20" rx="4" ry="3" fill="hsl(165,60%,45%)" opacity="0.6" />
          <ellipse cx="44" cy="42" rx="3" ry="4" fill="hsl(191,95%,44%)" opacity="0.6" />
        </svg>
      </div>

      {/* Panel C — AI Feedback (col 3–4, row 2) */}
      <div className="col-span-2 row-span-1 bg-accent/8 rounded-2xl border border-accent/20 shadow-sm p-3 overflow-hidden">
        <div className="flex items-center gap-1.5 mb-2">
          <Brain className="h-3.5 w-3.5 text-accent flex-shrink-0" />
          <p className="text-[10px] font-bold text-accent uppercase tracking-wide">AI Feedback</p>
        </div>
        <div className="space-y-1.5">
          {[
            { t: 'Scientific accuracy', v: 90, c: 'from-primary to-accent' },
            { t: 'Key vocabulary', v: 75, c: 'from-accent to-secondary' },
            { t: 'Answer structure', v: 82, c: 'from-secondary to-primary' },
          ].map(({ t, v, c }) => (
            <div key={t} className="flex items-center gap-2">
              <span className="text-[9px] text-muted-foreground w-20 shrink-0 leading-tight">{t}</span>
              <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${c}`} style={{ width: `${v}%` }} />
              </div>
              <span className="text-[9px] font-bold text-foreground w-5 text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Panel D — Score card (col 5, row 2) */}
      <div className="col-span-1 row-span-1 bg-white/80 rounded-2xl border border-border/30 shadow-sm p-3 flex flex-col items-center justify-center">
        <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Score</p>
        <p className="text-2xl font-extrabold text-foreground leading-none">18</p>
        <p className="text-[9px] text-muted-foreground">/ 20</p>
        <CheckCircle2 className="h-4 w-4 text-secondary mt-1" />
      </div>

      {/* Panel E — Biology topics row (col 1–5, row 3) */}
      <div className="col-span-5 row-span-1 bg-white/60 rounded-2xl border border-border/20 shadow-sm px-4 py-2.5 flex items-center gap-2 overflow-hidden">
        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider shrink-0">Topics covered:</p>
        <div className="flex gap-1.5 flex-wrap">
          {['Genetics', 'Nervous Regulation', 'Immunity', 'Reproduction', 'Ecology', 'Molecular Bio'].map((t) => (
            <span key={t} className="text-[9px] font-medium px-2 py-0.5 rounded-full bg-primary/8 text-primary border border-primary/15">
              {t}
            </span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1 shrink-0">
          <BarChart2 className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-[9px] text-muted-foreground font-medium">Progress tracked</span>
        </div>
      </div>

    </div>
  </div>
);

const Hero = () => (
  <section className="relative bg-white pt-28 pb-20 lg:pt-36 lg:pb-28" style={{ clipPath: 'inset(0)' }}>

    {/* Background glows */}
    <div className="pointer-events-none absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,hsl(191_95%_44%/0.10),transparent_70%)]" />
    <div className="pointer-events-none absolute -bottom-24 -right-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,hsl(165_60%_45%/0.08),transparent_70%)]" />
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      style={{ backgroundImage: 'radial-gradient(circle, hsl(211 79% 28%) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
    />

    <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

        {/* ── Left: copy ── */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-start">

          {/* Curriculum badge */}
          <motion.div
            variants={fadeIn}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
          >
            <BookOpen className="h-3.5 w-3.5 flex-shrink-0" />
            <span>Grade 12 Life Sciences · Lebanese Official Curriculum</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeIn}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl mb-6"
          >
            Learn Biology.{' '}
            <span className="text-gradient">Improve Every Answer.</span>
            <br />
            Prepare Smarter.
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed mb-3 max-w-xl">
            BioMonitor AI helps Grade 12 students understand Biology, analyze scientific documents,
            master official exam action verbs, and improve their written answers through visual
            learning and intelligent feedback.
          </motion.p>

          {/* Supporting line */}
          <motion.p variants={fadeIn} className="text-sm text-muted-foreground/70 mb-9 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-secondary flex-shrink-0" />
            Designed for Lebanese official Biology exam preparation.
          </motion.p>

          {/* CTAs — three buttons */}
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto mb-12">
            <Button
              size="lg"
              className="h-12 px-7 text-base font-semibold rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Learning
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base font-medium rounded-full border-primary/25 text-primary hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
              onClick={() => document.querySelector('#exam-practice')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <ClipboardList className="mr-2 h-4 w-4 text-accent" />
              Try Exam Practice
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base font-medium rounded-full border-secondary/25 text-secondary hover:bg-secondary/5 hover:border-secondary/40 transition-all duration-200"
              onClick={() => document.querySelector('#ai-correction')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Brain className="mr-2 h-4 w-4" />
              Meet the AI Tutor
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div variants={fadeIn} className="flex items-center gap-6 sm:gap-10 flex-wrap">
            {[
              { value: '6+', label: 'Biology\nChapters', icon: BookOpen },
              { value: 'AI', label: 'Answer\nCorrection', icon: Brain },
              { value: '100%', label: 'Exam\nAligned', icon: Award },
            ].map(({ value, label, icon: Icon }) => (
              <div key={value} className="flex items-center gap-3 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary/15 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground leading-none">{value}</p>
                  <p className="text-xs text-muted-foreground whitespace-pre-line mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: Biology platform illustration ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:block relative"
          style={{ padding: '40px 48px 40px 0' }}
        >
          <BiologyIllustration />

          {/* Floating badge: DNA */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="absolute top-6 -left-4 z-40 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-white/50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary flex-shrink-0">
              <Dna className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide leading-none mb-0.5">Molecular Bio</p>
              <p className="text-xs font-bold text-foreground">DNA & Genetics</p>
            </div>
          </motion.div>

          {/* Floating badge: Document analysis */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute bottom-6 -left-4 z-40 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-white/50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/15 text-secondary flex-shrink-0">
              <FileText className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide leading-none mb-0.5">Document Analysis</p>
              <p className="text-xs font-bold text-foreground">Official Exam Style</p>
            </div>
          </motion.div>

          {/* Floating AI score badge */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="absolute top-1/2 -translate-y-1/2 -right-4 z-40 glass-card rounded-2xl px-4 py-3 shadow-xl border border-white/50 min-w-[108px]"
          >
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-2">AI Score</p>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-3xl font-extrabold text-foreground leading-none">18</span>
              <span className="text-sm text-muted-foreground mb-0.5">/ 20</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
              <div className="h-full w-[90%] rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <p className="text-[10px] text-secondary font-semibold mt-1.5 text-right">Excellent ✓</p>
          </motion.div>
        </motion.div>

      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════════════════════════
   FEATURE CARDS — 4 cards
══════════════════════════════════════════════════════════════════════════ */
const FeatureCards = () => {
  const cards = [
    {
      icon: Eye,
      color: 'text-primary bg-primary/10',
      border: 'border-primary/15',
      tag: 'Visual Learning',
      title: 'Visual Biology Lessons',
      desc: 'Understand complex biological concepts through diagrams, images, animations, and short explanations.',
      points: ['Annotated scientific diagrams', 'Step-by-step process breakdowns', 'Interactive concept maps'],
    },
    {
      icon: MessageSquare,
      color: 'text-accent bg-accent/10',
      border: 'border-accent/15',
      tag: 'AI Correction',
      title: 'Smart Answer Correction',
      desc: 'Paste or write your answer and receive structured feedback on scientific accuracy, missing ideas, vocabulary, and answer quality.',
      points: ['Missing keyword detection', 'Scientific terminology check', 'Structure & logic feedback'],
    },
    {
      icon: ClipboardList,
      color: 'text-secondary bg-secondary/10',
      border: 'border-secondary/15',
      tag: 'Exam Prep',
      title: 'Official Exam Preparation',
      desc: 'Practise Lebanese-style Biology questions, analyze documents, and master the action verbs used in official exams.',
      points: ['Document-based questions', 'Action verb mastery', 'Official marking scheme rubrics'],
    },
    {
      icon: TrendingUp,
      color: 'text-primary bg-primary/10',
      border: 'border-primary/15',
      tag: 'Progress',
      title: 'Personalized Progress',
      desc: 'Identify your strengths, repeated mistakes, weak lessons, and the skills you should practise next.',
      points: ['Weakness detection per chapter', 'Repeated mistake tracking', 'Recommended next steps'],
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Platform Features</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Succeed in Biology
          </h2>
          <p className="text-muted-foreground text-lg">
            From visual learning to AI-powered correction — all tools built specifically for Grade 12 Life Sciences.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Card className={`h-full flex flex-col border ${card.border} bg-gradient-to-b from-background to-muted/20 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group`}>
                  <CardHeader className="pb-3">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${card.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className="w-fit text-[10px] px-2 py-0.5 font-semibold mb-2 border-border/50">
                      {card.tag}
                    </Badge>
                    <CardTitle className="text-lg leading-tight">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col gap-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                    <ul className="space-y-2 mt-auto">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-secondary mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-foreground/75">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   WHY BIOMONITOR AI — mission section
══════════════════════════════════════════════════════════════════════════ */
const WhyBioMonitor = () => (
  <section id="why" className="py-24 bg-primary/5">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left text */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.div variants={fadeIn}>
            <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">Our Mission</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Why BioMonitor AI?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Many students understand Biology lessons but lose marks because they struggle to interpret
              documents, use scientific evidence, apply action verbs, and organize complete answers.
              BioMonitor AI connects learning, practice, correction, and progress monitoring in one platform.
            </p>
          </motion.div>

          {/* 4 pillars */}
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Eye, title: 'Learn visually', desc: 'Biological concepts explained through diagrams and animations.' },
              { icon: FileText, title: 'Practise documents', desc: 'Document-based questions that mirror official exam style.' },
              { icon: CheckCircle2, title: 'Improve answers', desc: 'AI corrects every answer against the official marking scheme.' },
              { icon: TrendingUp, title: 'Monitor progress', desc: 'Track repeated mistakes and focus your revision where it matters.' },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeIn} className="flex gap-3 p-4 rounded-2xl bg-background border border-border/40 shadow-sm">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">{title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — topic scope visual */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideRight}
          className="relative"
        >
          <div className="rounded-3xl bg-gradient-to-br from-primary/8 to-accent/8 border border-primary/10 p-8 shadow-xl">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">Grade 12 Life Sciences — Topics Covered</p>
            <div className="space-y-3">
              {[
                { chapter: 'Molecular Biology', topics: 'DNA, RNA, protein synthesis, enzyme regulation', pct: 88, color: 'from-primary to-accent' },
                { chapter: 'Genetics', topics: 'Heredity, mutations, genetic disorders, karyotype', pct: 84, color: 'from-accent to-secondary' },
                { chapter: 'Nervous Regulation', topics: 'Neuron, synapse, reflex arc, nervous system', pct: 80, color: 'from-secondary to-primary' },
                { chapter: 'Immunity', topics: 'Humoral & cell-mediated, vaccines, blood groups', pct: 92, color: 'from-primary to-accent' },
                { chapter: 'Reproduction', topics: 'Gametogenesis, hormonal cycles, embryology', pct: 76, color: 'from-accent to-secondary' },
                { chapter: 'Ecology & Environment', topics: 'Ecosystems, energy flow, environmental impact', pct: 70, color: 'from-secondary to-primary' },
              ].map(({ chapter, topics, pct, color }) => (
                <div key={chapter}>
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-sm font-semibold text-foreground">{chapter}</p>
                    <span className="text-xs text-muted-foreground">{pct}% complete</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1.5">{topics}</p>
                  <div className="h-1.5 rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════════════════════════
   MORE THAN A BIOLOGY TUTOR
══════════════════════════════════════════════════════════════════════════ */
const MoreThanTutor = () => {
  const points = [
    { icon: Eye, title: 'Learn biological concepts visually', color: 'bg-primary/10 text-primary' },
    { icon: FileText, title: 'Practise document-based questions', color: 'bg-accent/10 text-accent' },
    { icon: CheckCircle2, title: 'Improve official exam answers', color: 'bg-secondary/10 text-secondary' },
    { icon: TrendingUp, title: 'Monitor progress and repeated mistakes', color: 'bg-primary/10 text-primary' },
  ];

  return (
    <section className="py-20 bg-[#0a192f] text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/15 rounded-full blur-[120px] pointer-events-none opacity-40" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeIn}>
              <Badge className="mb-5 bg-accent/15 text-accent border-accent/20">One Platform. All Tools.</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">
                More Than a Biology Tutor
              </h2>
              <p className="text-blue-200 text-lg leading-relaxed mb-8">
                BioMonitor AI is a complete Biology learning ecosystem — combining concept mastery,
                exam practice, intelligent correction, and personalized guidance in one place.
              </p>
            </motion.div>

            <div className="space-y-4">
              {points.map(({ icon: Icon, title, color }, i) => (
                <motion.div
                  key={title}
                  variants={fadeIn}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/8 transition-colors"
                >
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-white font-medium">{title}</p>
                  <CheckCircle2 className="ml-auto h-4 w-4 text-secondary/70 flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side — Biology topics pills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="flex flex-col gap-6"
          >
            <div className="rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-6">Useful across all Biology topics</p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  'Genetics', 'Immunity', 'Nervous Regulation', 'Molecular Biology',
                  'Reproduction', 'Ecology', 'Cell Division', 'Enzyme Kinetics',
                  'Hormonal Cycles', 'DNA Replication', 'Protein Synthesis', 'Blood Groups',
                  'Reflex Arc', 'Neurotransmitters', 'Gametogenesis', 'Ecosystems',
                ].map((topic, i) => (
                  <motion.span
                    key={topic}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/8 text-blue-200 border border-white/10 hover:bg-white/15 hover:text-white transition-colors cursor-default"
                  >
                    {topic}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Mini stat cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { v: '6+', l: 'Biology\nChapters', icon: BookOpen },
                { v: 'AI', l: 'Answer\nFeedback', icon: Brain },
                { v: '∞', l: 'Practice\nQuestions', icon: ClipboardList },
              ].map(({ v, l, icon: Icon }) => (
                <div key={v} className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <Icon className="h-5 w-5 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-extrabold text-white">{v}</p>
                  <p className="text-[10px] text-blue-300 whitespace-pre-line mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   AI CORRECTION — updated to general biology
══════════════════════════════════════════════════════════════════════════ */
const AICorrection = () => (
  <section id="ai-correction" className="py-24 bg-background overflow-hidden relative">
    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Built for Official Exams</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">How AI Answer Correction Works</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Don't just memorize — practice applying your knowledge. Our AI grades your written answers
            against the requirements of the Lebanese official marking scheme, across all Biology chapters.
          </p>

          <div className="space-y-6">
            {[
              { num: '01', title: 'Choose a Biology Question', desc: 'Select from any chapter: genetics, nervous system, immunity, reproduction, ecology, and more.' },
              { num: '02', title: 'Write Your Answer', desc: 'Construct your explanation using proper biological terminology and logical sequence.' },
              { num: '03', title: 'AI Analyzes Your Response', desc: 'The engine checks for key terms, action verb usage, scientific accuracy, and logical flow.' },
              { num: '04', title: 'Receive Specific Feedback', desc: 'Instant corrections highlighting missing keywords, incomplete ideas, and structural improvements.' },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold font-display">
                  {step.num}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">{step.title}</h4>
                  <p className="text-muted-foreground mt-1 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-6 shadow-2xl shadow-primary/10 border border-primary/10"
          >
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/50">
              <FileText className="h-5 w-5 text-primary" />
              <span className="font-semibold text-sm">Practice: Genetics — Session 2023</span>
            </div>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Question:</p>
                <p className="text-sm text-foreground/90">Explain the mechanism of semi-conservative DNA replication, naming the enzymes involved at each stage.</p>
              </div>

              <div className="bg-background border border-border p-4 rounded-lg">
                <p className="text-sm font-medium mb-2 text-muted-foreground">Your Answer:</p>
                <p className="text-sm text-foreground">DNA unwinds and each strand serves as a template. New bases are added to form two new identical molecules.</p>
              </div>

              <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-accent" />
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-4 w-4 text-accent" />
                  <p className="text-sm font-bold text-accent">AI Feedback (3/6 points)</p>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  Your answer captures the basic idea but is missing required mechanisms and enzymes.<br /><br />
                  <span className="font-semibold text-destructive">Missing points:</span><br />
                  1. Name <span className="font-mono text-xs bg-muted px-1">helicase</span> (unwinds the double helix) and <span className="font-mono text-xs bg-muted px-1">DNA polymerase III</span> (adds nucleotides 5'→3').<br />
                  2. Mention <span className="font-mono text-xs bg-muted px-1">primase</span> (lays RNA primer) and <span className="font-mono text-xs bg-muted px-1">ligase</span> (joins Okazaki fragments on the lagging strand).
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════════════════════════
   EXAM PRACTICE QUESTION BANK — multi-topic
══════════════════════════════════════════════════════════════════════════ */
const QuestionBank = () => {
  const questions = [
    {
      type: 'Document Analysis',
      marks: '7 marks',
      difficulty: 'Medium',
      color: 'bg-primary/10 text-primary border-primary/20',
      q: 'Analyze the electrophoresis gel provided and deduce the genotype of each individual. Justify your answers using the banding patterns.',
      tags: ['Genetics', 'Gel Electrophoresis', 'Deduction'],
    },
    {
      type: 'Explanatory Question',
      marks: '6 marks',
      difficulty: 'Medium',
      color: 'bg-accent/10 text-accent border-accent/20',
      q: 'Explain the role of the synapse in transmitting a nerve impulse from a pre-synaptic neuron to a post-synaptic neuron.',
      tags: ['Nervous System', 'Neurotransmitter', 'Synapse'],
    },
    {
      type: 'Case Study Analysis',
      marks: '8 marks',
      difficulty: 'Hard',
      color: 'bg-secondary/10 text-secondary border-secondary/20',
      q: 'A patient is diagnosed with Type 1 diabetes. Using your knowledge of hormonal regulation, explain the physiological consequences and the role of insulin.',
      tags: ['Hormones', 'Pancreas', 'Homeostasis'],
    },
  ];

  return (
    <section id="exam-practice" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Question Bank</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Exam Practice Across All Chapters</h2>
            <p className="text-muted-foreground text-lg">
              Questions structured exactly like the Lebanese Baccalaureate Biology exam — genetics, nervous system,
              immunity, reproduction, ecology, and molecular biology.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 bg-background">View Full Question Bank</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {questions.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full flex flex-col hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-background shadow-sm border-border text-foreground font-normal">
                      {q.difficulty} — {q.marks}
                    </Badge>
                    <Badge className={q.color} variant="outline">{q.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-foreground font-medium leading-relaxed mb-6">"{q.q}"</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {q.tags.map(tag => (
                      <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">{tag}</span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4 bg-muted/10">
                  <Button variant="ghost" className="w-full text-primary justify-between hover:bg-primary/5">
                    Try Answering <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   CURRICULUM ALIGNMENT
══════════════════════════════════════════════════════════════════════════ */
const CurriculumAlignment = () => (
  <section id="curriculum" className="py-20 bg-background border-y border-border/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center gap-12 bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10">
        <div className="md:w-1/3 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Emblem_of_Lebanon.svg/400px-Emblem_of_Lebanon.svg.png"
              alt="Lebanese Curriculum"
              className="w-40 h-40 object-contain relative z-10 opacity-80 mix-blend-multiply dark:mix-blend-screen dark:opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <Badge className="mb-4 bg-primary text-primary-foreground">Curriculum Alignment</Badge>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Aligned with the Lebanese Ministry of Education Life Sciences Programme
          </h2>
          <p className="text-muted-foreground mb-6 text-lg">
            BioMonitor AI covers the complete Grade 12 Life Sciences (SV) official syllabus — from
            molecular biology and genetics to nervous regulation, immunity, reproduction, and ecology.
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {[
              'All Grade 12 SV chapters covered',
              'CRDP official terminology enforced',
              'Specific learning objectives matched',
              'Exam-style document analysis questions',
              'Official action verb mastery',
              'Past exam questions & marking schemes',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="font-medium text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════════════════════════
   TESTIMONIALS — general biology
══════════════════════════════════════════════════════════════════════════ */
const Testimonials = () => {
  const reviews = [
    {
      text: 'I was confusing meiosis with mitosis for months. The visual diagrams explained the differences clearly, and the AI pointed out the exact keywords the examiner expects.',
      author: 'Nour M.',
      school: 'Grade 12 SV Student, Beirut',
    },
    {
      text: 'The AI corrected my genetics question and showed that I forgot to mention "independent assortment." I would have lost 3 points without that feedback.',
      author: 'Elie K.',
      school: 'Grade 12 SV Student, Byblos',
    },
    {
      text: 'I practised document analysis questions every day for two weeks. BioMonitor AI taught me how to read graphs and extract the right biological evidence. My answers improved completely.',
      author: 'Sarah A.',
      school: 'Grade 12 SV Student, Sidon',
    },
  ];

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Loved by Lebanese Students</h2>
          <p className="text-muted-foreground text-lg">See how BioMonitor AI is changing Biology exam preparation.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="h-full bg-background border-border shadow-sm">
                <CardContent className="pt-8">
                  <Quote className="h-8 w-8 text-primary/20 mb-4" />
                  <p className="text-foreground/90 italic mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{review.author}</p>
                      <p className="text-xs text-muted-foreground">{review.school}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   FAQ — general biology + platform
══════════════════════════════════════════════════════════════════════════ */
const FAQ = () => {
  const faqs = [
    {
      q: 'Which Biology chapters does BioMonitor AI cover?',
      a: 'BioMonitor AI covers the full Grade 12 Life Sciences (SV) curriculum: Molecular Biology, Genetics, Nervous Regulation, Immunity, Human Reproduction, and Ecology — all aligned with the Lebanese CRDP official programme.',
    },
    {
      q: 'How does AI answer correction work?',
      a: 'You write or paste your answer to a Biology question. The AI analyzes your response against the official Lebanese marking scheme — checking for required keywords, action verb usage, scientific accuracy, logical structure, and missing concepts. You receive specific, actionable feedback.',
    },
    {
      q: 'What are "action verbs" and why do they matter in the exam?',
      a: 'Lebanese Biology exams use specific action verbs (e.g., "explain", "compare", "justify", "deduce") that define exactly what the examiner expects. Many students lose marks by answering the wrong way. BioMonitor AI helps you master what each verb requires.',
    },
    {
      q: 'What is document-based question practice?',
      a: 'Official Lebanese Biology exams include scientific documents — graphs, tables, diagrams, and experimental data. BioMonitor AI trains you to read, interpret, and extract biological evidence from these documents, a critical exam skill.',
    },
    {
      q: 'Can BioMonitor AI replace my teacher?',
      a: 'No — it complements your teacher and textbook. BioMonitor AI is designed for self-study, revision, and exam practice. It gives you the feedback and repetition needed to consolidate what you learn in class.',
    },
    {
      q: 'Is BioMonitor AI aligned with past official exam questions?',
      a: 'Yes. Our question bank is built from and inspired by official Lebanese Baccalaureate Biology exams. The AI correction engine is calibrated against real official marking schemes (barems) from past sessions.',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about the platform and how it works.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/50 py-2">
              <AccordionTrigger className="text-left font-medium text-lg hover:text-primary transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4 text-base">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   FINAL CTA
══════════════════════════════════════════════════════════════════════════ */
const FinalCTA = () => (
  <section id="cta" className="py-24 relative overflow-hidden bg-primary text-primary-foreground">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <GraduationCap className="h-12 w-12 mx-auto mb-6 text-primary-foreground/80" />
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Ready to Prepare Smarter?
        </h2>
        <p className="text-xl text-primary-foreground/80 mb-10">
          Join Lebanese Grade 12 students who are learning Biology, improving every answer,
          and walking into their official exam with real confidence.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <Input
            type="email"
            placeholder="Enter your email address"
            className="h-14 bg-background/10 border-primary-foreground/20 text-white placeholder:text-primary-foreground/50 focus-visible:ring-primary-foreground/30"
          />
          <Button type="submit" size="lg" className="h-14 px-8 bg-white text-primary hover:bg-white/90 whitespace-nowrap font-semibold">
            Get Early Access
          </Button>
        </form>
        <p className="mt-5 text-sm text-primary-foreground/60">
          Free to start. Designed for Lebanese Grade 12 SV students.
        </p>
      </motion.div>
    </div>
  </section>
);

/* ══════════════════════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════════════════════ */
const Footer = () => (
  <footer className="bg-background py-12 border-t border-border">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <FlaskConical className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">BioMonitor AI</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4 max-w-xs">
            The intelligent study companion built for the Lebanese Grade 12 Life Sciences curriculum — learn, practise, correct, and progress.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Biology Chapters</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {['Molecular Biology', 'Genetics', 'Nervous Regulation', 'Immunity', 'Reproduction', 'Ecology'].map((ch) => (
              <li key={ch}><a href="#" className="hover:text-primary transition-colors">{ch}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-primary transition-colors">Visual Lessons</a></li>
            <li><a href="#ai-correction" className="hover:text-primary transition-colors">AI Answer Correction</a></li>
            <li><a href="#exam-practice" className="hover:text-primary transition-colors">Exam Practice</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Progress Tracking</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Study Tips</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Connect</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} BioMonitor AI Lebanon. All rights reserved.
        </p>
        <Badge variant="outline" className="text-xs font-normal border-border">
          Made for Grade 12 SV Students · Lebanese Baccalaureate
        </Badge>
      </div>
    </div>
  </footer>
);

/* ══════════════════════════════════════════════════════════════════════════
   PAGE ASSEMBLY
══════════════════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <FeatureCards />
        <WhyBioMonitor />
        <MoreThanTutor />
        <AICorrection />
        <QuestionBank />
        <CurriculumAlignment />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
