import React, { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Shield, Microscope, Dna, Activity, Brain, Target, 
  CheckCircle2, ChevronRight, Zap, BookOpen, 
  ArrowRight, Search, FileText, Share2, PlayCircle, Star, Quote,
  Menu, X, FlaskConical
} from 'lucide-react';

import heroImg from '@assets/generated_images/hero-immune-cells.jpg';
import humoralImg from '@assets/generated_images/humoral-immunity.jpg';
import cellMediatedImg from '@assets/generated_images/cell-mediated.jpg';

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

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
    { label: 'Features', href: '#concepts' },
    { label: 'About', href: '#curriculum' },
  ];

  return (
    <>
      <nav
        data-testid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-sm py-3'
            : 'bg-white/80 backdrop-blur-md border-b border-border/30 shadow-sm py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo + App name */}
          <a
            href="#"
            data-testid="nav-logo"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            {/* Icon badge: two overlapping icons to suggest biology + AI */}
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
              <FlaskConical className="h-5 w-5 text-white" />
              <Activity className="absolute -bottom-1 -right-1 h-3.5 w-3.5 text-white/90 bg-accent rounded-full p-0.5" />
            </div>
            <span
              className={`font-display text-lg font-bold tracking-tight leading-tight transition-colors ${
                scrolled ? 'text-foreground' : 'text-white drop-shadow'
              }`}
            >
              BioMonitor AI{' '}
              <span className={`font-normal ${scrolled ? 'text-primary' : 'text-accent'}`}>
                Lebanon
              </span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Button
              data-testid="nav-cta"
              className="hidden sm:flex rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
              onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Learning
            </Button>

            {/* Mobile hamburger */}
            <button
              data-testid="nav-mobile-toggle"
              className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'}`}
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
                  data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
                  className="text-2xl font-display font-semibold text-foreground hover:text-primary transition-colors border-b border-border/40 pb-4"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                data-testid="mobile-nav-cta"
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

const Hero = () => (
  <section className="relative bg-white pt-28 pb-20 lg:pt-36 lg:pb-28" style={{ clipPath: 'inset(0)' }}>

    {/* ── Background layers ── */}
    {/* Soft radial glow top-left */}
    <div className="pointer-events-none absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,hsl(191_95%_44%/0.12),transparent_70%)]" />
    {/* Teal glow bottom-right */}
    <div className="pointer-events-none absolute -bottom-24 -right-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,hsl(165_60%_45%/0.10),transparent_70%)]" />
    {/* Subtle dot grid */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage: 'radial-gradient(circle, hsl(211 79% 28%) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    />

    <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

        {/* ── Left column: copy ── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-start"
        >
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
            Master the{' '}
            <span className="text-gradient">Immune Response</span>
            <br />
            with AI-Powered Precision
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeIn}
            className="text-lg text-muted-foreground leading-relaxed mb-3 max-w-xl"
          >
            The only study platform built specifically for Lebanese Baccalaureate Biology —
            interactive diagrams, step-by-step immunity pathways, and AI that corrects your
            exam answers against the official marking scheme.
          </motion.p>

          {/* Micro-proof line */}
          <motion.p variants={fadeIn} className="text-sm text-muted-foreground/70 mb-9 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-secondary flex-shrink-0" />
            Aligned with the CRDP official biology programme · Humoral &amp; cell-mediated immunity
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-12">
            <Button
              size="lg"
              className="h-13 px-8 text-base font-semibold rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Learning Free
              <ArrowRight className="ml-2 h-4.5 w-4.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-13 px-8 text-base font-medium rounded-full border-primary/25 text-primary hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
              onClick={() => document.querySelector('#ai-correction')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Zap className="mr-2 h-4.5 w-4.5 text-accent" />
              See AI Correction
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 sm:gap-10 flex-wrap"
          >
            {[
              { value: '2', label: 'Immunity\nPathways', icon: Shield },
              { value: '40+', label: 'Concept\nCards', icon: Microscope },
              { value: 'AI', label: 'Answer\nCorrection', icon: Brain },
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

        {/* ── Right column: visual card ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:block relative"
          style={{ padding: '40px 48px 40px 0' }}
        >
          {/* Image card — overflow-hidden stays here, badges are siblings OUTSIDE */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/15 border border-white/60 ring-1 ring-primary/10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-secondary/20 z-10 mix-blend-multiply pointer-events-none" />
            <img
              src={heroImg}
              alt="Microscopic view of immune cells"
              className="w-full aspect-[4/3] object-cover object-center"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-foreground/80 to-transparent px-6 py-5 pointer-events-none">
              <p className="text-white/70 text-[10px] font-semibold tracking-[0.15em] uppercase mb-1">Scanning Electron Microscopy</p>
              <p className="text-white text-sm font-semibold">Human Lymphocytes engaging a target cell</p>
            </div>
          </div>

          {/* Badge: Humoral — top-left */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="absolute top-6 -left-4 z-40 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-white/50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent flex-shrink-0">
              <Target className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide leading-none mb-0.5">Humoral Immunity</p>
              <p className="text-xs font-bold text-foreground">B-cell Activation</p>
            </div>
          </motion.div>

          {/* Badge: Cell-Mediated — bottom-left */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute bottom-6 -left-4 z-40 glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-white/50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/15 text-secondary flex-shrink-0">
              <Dna className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide leading-none mb-0.5">Cell-Mediated</p>
              <p className="text-xs font-bold text-foreground">TC Cytotoxicity</p>
            </div>
          </motion.div>

          {/* Badge: AI Score — right, vertically centred */}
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

const TwoPillars = () => (
  <section id="pillars" className="py-24 bg-background">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">The Two Pillars of the Immune Response</h2>
        <p className="text-muted-foreground text-lg">
          Master the specific mechanisms of self-defense. Our interactive models clarify the distinction and cooperation between the two main branches of specific immunity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <Card className="h-full overflow-hidden border-accent/20 bg-gradient-to-br from-background to-accent/5 shadow-lg shadow-accent/5">
            <div className="aspect-[4/3] overflow-hidden relative">
              <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10"></div>
              <img src={humoralImg} alt="Humoral Immunity Diagram" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">المناعة الخلطية</Badge>
                <Target className="h-5 w-5 text-accent" />
              </div>
              <CardTitle className="text-2xl text-foreground">Humoral Immunity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Defense mediated by macromolecules in extracellular fluids. B-lymphocytes recognize specific antigens and differentiate into plasma cells that secrete highly specific antibodies.
              </p>
              <ul className="space-y-2">
                {['B-lymphocyte activation & clonal selection', 'Differentiation into Plasma & Memory B-cells', 'Secretion of Y-shaped antibodies', 'Formation of Antigen-Antibody complexes'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="h-full overflow-hidden border-secondary/20 bg-gradient-to-br from-background to-secondary/5 shadow-lg shadow-secondary/5">
            <div className="aspect-[4/3] overflow-hidden relative">
              <div className="absolute inset-0 bg-secondary/20 mix-blend-overlay z-10"></div>
              <img src={cellMediatedImg} alt="Cell-Mediated Immunity Diagram" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-secondary/10 text-secondary hover:bg-secondary/20 border-secondary/20">المناعة الخلوية</Badge>
                <Activity className="h-5 w-5 text-secondary" />
              </div>
              <CardTitle className="text-2xl text-foreground">Cell-Mediated Immunity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Direct cellular defense against intracellular pathogens. T-lymphocytes identify and destroy virus-infected cells, cancer cells, and foreign grafts.
              </p>
              <ul className="space-y-2">
                {['T-lymphocyte antigen recognition', 'T-Helper activation via Interleukins', 'T-Cytotoxic differentiation and proliferation', 'Direct target cell destruction via Apoptosis'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  </section>
);

const KeyConcepts = () => {
  const concepts = [
    { title: "Antigens & Antibodies", desc: "Understand structure, specificity, and the critical lock-and-key recognition mechanism.", icon: Shield },
    { title: "B-Lymphocyte Activation", desc: "Master the process of clonal selection and activation in response to antigens.", icon: Zap },
    { title: "Plasma & Memory B-Cells", desc: "Differentiate between short-lived antibody factories and long-term immunity cells.", icon: Dna },
    { title: "T-Helper Cells & Interleukins", desc: "The command center of immunity: how T-helpers orchestrate the entire specific response.", icon: Brain },
    { title: "T-Cytotoxic & Apoptosis", desc: "The precise mechanism by which Tc cells eliminate infected cells without damaging neighbors.", icon: Target },
    { title: "Primary vs Secondary Response", desc: "Analyze graphical data showing the speed and magnitude differences in immune reactions.", icon: Activity },
    { title: "Vaccines & Immunological Memory", desc: "The biological basis of immunization and how we train the immune system.", icon: Search },
    { title: "ABO Blood & Rejection", desc: "Bonus: Apply immunity concepts to blood transfusions and organ transplants.", icon: CheckCircle2 }
  ];

  return (
    <section id="concepts" className="py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Key Concepts Covered</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need for the "Self-Defense" chapter of the Lebanese Grade 12 Biology curriculum.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {concepts.map((concept, i) => {
            const Icon = concept.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Card className="h-full border-border/50 bg-background/50 backdrop-blur-sm hover:bg-card hover:shadow-md transition-all duration-300 group cursor-default">
                  <CardHeader className="pb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{concept.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{concept.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

const AICorrection = () => (
  <section id="ai-correction" className="py-24 bg-background overflow-hidden relative">
    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
    
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Built for Official Exams</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">How AI Correction Works</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Don't just memorize — practice applying your knowledge. Our AI grades your written answers against the strict requirements of the Lebanese official marking scheme.
          </p>
          
          <div className="space-y-6">
            {[
              { num: "01", title: "Read an Official Question", desc: "Tackle a real exam scenario, e.g., 'Explain the role of T-cytotoxic cells in eliminating virus-infected cells.'" },
              { num: "02", title: "Type Your Answer", desc: "Construct your explanation using proper biological terminology and logical sequence." },
              { num: "03", title: "AI Analyzes Against Marking Scheme", desc: "The engine checks for key terms, logical flow, and scientific accuracy." },
              { num: "04", title: "Instant, Specific Feedback", desc: "Receive immediate corrections highlighting missing keywords and structural improvements." }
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
              <span className="font-semibold text-sm">Practice: Exercise 2 (2022, Session 1)</span>
            </div>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Question:</p>
                <p className="text-sm text-foreground/90">Explain the mechanism of action of T-cytotoxic cells against the virus-infected cell.</p>
              </div>
              
              <div className="bg-background border border-border p-4 rounded-lg">
                <p className="text-sm font-medium mb-2 text-muted-foreground">Your Answer:</p>
                <p className="text-sm text-foreground">The T-cytotoxic cell binds to the infected cell and destroys it so the virus cannot spread.</p>
              </div>
              
              <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-accent"></div>
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-4 w-4 text-accent" />
                  <p className="text-sm font-bold text-accent">AI Feedback (2/4 points)</p>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  Your answer is partially correct but lacks specific biological mechanisms required by the marking scheme. <br/><br/>
                  <span className="font-semibold text-destructive">Missing points:</span><br/>
                  1. You must mention <span className="font-mono text-xs bg-muted px-1">double recognition</span> of the viral peptide and HLA class I.<br/>
                  2. You must specify the secretion of <span className="font-mono text-xs bg-muted px-1">perforins and granzymes</span> causing lysis/apoptosis.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const QuestionBank = () => {
  const questions = [
    { 
      type: "Compare & Contrast", 
      marks: "6 marks", 
      difficulty: "Medium",
      color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      q: "Distinguish between humoral and cell-mediated immune responses. Include the role of each type of lymphocyte.",
      tags: ["B-cells", "T-cells", "Effector mechanisms"]
    },
    { 
      type: "Explanatory Diagram", 
      marks: "8 marks", 
      difficulty: "Complex",
      color: "bg-primary/10 text-primary border-primary/20",
      q: "Using a detailed annotated diagram, explain the clonal selection theory as it applies to B-lymphocytes upon first exposure to an antigen.",
      tags: ["Clonal Selection", "Primary Response"]
    },
    { 
      type: "Case Study Analysis", 
      marks: "7 marks", 
      difficulty: "Hard",
      color: "bg-secondary/10 text-secondary-foreground dark:text-secondary border-secondary/20",
      q: "A patient with blood type O receives a transfusion of blood type A. Explain the molecular and cellular immune reaction that follows this error.",
      tags: ["ABO System", "Agglutination", "Antibodies"]
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Exam Question Bank Preview</h2>
            <p className="text-muted-foreground text-lg">
              Practice with questions structured exactly like the Lebanese Baccalaureate exams, complete with detailed rubrics.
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
                      <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                        {tag}
                      </span>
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

const VisualTimeline = () => {
  const steps = [
    { title: "Antigen Entry", desc: "Pathogen breaches physical barriers." },
    { title: "Phagocytosis", desc: "Macrophage engulfs the pathogen." },
    { title: "Presentation", desc: "Macrophage presents antigen via HLA class II." },
    { title: "Recognition", desc: "Specific T-helper cell recognizes the complex." },
    { title: "Activation", desc: "Interleukins activate specific B-cells." },
    { title: "Clonal Expansion", desc: "B-cells multiply rapidly." },
    { title: "Differentiation", desc: "Formation of Plasma and Memory cells." },
    { title: "Secretion", desc: "Plasma cells release specific antibodies." },
    { title: "Neutralization", desc: "Antigen-antibody complexes form." }
  ];

  return (
    <section className="py-24 bg-[#0a192f] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[100px] pointer-events-none opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">Visual Learning Timeline</h2>
          <p className="text-blue-200 text-lg">
            A step-by-step molecular journey of the Humoral Immune Response.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-blue-900/50 -translate-y-1/2 hidden md:block"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-9 gap-4 md:gap-0 relative">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col items-center text-center relative ${
                  i % 2 === 0 ? 'md:-mt-24' : 'md:mt-24'
                }`}
              >
                {/* Connector vertical line for alternating pattern */}
                <div className={`hidden md:block absolute left-1/2 w-px bg-accent/30 ${
                  i % 2 === 0 ? 'top-[4rem] h-[3.5rem]' : 'bottom-[4rem] h-[3.5rem]'
                }`}></div>
                
                <div className="w-10 h-10 rounded-full bg-[#112240] border-2 border-accent flex items-center justify-center text-accent font-bold text-sm mb-3 z-10 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                  {i + 1}
                </div>
                <div className="bg-[#112240]/80 backdrop-blur-sm border border-blue-800/50 p-3 rounded-lg w-full max-w-[140px]">
                  <h4 className="text-xs font-bold text-white mb-1 leading-tight">{step.title}</h4>
                  <p className="text-[10px] text-blue-300 leading-tight">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CurriculumAlignment = () => (
  <section id="curriculum" className="py-20 bg-background border-y border-border/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center gap-12 bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10">
        <div className="md:w-1/3 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Emblem_of_Lebanon.svg/400px-Emblem_of_Lebanon.svg.png" 
              alt="Lebanese Curriculum" 
              className="w-40 h-40 object-contain relative z-10 opacity-80 mix-blend-multiply dark:mix-blend-screen dark:opacity-50 grayscale hover:grayscale-0 transition-all duration-500" 
              onError={(e) => e.currentTarget.style.display = 'none'}
            />
          </div>
        </div>
        <div className="md:w-2/3">
          <Badge className="mb-4 bg-primary text-primary-foreground">Curriculum Alignment</Badge>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Aligned with the Lebanese Ministry of Education Life Sciences Program</h2>
          <p className="text-muted-foreground mb-6 text-lg">
            BioMonitor AI doesn't teach generic biology. Everything is precisely calibrated for the Grade 12 Life Sciences (SV) official exam.
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {[
              "Part 3: Immunity (الدفاع عن الذات)", 
              "Specific Learning Objectives matched", 
              "Official terminology strictly enforced", 
              "Exam-style document analysis questions"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const reviews = [
    {
      text: "I finally understood the difference between humoral and cell-mediated immunity after using the visual diagrams. The distinction between B and T cells makes sense now.",
      author: "Nour M.",
      school: "Grade 12 SV Student, Beirut"
    },
    {
      text: "The AI corrected my answer about clonal selection and showed me exactly what the examiner expected. I was missing the keyword 'proliferation' and it caught it.",
      author: "Elie K.",
      school: "Grade 12 SV Student, Byblos"
    },
    {
      text: "I was confusing T-helper and T-cytotoxic cells. The visual timeline made it crystal clear. It's like having a private biology tutor 24/7.",
      author: "Sarah A.",
      school: "Grade 12 SV Student, Sidon"
    }
  ];

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Loved by Lebanese Students</h2>
          <p className="text-muted-foreground text-lg">See how BioMonitor AI is changing Baccalaureate preparation.</p>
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

const FAQ = () => {
  const faqs = [
    {
      q: "What is the difference between humoral and cell-mediated immunity?",
      a: "Humoral immunity is driven by B-lymphocytes which produce antibodies to attack extracellular pathogens. Cell-mediated immunity is driven by T-lymphocytes (specifically T-cytotoxic cells) which directly attack and destroy infected cells."
    },
    {
      q: "How does clonal selection work?",
      a: "Clonal selection is the process where a specific antigen binds only to a lymphocyte with matching receptors. This specific lymphocyte is then activated to multiply rapidly (clonal expansion), producing a clone army of identical cells targeting that exact antigen."
    },
    {
      q: "What happens during a secondary immune response?",
      a: "Upon re-exposure to the same antigen, Memory cells (created during the primary response) recognize it immediately. The secondary response is much faster, produces a significantly higher concentration of antibodies, and lasts longer."
    },
    {
      q: "How does the AI know what a correct exam answer looks like?",
      a: "Our AI is fine-tuned specifically on the official Lebanese Ministry of Education marking schemes (barems) from past official exams. It checks for specific biological terminology, logical flow, and required concepts."
    },
    {
      q: "Does this cover the full Lebanese Life Sciences curriculum?",
      a: "Yes! While this page focuses on the Immunity chapter, BioMonitor AI also covers Genetics, Nervous System, and Human Reproduction according to the Grade 12 SV syllabus."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Common questions about the immunity module and our platform.</p>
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

const FinalCTA = () => (
  <section id="cta" className="py-24 relative overflow-hidden bg-primary text-primary-foreground">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to Master the Immune Response?</h2>
        <p className="text-xl text-primary-foreground/80 mb-10">
          Join thousands of Lebanese Grade 12 students securing their biology grades with BioMonitor AI.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <Input 
            type="email" 
            placeholder="Enter your email address" 
            className="h-14 bg-background/10 border-primary-foreground/20 text-white placeholder:text-primary-foreground/50 focus-visible:ring-primary-foreground/30"
          />
          <Button type="submit" size="lg" className="h-14 px-8 bg-white text-primary hover:bg-white/90 whitespace-nowrap">
            Get Early Access
          </Button>
        </form>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-background py-12 border-t border-border">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-display text-xl font-bold text-foreground">BioMonitor AI</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4 max-w-xs">
            The intelligent study companion built exclusively for the Lebanese Grade 12 Life Sciences curriculum.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Subject Areas</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Immunity (الدفاع عن الذات)</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Genetics</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Nervous System</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Human Reproduction</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Official Exams Bank</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Visual Diagrams</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">AI Marking Scheme</a></li>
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
          Made for Grade 12 SV Students
        </Badge>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <TwoPillars />
        <KeyConcepts />
        <AICorrection />
        <VisualTimeline />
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
