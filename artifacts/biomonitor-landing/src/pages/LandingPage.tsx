import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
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
  const [, navigate] = useLocation();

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
              onClick={() => navigate('/dashboard')}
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
                  navigate('/dashboard');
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
   HERO — Biology learning illustration (custom vector composition)
══════════════════════════════════════════════════════════════════════════ */

const BiologyIllustration = () => {
  const floatY = (duration: number, delay = 0, range = 9) => ({
    animate: { y: [0, -range, 0] as number[] },
    transition: { duration, repeat: Infinity, ease: 'easeInOut' as const, delay },
  });

  return (
    <div className="relative w-full select-none" style={{ aspectRatio: '11/10' }}>

      {/* ── Soft background blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <div className="absolute -top-12 right-0 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.16) 0%, transparent 65%)' }} />
        <div className="absolute -bottom-12 left-0 w-60 h-60 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.13) 0%, transparent 65%)' }} />
        <div className="absolute top-1/2 right-1/3 w-52 h-52 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(30,58,95,0.05) 0%, transparent 65%)' }} />
      </div>

      {/* ══════════════════════════════════════════════
          MAIN SVG SCENE  (desk + student + laptop)
         ══════════════════════════════════════════════ */}
      <svg
        viewBox="0 0 560 510"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ilBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B6DB5" />
            <stop offset="100%" stopColor="#2A5098" />
          </linearGradient>
          <linearGradient id="ilDeskGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8EFF8" />
            <stop offset="100%" stopColor="#C8D5EC" />
          </linearGradient>
          <linearGradient id="ilScreenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#F0FDFA" />
          </linearGradient>
          <linearGradient id="ilProgBar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="ilArmGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B6DB5" />
            <stop offset="100%" stopColor="#2A5098" />
          </linearGradient>
          <filter id="ilShadow">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="rgba(20,36,60,0.18)" />
          </filter>
          <filter id="ilSoftShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(20,36,60,0.11)" />
          </filter>
        </defs>

        {/* ── Desk surface ── */}
        <rect x="28" y="408" width="504" height="18" rx="6" fill="url(#ilDeskGrad)" />
        <rect x="28" y="424" width="504" height="32" rx="4" fill="#BCC9DF" />
        {/* Desk legs */}
        <rect x="80" y="456" width="16" height="52" rx="6" fill="#B0BDD6" />
        <rect x="464" y="456" width="16" height="52" rx="6" fill="#B0BDD6" />
        {/* Desk edge highlight */}
        <rect x="28" y="408" width="504" height="3" rx="3" fill="white" opacity="0.35" />

        {/* ── Student: Chair ── */}
        <rect x="34" y="342" width="84" height="68" rx="12" fill="#C8D8EE" />
        <rect x="34" y="342" width="84" height="16" rx="8" fill="#B0C2DA" />
        {/* Chair back */}
        <rect x="104" y="270" width="15" height="76" rx="7" fill="#B8C6DC" />
        {/* Chair back top curve */}
        <rect x="100" y="266" width="24" height="12" rx="6" fill="#B0C2DA" />

        {/* ── Student: Legs (barely visible under desk) ── */}
        <rect x="50" y="406" width="20" height="8" rx="3" fill="#1A2638" opacity="0.22" />
        <rect x="78" y="406" width="20" height="8" rx="3" fill="#1A2638" opacity="0.22" />

        {/* ── Student: Torso / Uniform ── */}
        <rect x="44" y="272" width="72" height="74" rx="16" fill="url(#ilBodyGrad)" />
        {/* Collar V-line */}
        <path d="M 64 272 L 80 296 L 96 272" stroke="#1E3060" strokeWidth="2.2" fill="none" opacity="0.35" />
        {/* Chest pocket */}
        <rect x="90" y="290" width="18" height="14" rx="3.5" fill="#2A5098" opacity="0.45" />
        {/* Shoulder highlights */}
        <ellipse cx="52" cy="278" rx="10" ry="5" fill="white" opacity="0.09" transform="rotate(-15,52,278)" />
        <ellipse cx="108" cy="278" rx="10" ry="5" fill="white" opacity="0.09" transform="rotate(15,108,278)" />

        {/* ── Student: Left Arm → keyboard ── */}
        <path d="M 54 300 C 90 322 148 358 208 374" stroke="url(#ilArmGrad)" strokeWidth="22" strokeLinecap="round" fill="none" />
        {/* Left hand */}
        <ellipse cx="210" cy="376" rx="13" ry="10" fill="#F2BE8A" />
        {/* Fingers */}
        <path d="M 200 370 C 196 362 198 357 202 362" stroke="#E8A870" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M 206 368 C 204 360 207 355 210 361" stroke="#E8A870" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M 213 368 C 213 360 216 356 218 362" stroke="#E8A870" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* ── Student: Right Arm → keyboard ── */}
        <path d="M 106 300 C 140 320 172 354 228 376" stroke="url(#ilArmGrad)" strokeWidth="22" strokeLinecap="round" fill="none" />
        {/* Right hand */}
        <ellipse cx="232" cy="378" rx="13" ry="10" fill="#F2BE8A" />

        {/* ── Student: Neck ── */}
        <rect x="72" y="246" width="22" height="30" rx="10" fill="#F2BE8A" />

        {/* ── Student: Head ── */}
        <circle cx="83" cy="232" r="35" fill="#F2BE8A" filter="url(#ilSoftShadow)" />
        {/* Ear */}
        <ellipse cx="48" cy="232" rx="6" ry="9" fill="#EAB07A" />
        <ellipse cx="118" cy="232" rx="6" ry="9" fill="#EAB07A" />

        {/* ── Student: Hair ── */}
        <path d="M 50 222 Q 54 188 83 192 Q 112 188 116 222 Q 110 204 83 202 Q 56 204 50 222 Z" fill="#2E1A10" />
        {/* Hair sides */}
        <path d="M 50 222 C 47 234 47 246 50 254 C 52 246 52 234 55 224 Z" fill="#2E1A10" />
        <path d="M 116 222 C 119 234 119 246 116 254 C 114 246 114 234 111 224 Z" fill="#2E1A10" />
        {/* Hair top highlight */}
        <path d="M 65 198 Q 83 196 100 198" stroke="#4A2C1C" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.4" />

        {/* ── Student: Face ── */}
        {/* Eyes */}
        <ellipse cx="70" cy="230" rx="5" ry="5.5" fill="#1A0E08" />
        <ellipse cx="96" cy="230" rx="5" ry="5.5" fill="#1A0E08" />
        {/* Eye shine */}
        <ellipse cx="72" cy="228" rx="1.8" ry="2.2" fill="white" opacity="0.88" />
        <ellipse cx="98" cy="228" rx="1.8" ry="2.2" fill="white" opacity="0.88" />
        {/* Eyebrows */}
        <path d="M 64 222 Q 70 218 76 221" stroke="#2E1A10" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 90 221 Q 96 218 102 221" stroke="#2E1A10" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Nose */}
        <path d="M 83 234 L 80 244 Q 83 247 86 244" stroke="#D9996A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        {/* Smile */}
        <path d="M 73 250 Q 83 258 93 250" stroke="#C44030" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Cheek blush */}
        <ellipse cx="62" cy="242" rx="8" ry="5" fill="#E8A870" opacity="0.4" />
        <ellipse cx="104" cy="242" rx="8" ry="5" fill="#E8A870" opacity="0.4" />

        {/* ══════════════════════════
            LAPTOP
           ══════════════════════════ */}
        {/* Keyboard deck */}
        <rect x="186" y="376" width="298" height="38" rx="7" fill="#1C2A3E" filter="url(#ilShadow)" />
        <rect x="196" y="382" width="278" height="26" rx="5" fill="#162032" />
        {/* Key row 1 */}
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={`k1${i}`} x={204 + i * 24} y="386" width="18" height="10" rx="3" fill="#243450" />
        ))}
        {/* Key row 2 */}
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={`k2${i}`} x={210 + i * 24} y="400" width="18" height="6" rx="2.5" fill="#1F2D46" />
        ))}
        {/* Trackpad */}
        <rect x="303" y="392" width="56" height="14" rx="4" fill="#1F2D46" />
        {/* Touchpad line */}
        <line x1="303" y1="400" x2="359" y2="400" stroke="#2A3D58" strokeWidth="0.8" />

        {/* Hinge */}
        <rect x="186" y="372" width="298" height="7" rx="3.5" fill="#151E2E" />

        {/* Screen frame */}
        <rect x="186" y="98" width="298" height="276" rx="12" fill="#1A2636" filter="url(#ilShadow)" />
        {/* Camera */}
        <circle cx="335" cy="108" r="3.2" fill="#243450" />
        <circle cx="335" cy="108" r="1.5" fill="#0A1624" />

        {/* ── Screen glass ── */}
        <rect x="196" y="116" width="278" height="252" rx="6" fill="url(#ilScreenGrad)" />

        {/* ═══════════════════════════════════════════
            SCREEN CONTENT: Biology lesson app UI
           ═══════════════════════════════════════════ */}

        {/* App header bar */}
        <rect x="196" y="116" width="278" height="32" rx="6" fill="#1E3A5F" />
        <rect x="196" y="136" width="278" height="12" fill="#1E3A5F" />

        {/* App logo / branding */}
        <circle cx="210" cy="132" r="7" fill="#0EA5E9" opacity="0.85" />
        <rect x="221" y="128" width="52" height="6" rx="2" fill="white" opacity="0.88" />
        <rect x="221" y="137" width="36" height="4" rx="1.5" fill="white" opacity="0.5" />

        {/* Nav tabs */}
        <rect x="284" y="124" width="48" height="18" rx="4.5" fill="#0EA5E9" opacity="0.28" />
        <rect x="284" y="124" width="48" height="18" rx="4.5" fill="none" stroke="#0EA5E9" strokeWidth="0.8" opacity="0.55" />
        <rect x="338" y="124" width="48" height="18" rx="4.5" fill="white" opacity="0.06" />
        <rect x="392" y="124" width="48" height="18" rx="4.5" fill="white" opacity="0.06" />
        <rect x="292" y="130" width="32" height="5" rx="1.5" fill="white" opacity="0.7" />
        <rect x="346" y="130" width="32" height="5" rx="1.5" fill="white" opacity="0.3" />
        <rect x="400" y="130" width="32" height="5" rx="1.5" fill="white" opacity="0.3" />

        {/* ── Left sidebar: chapter list ── */}
        <rect x="196" y="148" width="86" height="220" fill="#F0F7FF" />
        {/* Sidebar title */}
        <rect x="204" y="156" width="64" height="5" rx="2" fill="#94A3B8" opacity="0.65" />

        {/* Chapter items */}
        {([
          ['#2D6FBF', true],
          ['#0EA5E9', false],
          ['#10B981', false],
          ['#2D6FBF', false],
          ['#7C3AED', false],
          ['#10B981', false],
          ['#E55C35', false],
        ] as [string, boolean][]).map(([color, active], idx) => (
          <g key={idx}>
            {active && <rect x="196" y={166 + idx * 28} width="86" height="26" fill={color} opacity="0.09" />}
            {active && <rect x="196" y={166 + idx * 28} width="3.5" height="26" fill={color} rx="1" />}
            <circle cx="212" cy={179 + idx * 28} r="6" fill={color} opacity={active ? 0.95 : 0.55} />
            <rect x="224" y={175 + idx * 28} width={active ? 52 : 44} height="5.5" rx="2"
              fill={active ? '#1E3A5F' : '#94A3B8'} opacity={active ? 0.8 : 0.5} />
            {active && <rect x="224" y={184 + idx * 28} width="38" height="3.5" rx="1.5" fill="#94A3B8" opacity="0.4" />}
          </g>
        ))}

        {/* ── Main content area ── */}
        <rect x="282" y="148" width="192" height="220" fill="#FAFCFF" />

        {/* Vertical divider */}
        <line x1="282" y1="148" x2="282" y2="368" stroke="#E2EAF4" strokeWidth="1" />

        {/* Content title + subtitle */}
        <rect x="292" y="158" width="152" height="9" rx="3" fill="#1E3A5F" opacity="0.82" />
        <rect x="292" y="172" width="108" height="6" rx="2" fill="#64748B" opacity="0.6" />

        {/* Divider line */}
        <line x1="292" y1="185" x2="462" y2="185" stroke="#E2EAF4" strokeWidth="1" />

        {/* ── Cell diagram ── */}
        <g transform="translate(292,190)">
          {/* Outer cell wall */}
          <ellipse cx="72" cy="56" rx="68" ry="56" fill="#EFF6FF" stroke="#2D6FBF" strokeWidth="2" opacity="0.88" />
          {/* Cytoplasm fill */}
          <ellipse cx="72" cy="56" rx="63" ry="51" fill="#F8FBFF" opacity="0.7" />
          {/* Nucleus envelope */}
          <ellipse cx="72" cy="56" rx="26" ry="21" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="1.6" opacity="0.9" />
          {/* Chromatin */}
          <path d="M 58 52 Q 65 46 72 52 Q 79 58 86 52" stroke="#1E40AF" strokeWidth="1.3" fill="none" opacity="0.5" />
          <path d="M 58 62 Q 65 68 72 62 Q 79 56 86 62" stroke="#1E40AF" strokeWidth="1.3" fill="none" opacity="0.4" />
          {/* Nucleolus */}
          <circle cx="72" cy="56" r="8.5" fill="#3B82F6" opacity="0.42" />
          {/* Mitochondrion 1 */}
          <g transform="rotate(-40 28 34)">
            <ellipse cx="28" cy="34" rx="13" ry="6" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1.3" opacity="0.85" />
            <path d="M 19 34 Q 23 29 27 34 Q 31 39 35 34 Q 39 29 40 34" stroke="#0EA5E9" strokeWidth="0.9" fill="none" opacity="0.6" />
          </g>
          {/* Mitochondrion 2 */}
          <g transform="rotate(25 112 76)">
            <ellipse cx="112" cy="76" rx="11" ry="5.5" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.8" />
          </g>
          {/* Chloroplast */}
          <g transform="rotate(18 28 78)">
            <ellipse cx="28" cy="78" rx="12" ry="6" fill="#A7F3D0" stroke="#10B981" strokeWidth="1.3" opacity="0.88" />
            <line x1="18" y1="78" x2="38" y2="78" stroke="#10B981" strokeWidth="0.9" opacity="0.55" />
          </g>
          {/* Vacuole */}
          <ellipse cx="100" cy="36" rx="10" ry="8" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" opacity="0.72" />
          {/* Ribosomes */}
          {([[92,28],[98,38],[48,30],[40,72],[106,68],[60,94],[84,94]] as [number,number][]).map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="3" fill="#6EE7B7" opacity="0.72" />
          ))}
          {/* Endoplasmic reticulum (simplified wavy lines) */}
          <path d="M 52 76 Q 58 70 64 76 Q 70 82 76 76 Q 82 70 88 76" stroke="#A5B4FC" strokeWidth="1.2" fill="none" opacity="0.6" />
        </g>

        {/* Text lines below cell */}
        <rect x="292" y="332" width="144" height="5" rx="2" fill="#94A3B8" opacity="0.5" />
        <rect x="292" y="342" width="172" height="5" rx="2" fill="#94A3B8" opacity="0.38" />
        <rect x="292" y="352" width="110" height="5" rx="2" fill="#94A3B8" opacity="0.3" />

        {/* ── Mini bar chart (scientific graph, bottom-right of screen) ── */}
        <g transform="translate(394,192)">
          <rect x="0" y="0" width="72" height="62" rx="5" fill="white" stroke="#E2EAF4" strokeWidth="1" />
          <rect x="6" y="5" width="60" height="5" rx="1.5" fill="#94A3B8" opacity="0.5" />
          {/* Bars */}
          {([
            [10, 24, '#2D6FBF'],
            [22, 38, '#0EA5E9'],
            [34, 18, '#10B981'],
            [46, 44, '#2D6FBF'],
            [58, 30, '#0EA5E9'],
          ] as [number,number,string][]).map(([x,h,c],i) => (
            <rect key={i} x={x} y={54-h} width="9" height={h} rx="2.5" fill={c} opacity="0.78" />
          ))}
          <line x1="6" y1="54" x2="66" y2="54" stroke="#E2EAF4" strokeWidth="0.8" />
          {/* Y-axis dots */}
          {[12,24,36,48].map(y => (
            <line key={y} x1="6" y1={y} x2="66" y2={y} stroke="#E2EAF4" strokeWidth="0.5" strokeDasharray="2 2" />
          ))}
        </g>

        {/* ── Progress bar at bottom of screen ── */}
        <rect x="196" y="360" width="278" height="8" rx="0" fill="#EFF6FF" />
        {/* Left sidebar progress */}
        <rect x="204" y="363" width="68" height="3" rx="1.5" fill="#CBD5E1" opacity="0.5" />
        {/* Main content progress */}
        <rect x="292" y="363" width="162" height="3" rx="1.5" fill="#E2EAF4" />
        <rect x="292" y="363" width="97" height="3" rx="1.5" fill="url(#ilProgBar)" />
        <text x="460" y="367" fontSize="6.5" fill="#64748B" fontFamily="sans-serif">60%</text>

        {/* Screen bottom bar */}
        <rect x="196" y="360" width="278" height="8" rx="0" fill="#EFF6FF" />

        {/* ── Human body silhouette — decorative, far right ── */}
        <g transform="translate(498,140)" opacity="0.14">
          <circle cx="15" cy="13" r="11" fill="#1E3A5F" />
          <rect x="7" y="24" width="16" height="32" rx="7" fill="#1E3A5F" />
          <rect x="1" y="26" width="8" height="26" rx="4" fill="#1E3A5F" />
          <rect x="23" y="26" width="8" height="26" rx="4" fill="#1E3A5F" />
          <rect x="7" y="56" width="7" height="24" rx="3.5" fill="#1E3A5F" />
          <rect x="16" y="56" width="7" height="24" rx="3.5" fill="#1E3A5F" />
        </g>

        {/* ── Chromosome (X-shape) — decorative near lower-left ── */}
        <g transform="translate(32,330)" opacity="0.2">
          <path d="M 13 2 Q 16 10 13 17 Q 16 24 13 32" stroke="#2D6FBF" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 2 13 Q 10 16 17 13 Q 24 16 32 13" stroke="#10B981" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="16" cy="17" r="4.5" fill="#0EA5E9" opacity="0.55" />
        </g>

        {/* ── DNA helix — decorative large background, behind screen ── */}
        <g transform="translate(496,248)" opacity="0.13">
          {([0,1,2,3,4,5,6] as number[]).map(i => (
            <g key={i}>
              <circle cx={8+Math.sin(i*1.05)*8} cy={i*14} r="5" fill="#1E3A5F" />
              <circle cx={24+Math.sin(i*1.05+Math.PI)*8} cy={i*14} r="5" fill="#0EA5E9" />
              <line x1={8+Math.sin(i*1.05)*8} y1={i*14} x2={24+Math.sin(i*1.05+Math.PI)*8} y2={i*14}
                stroke="#10B981" strokeWidth="2" />
            </g>
          ))}
        </g>

      </svg>

      {/* ══════════════════════════════════════════════════
          FLOATING BIOLOGY ICONS (animated, outside SVG)
         ══════════════════════════════════════════════════ */}

      {/* DNA Helix — top right */}
      <motion.div className="absolute z-10" style={{ top: '3%', right: '2%' }} {...floatY(3.6, 0)}>
        <div className="w-12 h-12 rounded-2xl bg-white shadow-xl border border-blue-100/80 flex items-center justify-center">
          <svg viewBox="0 0 30 38" width="20" height="26" aria-hidden="true" fill="none">
            {([0,1,2,3,4] as number[]).map(i => (
              <g key={i}>
                <circle cx={8+Math.sin(i*1.26)*6} cy={3+i*8} r="3.5" fill="hsl(211,79%,28%)" opacity="0.9" />
                <circle cx={22+Math.sin(i*1.26+Math.PI)*6} cy={3+i*8} r="3.5" fill="hsl(191,95%,44%)" opacity="0.82" />
                <line x1={8+Math.sin(i*1.26)*6} y1={3+i*8} x2={22+Math.sin(i*1.26+Math.PI)*6} y2={3+i*8}
                  stroke="hsl(191,95%,44%)" strokeWidth="1.4" opacity="0.38" />
              </g>
            ))}
          </svg>
        </div>
      </motion.div>

      {/* Microscope — lower right */}
      <motion.div className="absolute z-10" style={{ bottom: '20%', right: '2%' }} {...floatY(4.2, 0.9)}>
        <div className="w-12 h-12 rounded-2xl bg-white shadow-xl border border-teal-100/80 flex items-center justify-center">
          <svg viewBox="0 0 26 30" width="18" height="22" aria-hidden="true" fill="none">
            <rect x="10" y="2" width="7" height="14" rx="2.5" fill="hsl(191,95%,38%)" />
            <rect x="7" y="14" width="12" height="4.5" rx="2" fill="hsl(211,79%,28%)" />
            <rect x="5" y="18" width="16" height="3.5" rx="1.5" fill="hsl(211,79%,32%)" />
            <rect x="3" y="24" width="20" height="5" rx="2.5" fill="hsl(211,79%,28%)" />
            <rect x="10" y="3" width="13" height="3.5" rx="1.5" fill="hsl(165,60%,42%)" />
            <rect x="21" y="3" width="3.5" height="12" rx="1.5" fill="hsl(165,60%,42%)" />
            <circle cx="13" cy="3" r="3.5" fill="hsl(211,79%,18%)" />
            <ellipse cx="13" cy="21.5" rx="5" ry="2" fill="hsl(191,95%,44%)" opacity="0.5" />
          </svg>
        </div>
      </motion.div>

      {/* Plant Leaf — left middle */}
      <motion.div className="absolute z-10" style={{ top: '34%', left: '1%' }}
        animate={{ y: [0,-8,0], rotate: [0,4,0,-4,0] as number[] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <div className="w-12 h-12 rounded-2xl bg-white shadow-xl border border-green-100/80 flex items-center justify-center">
          <svg viewBox="0 0 26 30" width="18" height="22" aria-hidden="true" fill="none">
            <path d="M 13 28 C 13 28 2 20 4 11 C 6 2 13 2 13 2 C 13 2 20 2 22 11 C 24 20 13 28 13 28 Z"
              fill="hsl(165,60%,45%)" opacity="0.88" />
            <path d="M 13 28 L 13 6" stroke="white" strokeWidth="1.1" opacity="0.65" />
            <path d="M 13 20 C 9 17 6 13 6 13" stroke="white" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
            <path d="M 13 20 C 17 17 20 13 20 13" stroke="white" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
            <path d="M 13 24 C 10 22 8 19 8 19" stroke="white" strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
            <path d="M 13 24 C 16 22 18 19 18 19" stroke="white" strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
          </svg>
        </div>
      </motion.div>

      {/* Neuron — top left area */}
      <motion.div className="absolute z-10" style={{ top: '4%', left: '20%' }} {...floatY(4, 1.4)}>
        <div className="w-12 h-12 rounded-2xl bg-white shadow-xl border border-purple-100/80 flex items-center justify-center">
          <svg viewBox="0 0 30 30" width="22" height="22" aria-hidden="true" fill="none">
            <circle cx="15" cy="15" r="7" fill="hsl(191,95%,38%)" opacity="0.88" />
            <path d="M 22 15 L 30 15" stroke="hsl(211,79%,28%)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 10 10 L 4 4" stroke="hsl(191,95%,44%)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 10 15 L 2 15" stroke="hsl(191,95%,44%)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 10 20 L 4 26" stroke="hsl(191,95%,44%)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 15 10 L 15 2" stroke="hsl(191,95%,44%)" strokeWidth="2" strokeLinecap="round" />
            <path d="M 20 10 L 25 4" stroke="hsl(191,95%,44%)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="4" cy="4" r="2.5" fill="hsl(165,60%,45%)" />
            <circle cx="2" cy="15" r="2.5" fill="hsl(165,60%,45%)" />
            <circle cx="4" cy="26" r="2.5" fill="hsl(165,60%,45%)" />
            <circle cx="15" cy="2" r="2.5" fill="hsl(165,60%,45%)" />
            <circle cx="25" cy="4" r="2.5" fill="hsl(165,60%,45%)" />
            <circle cx="30" cy="15" r="3" fill="hsl(211,79%,28%)" />
          </svg>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════
          OVERLAY CARDS (HTML, z-20)
         ══════════════════════════════════════ */}

      {/* AI Feedback card — bottom right */}
      <motion.div
        className="absolute z-20 rounded-2xl shadow-xl border border-slate-100/90 p-3"
        style={{ bottom: '13%', right: '1%', width: 166, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.55 }}
      >
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(14,165,233,0.14)' }}>
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <circle cx="6" cy="6" r="5" stroke="hsl(191,95%,38%)" strokeWidth="1.5" />
              <path d="M 3 6 L 5 8 L 9 4" stroke="hsl(191,95%,38%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[9px] font-bold text-slate-700 uppercase tracking-wide">AI Feedback</span>
          <span className="ml-auto text-[9px] font-extrabold" style={{ color: 'hsl(165,60%,38%)' }}>18/20</span>
        </div>
        {([
          ['Scientific accuracy', 90, 'hsl(211,79%,28%)', 'hsl(191,95%,44%)'],
          ['Key vocabulary',      75, 'hsl(191,95%,44%)', 'hsl(165,60%,45%)'],
          ['Answer structure',    82, 'hsl(165,60%,45%)', 'hsl(191,95%,44%)'],
        ] as [string,number,string,string][]).map(([label,val,c1,c2]) => (
          <div key={label} className="mb-1.5 last:mb-0">
            <div className="flex justify-between mb-0.5">
              <span className="text-[8px] text-slate-500 leading-none">{label}</span>
              <span className="text-[8px] font-bold text-slate-700">{val}</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#E2E8F0' }}>
              <div className="h-full rounded-full" style={{ width:`${val}%`, background:`linear-gradient(to right,${c1},${c2})` }} />
            </div>
          </div>
        ))}
        <div className="mt-2 pt-1.5 border-t border-slate-100">
          <p className="text-[8px] leading-snug" style={{ color: '#475569' }}>
            <span style={{ color: '#0EA5E9' }}>✦</span>{' '}Add mitosis stages for full marks
          </p>
          <p className="text-[8px] leading-snug mt-0.5" style={{ color: '#475569' }}>
            <span style={{ color: '#10B981' }}>✦</span>{' '}Mention role of ATP synthesis
          </p>
        </div>
      </motion.div>

      {/* Exam answer card — top center */}
      <motion.div
        className="absolute z-20 rounded-xl shadow-lg border border-slate-100/90 p-2.5"
        style={{ top: '2%', left: '30%', width: 148, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(30,58,95,0.1)' }}>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="8" height="8" rx="1.5" stroke="hsl(211,79%,28%)" strokeWidth="1.2" />
              <path d="M 2.5 5 L 4 6.5 L 7.5 3.5" stroke="hsl(211,79%,28%)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-[9px] font-bold text-slate-700">Exam Practice</span>
          <div className="ml-auto text-[8px] px-1.5 py-0.5 rounded-full font-semibold"
            style={{ background: 'rgba(16,185,129,0.12)', color: 'hsl(165,60%,38%)' }}>
            Bac 2024
          </div>
        </div>
        {/* Answer lines with correction marks */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(16,185,129,0.15)' }}>
              <svg width="7" height="7" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <path d="M 1.5 4 L 3 5.5 L 6.5 2" stroke="hsl(165,60%,45%)" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex-1 h-2 rounded-full" style={{ background: '#E2E8F0' }} />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(16,185,129,0.15)' }}>
              <svg width="7" height="7" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <path d="M 1.5 4 L 3 5.5 L 6.5 2" stroke="hsl(165,60%,45%)" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex-1 h-2 rounded-full" style={{ background: '#E2E8F0' }} />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(245,158,11,0.15)' }}>
              <svg width="7" height="7" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <path d="M 2 4 L 6 4" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex-1 h-2 rounded-full" style={{ background: '#E2E8F0' }} />
          </div>
        </div>
        <div className="flex items-center gap-1 mt-2 pt-1.5" style={{ borderTop: '1px solid #F1F5F9' }}>
          <span className="text-[8px] font-bold" style={{ color: 'hsl(165,60%,38%)' }}>Score: 17/20</span>
          <span className="ml-auto text-[8px] text-slate-400">Official Exam Style</span>
        </div>
      </motion.div>

      {/* Achievement badge — bottom left */}
      <motion.div
        className="absolute z-20 rounded-xl shadow-lg border border-amber-100/80 flex items-center gap-2 px-2.5 py-2"
        style={{ bottom: '24%', left: '1%', background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(10px)' }}
        animate={{ y:[0,-6,0] as number[], scale:[1,1.04,1] as number[] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(251,191,36,0.14)' }}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M 10 2 L 12.4 7.5 L 18.5 8.2 L 14 12.5 L 15.3 18.5 L 10 15.5 L 4.7 18.5 L 6 12.5 L 1.5 8.2 L 7.6 7.5 Z"
              fill="#FBBF24" stroke="#F59E0B" strokeWidth="0.7" />
          </svg>
        </div>
        <div>
          <p className="text-[9px] font-bold leading-none" style={{ color: '#334155' }}>Achievement</p>
          <p className="text-[8px] leading-none mt-0.5" style={{ color: '#D97706' }}>Biology Expert 🎓</p>
        </div>
      </motion.div>

      {/* Progress indicator — left, below neuron */}
      <motion.div
        className="absolute z-20 rounded-xl shadow-md border border-slate-100/80 p-2.5"
        style={{ top: '20%', left: '1%', width: 118, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <p className="text-[8px] font-bold uppercase tracking-wide mb-1.5" style={{ color: '#64748B' }}>Your Progress</p>
        {([
          ['Genetics',   88, 'hsl(211,79%,28%)'],
          ['Cell Bio',   72, 'hsl(191,95%,44%)'],
          ['Ecology',    60, 'hsl(165,60%,45%)'],
        ] as [string,number,string][]).map(([label,val,c]) => (
          <div key={label} className="mb-1 last:mb-0">
            <div className="flex justify-between mb-0.5">
              <span className="text-[7.5px]" style={{ color: '#94A3B8' }}>{label}</span>
              <span className="text-[7.5px] font-bold" style={{ color: '#475569' }}>{val}%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: '#E2E8F0' }}>
              <div className="h-full rounded-full" style={{ width:`${val}%`, background: c }} />
            </div>
          </div>
        ))}
      </motion.div>

    </div>
  );
};

const Hero = () => {
  const [, navigate] = useLocation();
  return (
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
              onClick={() => navigate('/dashboard')}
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

        {/* ── Right: Biology illustration (desktop right column / mobile below buttons) ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative w-full"
          style={{ padding: '8px 8px 8px 8px' }}
        >
          <BiologyIllustration />
        </motion.div>

      </div>
    </div>
  </section>
  );
};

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
const FinalCTA = () => {
  const [, navigate] = useLocation();
  return (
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
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="h-14 px-8 bg-white text-primary hover:bg-white/90 font-semibold text-base rounded-full shadow-lg"
            onClick={() => navigate('/lessons/immunology')}
          >
            <BookOpen className="mr-2 h-5 w-5" />
            Start the Immunology Lesson
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 font-semibold text-base rounded-full"
            onClick={() => navigate('/practice/immunology')}
          >
            <ClipboardList className="mr-2 h-5 w-5" />
            Try Official Exam Practice
          </Button>
        </div>
        <p className="mt-6 text-sm text-primary-foreground/60">
          Explore a functional prototype with visual learning, an interactive quiz, and rubric-based official exam answer correction.
        </p>
      </motion.div>
    </div>
  </section>
  );
};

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
