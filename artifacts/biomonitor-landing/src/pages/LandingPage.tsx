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
  MessageSquare, Eye, ClipboardList, Award,
  Globe, ChevronDown,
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
   LANGUAGE / TRANSLATIONS
══════════════════════════════════════════════════════════════════════════ */
type Lang = 'en' | 'fr';

const TRANSLATIONS = {
  en: {
    lang: { label: 'Language', en: 'English', fr: 'Français' },
    nav: { home: 'Home', features: 'Features', about: 'About', startLearning: 'Start Learning' },
    hero: {
      badge: 'Grade 12 Life Sciences · Lebanese Official Curriculum',
      h1: 'Learn Biology.', h2: 'Improve Every Answer.', h3: 'Prepare Smarter.',
      subtitle: 'BioMonitor AI helps Grade 12 students understand Biology, analyze scientific documents, master official exam action verbs, and improve their written answers through visual learning and intelligent feedback.',
      supporting: 'Designed for Lebanese official Biology exam preparation.',
      btnStart: 'Start Learning', btnExam: 'Try Exam Practice', btnAI: 'Meet the AI Tutor',
      stats: ['Biology\nChapters', 'Answer\nCorrection', 'Exam\nAligned'],
    },
    features: {
      badge: 'Platform Features',
      title: 'Everything You Need to Succeed in Biology',
      subtitle: 'From visual learning to AI-powered correction — all tools built specifically for Grade 12 Life Sciences.',
      cards: [
        { tag: 'Visual Learning', title: 'Visual Biology Lessons', desc: 'Understand complex biological concepts through diagrams, images, animations, and short explanations.', points: ['Annotated scientific diagrams', 'Step-by-step process breakdowns', 'Interactive concept maps'] },
        { tag: 'AI Correction', title: 'Smart Answer Correction', desc: 'Paste or write your answer and receive structured feedback on scientific accuracy, missing ideas, vocabulary, and answer quality.', points: ['Missing keyword detection', 'Scientific terminology check', 'Structure & logic feedback'] },
        { tag: 'Exam Prep', title: 'Official Exam Preparation', desc: 'Practise Lebanese-style Biology questions, analyze documents, and master the action verbs used in official exams.', points: ['Document-based questions', 'Action verb mastery', 'Official marking scheme rubrics'] },
        { tag: 'Progress', title: 'Personalized Progress', desc: 'Identify your strengths, repeated mistakes, weak lessons, and the skills you should practise next.', points: ['Weakness detection per chapter', 'Repeated mistake tracking', 'Recommended next steps'] },
      ],
    },
    why: {
      badge: 'Our Mission', title: 'Why BioMonitor AI?',
      body: 'Many students understand Biology lessons but lose marks because they struggle to interpret documents, use scientific evidence, apply action verbs, and organize complete answers. BioMonitor AI connects learning, practice, correction, and progress monitoring in one platform.',
      pillars: [
        { title: 'Learn visually', desc: 'Biological concepts explained through diagrams and animations.' },
        { title: 'Practise documents', desc: 'Document-based questions that mirror official exam style.' },
        { title: 'Improve answers', desc: 'AI corrects every answer against the official marking scheme.' },
        { title: 'Monitor progress', desc: 'Track repeated mistakes and focus your revision where it matters.' },
      ],
      scopeLabel: 'Grade 12 Life Sciences — Topics Covered', completeSuffix: '% complete',
    },
    moreThan: {
      badge: 'One Platform. All Tools.', title: 'More Than a Biology Tutor',
      subtitle: 'BioMonitor AI is a complete Biology learning ecosystem — combining concept mastery, exam practice, intelligent correction, and personalized guidance in one place.',
      points: ['Learn biological concepts visually', 'Practise document-based questions', 'Improve official exam answers', 'Monitor progress and repeated mistakes'],
      topicsLabel: 'Useful across all Biology topics',
      stats: ['Biology\nChapters', 'Answer\nFeedback', 'Practice\nQuestions'],
    },
    aiCorrection: {
      badge: 'Built for Official Exams', title: 'How AI Answer Correction Works',
      subtitle: "Don't just memorize — practice applying your knowledge. Our AI grades your written answers against the requirements of the Lebanese official marking scheme, across all Biology chapters.",
      steps: [
        { title: 'Choose a Biology Question', desc: 'Select from any chapter: genetics, nervous system, immunity, reproduction, ecology, and more.' },
        { title: 'Write Your Answer', desc: 'Construct your explanation using proper biological terminology and logical sequence.' },
        { title: 'AI Analyzes Your Response', desc: 'The engine checks for key terms, action verb usage, scientific accuracy, and logical flow.' },
        { title: 'Receive Specific Feedback', desc: 'Instant corrections highlighting missing keywords, incomplete ideas, and structural improvements.' },
      ],
      demoLabel: 'Practice: Immunology — Official Exam Style',
      demoQLabel: 'Question:', demoQ: 'Explain why the secondary immune response is faster and more amplified than the primary immune response.',
      demoALabel: 'Your Answer:', demoA: 'The secondary immune response is faster and produces more antibodies because of memory cells.',
      demoFLabel: 'AI Feedback (1 / 2 points)',
      demoF1: 'You identified memory cells — that earns 1 mark. To reach full marks, explain the mechanism precisely.',
      demoMissing: 'Missing point:',
      demoF2: 'Explain that during the second exposure, memory lymphocytes', demoCode1: 'rapidly multiply', demoAnd: ' and ', demoCode2: 'differentiate into effector cells', demoF3: ', leading to faster and greater antibody production.',
    },
    questionBank: {
      badge: 'Official Exam Practice', title: 'Immunology Official Exam Practice',
      subtitle: 'Analyze an Immunology document, apply the correct action verbs, and improve your official exam answer.',
      difficulty: 'Medium — 6 marks', type: 'Document Analysis',
      qText: 'Using the graph of primary and secondary immune responses, show that the secondary immune response is faster and more amplified than the primary immune response.',
      tags: ['Immunology', 'Antibody Response', 'Show that'], btnTry: 'Try Exam Practice',
    },
    curriculum: {
      badge: 'Curriculum Alignment', title: 'Aligned with the Lebanese Ministry of Education Life Sciences Programme',
      body: 'BioMonitor AI covers the complete Grade 12 Life Sciences (SV) official syllabus — from molecular biology and genetics to nervous regulation, immunity, reproduction, and ecology.',
      checklist: ['All Grade 12 SV chapters covered', 'CRDP official terminology enforced', 'Specific learning objectives matched', 'Exam-style document analysis questions', 'Official action verb mastery', 'Past exam questions & marking schemes'],
    },
    testimonials: {
      title: 'Loved by Lebanese Students', subtitle: 'See how BioMonitor AI is changing Biology exam preparation.',
      reviews: [
        { text: 'I was confusing meiosis with mitosis for months. The visual diagrams explained the differences clearly, and the AI pointed out the exact keywords the examiner expects.', author: 'Nour M.', school: 'Grade 12 SV Student, Beirut' },
        { text: 'The AI corrected my genetics question and showed that I forgot to mention "independent assortment." I would have lost 3 points without that feedback.', author: 'Elie K.', school: 'Grade 12 SV Student, Byblos' },
        { text: 'I practised document analysis questions every day for two weeks. BioMonitor AI taught me how to read graphs and extract the right biological evidence. My answers improved completely.', author: 'Sarah A.', school: 'Grade 12 SV Student, Sidon' },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions', subtitle: 'Everything you need to know about the platform and how it works.',
      items: [
        { q: 'Which Biology chapters does BioMonitor AI cover?', a: 'BioMonitor AI covers the full Grade 12 Life Sciences (SV) curriculum: Molecular Biology, Genetics, Nervous Regulation, Immunity, Human Reproduction, and Ecology — all aligned with the Lebanese CRDP official programme.' },
        { q: 'How does AI answer correction work?', a: 'You write or paste your answer to a Biology question. The AI analyzes your response against the official Lebanese marking scheme — checking for required keywords, action verb usage, scientific accuracy, logical structure, and missing concepts. You receive specific, actionable feedback.' },
        { q: 'What are "action verbs" and why do they matter in the exam?', a: 'Lebanese Biology exams use specific action verbs (e.g., "explain", "compare", "justify", "deduce") that define exactly what the examiner expects. Many students lose marks by answering the wrong way. BioMonitor AI helps you master what each verb requires.' },
        { q: 'What is document-based question practice?', a: 'Official Lebanese Biology exams include scientific documents — graphs, tables, diagrams, and experimental data. BioMonitor AI trains you to read, interpret, and extract biological evidence from these documents, a critical exam skill.' },
        { q: 'Can BioMonitor AI replace my teacher?', a: 'No — it complements your teacher and textbook. BioMonitor AI is designed for self-study, revision, and exam practice. It gives you the feedback and repetition needed to consolidate what you learn in class.' },
        { q: 'Is BioMonitor AI aligned with past official exam questions?', a: 'Yes. Our question bank is built from and inspired by official Lebanese Baccalaureate Biology exams. The AI correction engine is calibrated against real official marking schemes (barems) from past sessions.' },
      ],
    },
    finalCta: {
      title: 'Ready to Prepare Smarter?',
      subtitle: 'Join Lebanese Grade 12 students who are learning Biology, improving every answer, and walking into their official exam with real confidence.',
      btnLesson: 'Start the Immunology Lesson', btnPractice: 'Try Official Exam Practice',
      footnote: 'Explore a functional prototype with visual learning, an interactive quiz, and rubric-based official exam answer correction.',
    },
    footer: {
      desc: 'The intelligent study companion built for the Lebanese Grade 12 Life Sciences curriculum — learn, practise, correct, and progress.',
      chaptersTitle: 'Biology Chapters', platformTitle: 'Platform', connectTitle: 'Connect',
      platformLinks: ['Visual Lessons', 'AI Answer Correction', 'Exam Practice', 'Progress Tracking', 'Study Tips'],
      copyright: `© ${new Date().getFullYear()} BioMonitor AI Lebanon. All rights reserved.`,
      badge: 'Made for Grade 12 SV Students · Lebanese Baccalaureate',
    },
  },
  fr: {
    lang: { label: 'Langue', en: 'English', fr: 'Français' },
    nav: { home: 'Accueil', features: 'Fonctionnalités', about: 'À propos', startLearning: 'Commencer à apprendre' },
    hero: {
      badge: 'Terminale Sciences de la Vie · Programme officiel libanais',
      h1: 'Apprenez la biologie.', h2: 'Améliorez chaque réponse.', h3: 'Préparez-vous intelligemment.',
      subtitle: "BioMonitor AI aide les élèves de terminale à comprendre la biologie, à analyser des documents scientifiques, à maîtriser les verbes d'action des examens officiels et à améliorer leurs réponses écrites grâce à un apprentissage visuel et à des retours intelligents.",
      supporting: 'Conçu pour la préparation aux examens officiels libanais de biologie.',
      btnStart: 'Commencer à apprendre', btnExam: "Essayer un exercice d'examen", btnAI: 'Découvrir le tuteur IA',
      stats: ['Chapitres\nde biologie', 'Correction\ndes réponses', "Aligné sur\nl'examen"],
    },
    features: {
      badge: 'Fonctionnalités de la plateforme',
      title: "Tout ce qu'il vous faut pour réussir en biologie",
      subtitle: "De l'apprentissage visuel à la correction par IA — tous les outils conçus spécifiquement pour les Sciences de la Vie en terminale.",
      cards: [
        { tag: 'Apprentissage visuel', title: 'Leçons visuelles de biologie', desc: 'Comprenez les concepts biologiques complexes grâce à des schémas, des images, des animations et de courtes explications.', points: ['Schémas scientifiques annotés', 'Décomposition étape par étape des processus', 'Cartes conceptuelles interactives'] },
        { tag: 'Correction IA', title: 'Correction intelligente des réponses', desc: "Écrivez ou collez votre réponse et recevez un retour structuré sur l'exactitude scientifique, les idées manquantes, le vocabulaire et la qualité de la réponse.", points: ['Détection des mots-clés manquants', 'Vérification de la terminologie scientifique', 'Retour sur la structure et la logique'] },
        { tag: 'Préparation examens', title: 'Préparation aux examens officiels', desc: "Entraînez-vous avec des questions de biologie de type examen libanais, analysez des documents et maîtrisez les verbes d'action utilisés dans les examens officiels.", points: ['Questions basées sur des documents', "Maîtrise des verbes d'action", 'Barèmes officiels de notation'] },
        { tag: 'Progression', title: 'Suivi personnalisé', desc: 'Identifiez vos points forts, vos erreurs répétées, les leçons à renforcer et les compétences à travailler ensuite.', points: ['Détection des lacunes par chapitre', 'Suivi des erreurs répétées', 'Étapes suivantes recommandées'] },
      ],
    },
    why: {
      badge: 'Notre mission', title: 'Pourquoi BioMonitor AI ?',
      body: "De nombreux élèves comprennent les leçons de biologie, mais perdent des points parce qu'ils ont des difficultés à interpréter les documents, à utiliser des preuves scientifiques, à appliquer les verbes d'action et à organiser des réponses complètes. BioMonitor AI réunit l'apprentissage, l'entraînement, la correction et le suivi des progrès sur une seule plateforme.",
      pillars: [
        { title: 'Apprendre visuellement', desc: 'Les concepts biologiques sont expliqués à travers des schémas et des animations.' },
        { title: "S'entraîner sur des documents", desc: 'Des questions basées sur des documents qui reflètent le style des examens officiels.' },
        { title: 'Améliorer ses réponses', desc: "L'IA corrige chaque réponse selon le barème officiel." },
        { title: 'Suivre ses progrès', desc: "Repérez les erreurs répétées et concentrez votre révision là où c'est important." },
      ],
      scopeLabel: 'Sciences de la Vie en terminale — Thèmes couverts', completeSuffix: '% complet',
    },
    moreThan: {
      badge: 'Une plateforme. Tous les outils.', title: "Plus qu'un tuteur de biologie",
      subtitle: "BioMonitor AI est un écosystème d'apprentissage de la biologie complet — combinant la maîtrise des concepts, l'entraînement aux examens, la correction intelligente et un accompagnement personnalisé en un seul endroit.",
      points: ['Apprendre les concepts biologiques visuellement', "S'entraîner avec des questions basées sur des documents", 'Améliorer ses réponses aux examens officiels', 'Suivre ses progrès et ses erreurs répétées'],
      topicsLabel: 'Utile pour tous les thèmes de biologie',
      stats: ['Chapitres\nde biologie', 'Retour sur\nles réponses', "Questions\nd'entraînement"],
    },
    aiCorrection: {
      badge: 'Conçu pour les examens officiels', title: 'Comment fonctionne la correction IA ?',
      subtitle: "Ne mémorisez pas seulement — entraînez-vous à appliquer vos connaissances. Notre IA évalue vos réponses écrites par rapport aux exigences du barème officiel libanais, pour tous les chapitres de biologie.",
      steps: [
        { title: 'Choisir une question de biologie', desc: "Sélectionnez parmi n'importe quel chapitre : génétique, système nerveux, immunologie, reproduction, écologie, et plus encore." },
        { title: 'Rédiger votre réponse', desc: 'Construisez votre explication en utilisant la terminologie biologique appropriée et une séquence logique.' },
        { title: "L'IA analyse votre réponse", desc: "Le moteur vérifie les termes clés, l'utilisation des verbes d'action, l'exactitude scientifique et la cohérence logique." },
        { title: 'Recevoir un retour précis', desc: 'Des corrections instantanées mettant en évidence les mots-clés manquants, les idées incomplètes et les améliorations structurelles.' },
      ],
      demoLabel: "Exercice : Immunologie — Style examen officiel",
      demoQLabel: 'Question :', demoQ: 'Expliquez pourquoi la réponse immunitaire secondaire est plus rapide et plus amplifiée que la réponse immunitaire primaire.',
      demoALabel: 'Votre réponse :', demoA: "La réponse immunitaire secondaire est plus rapide et produit plus d'anticorps grâce aux cellules mémoire.",
      demoFLabel: 'Retour IA (1 / 2 points)',
      demoF1: 'Vous avez identifié les cellules mémoire — cela vaut 1 point. Pour obtenir la note maximale, expliquez le mécanisme avec précision.',
      demoMissing: 'Point manquant :',
      demoF2: 'Expliquez que lors de la deuxième exposition, les lymphocytes mémoire', demoCode1: 'se multiplient rapidement', demoAnd: ' et ', demoCode2: 'se différencient en cellules effectrices', demoF3: ", entraînant une production d'anticorps plus rapide et plus importante.",
    },
    questionBank: {
      badge: "Exercice officiel d'examen", title: "Exercice officiel d'examen en immunologie",
      subtitle: "Analysez un document d'immunologie, appliquez les bons verbes d'action et améliorez votre réponse à l'examen officiel.",
      difficulty: 'Moyen — 6 points', type: 'Analyse de document',
      qText: "En utilisant le graphique des réponses immunitaires primaire et secondaire, montrez que la réponse immunitaire secondaire est plus rapide et plus amplifiée que la réponse immunitaire primaire.",
      tags: ['Immunologie', 'Réponse anticorps', 'Montrer que'], btnTry: "Essayer l'exercice d'examen",
    },
    curriculum: {
      badge: 'Alignement curriculaire', title: "Aligné avec le programme de Sciences de la Vie du Ministère de l'Éducation libanais",
      body: "BioMonitor AI couvre l'intégralité du programme officiel de Sciences de la Vie (SV) en terminale — de la biologie moléculaire et la génétique à la régulation nerveuse, l'immunologie, la reproduction et l'écologie.",
      checklist: ['Tous les chapitres de terminale SV couverts', 'Terminologie officielle CRDP respectée', "Objectifs d'apprentissage spécifiques correspondants", "Questions d'analyse de documents style examen", "Maîtrise des verbes d'action officiels", "Questions d'examens passés & barèmes"],
    },
    testimonials: {
      title: 'Apprécié par les élèves libanais', subtitle: 'Découvrez comment BioMonitor AI transforme la préparation aux examens de biologie.',
      reviews: [
        { text: "Je confondais la méiose avec la mitose depuis des mois. Les schémas visuels ont clairement expliqué les différences, et l'IA a pointé exactement les mots-clés attendus par l'examinateur.", author: 'Nour M.', school: 'Élève de terminale SV, Beyrouth' },
        { text: "L'IA a corrigé ma question de génétique et m'a montré que j'avais oublié de mentionner « l'assortiment indépendant ». J'aurais perdu 3 points sans ce retour.", author: 'Elie K.', school: 'Élève de terminale SV, Byblos' },
        { text: "J'ai pratiqué des questions d'analyse de documents chaque jour pendant deux semaines. BioMonitor AI m'a appris à lire les graphiques et à extraire les bonnes preuves biologiques. Mes réponses se sont complètement améliorées.", author: 'Sarah A.', school: 'Élève de terminale SV, Sidon' },
      ],
    },
    faq: {
      title: 'Questions fréquemment posées', subtitle: 'Tout ce que vous devez savoir sur la plateforme et son fonctionnement.',
      items: [
        { q: 'Quels chapitres de biologie BioMonitor AI couvre-t-il ?', a: "BioMonitor AI couvre l'intégralité du programme de Sciences de la Vie (SV) en terminale : Biologie moléculaire, Génétique, Régulation nerveuse, Immunologie, Reproduction humaine et Écologie — le tout aligné avec le programme officiel CRDP libanais." },
        { q: 'Comment fonctionne la correction IA des réponses ?', a: "Vous rédigez ou collez votre réponse à une question de biologie. L'IA analyse votre réponse par rapport au barème officiel libanais — en vérifiant les mots-clés requis, l'utilisation des verbes d'action, la précision scientifique, la structure logique et les concepts manquants. Vous recevez un retour précis et actionnable." },
        { q: "Que sont les « verbes d'action » et pourquoi sont-ils importants à l'examen ?", a: "Les examens libanais de biologie utilisent des verbes d'action spécifiques (par ex. « expliquer », « comparer », « justifier », « déduire ») qui définissent exactement ce que l'examinateur attend. De nombreux élèves perdent des points en répondant de la mauvaise façon. BioMonitor AI vous aide à maîtriser ce que chaque verbe exige." },
        { q: "Qu'est-ce que la pratique des questions basées sur des documents ?", a: "Les examens officiels libanais de biologie comprennent des documents scientifiques — graphiques, tableaux, schémas et données expérimentales. BioMonitor AI vous entraîne à lire, interpréter et extraire des preuves biologiques de ces documents, une compétence essentielle pour l'examen." },
        { q: 'BioMonitor AI peut-il remplacer mon professeur ?', a: "Non — il complète votre professeur et votre manuel scolaire. BioMonitor AI est conçu pour l'auto-apprentissage, la révision et l'entraînement aux examens. Il vous apporte les retours et la répétition nécessaires pour consolider ce que vous apprenez en classe." },
        { q: 'BioMonitor AI est-il aligné sur les questions des examens officiels passés ?', a: "Oui. Notre banque de questions est construite à partir des examens officiels du Baccalauréat libanais de biologie et s'en inspire. Le moteur de correction IA est calibré par rapport aux barèmes officiels réels des sessions passées." },
      ],
    },
    finalCta: {
      title: 'Prêt à vous préparer plus intelligemment ?',
      subtitle: 'Rejoignez les élèves libanais de terminale qui apprennent la biologie, améliorent chaque réponse et abordent leur examen officiel avec une vraie confiance.',
      btnLesson: "Commencer la leçon d'immunologie", btnPractice: "Essayer l'exercice officiel d'examen",
      footnote: "Explorez un prototype fonctionnel avec apprentissage visuel, quiz interactif et correction de réponse officielle basée sur un barème.",
    },
    footer: {
      desc: "Le compagnon d'étude intelligent conçu pour le programme de Sciences de la Vie de terminale au Liban — apprendre, s'entraîner, corriger et progresser.",
      chaptersTitle: 'Chapitres de biologie', platformTitle: 'Plateforme', connectTitle: 'Contact',
      platformLinks: ['Leçons visuelles', 'Correction IA des réponses', "Exercices d'examen", 'Suivi des progrès', "Conseils d'étude"],
      copyright: `© ${new Date().getFullYear()} BioMonitor AI Lebanon. Tous droits réservés.`,
      badge: 'Conçu pour les élèves de terminale SV · Baccalauréat libanais',
    },
  },
} as const;

type T = typeof TRANSLATIONS.en;

interface LangCtx { lang: Lang; setLang: (l: Lang) => void; t: T; }
const LangContext = React.createContext<LangCtx>({ lang: 'en', setLang: () => {}, t: TRANSLATIONS.en });
const useLang = () => React.useContext(LangContext);

/* ══════════════════════════════════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════════════════════════════════ */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [, navigate] = useLocation();
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close lang dropdown on outside click
  useEffect(() => {
    if (!langOpen) return;
    const close = () => setLangOpen(false);
    document.addEventListener('click', close, { passive: true });
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  const links = [
    { label: t.nav.home, href: '#' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.about, href: '#why' },
  ];

  const LangDropdown = () => (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setLangOpen((o) => !o)}
        className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors px-2 py-1 rounded-lg hover:bg-muted"
        aria-label={t.lang.label}
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{lang === 'en' ? t.lang.en : t.lang.fr}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {langOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-1 w-36 rounded-xl bg-background border border-border shadow-lg overflow-hidden z-50"
          >
            {(['en', 'fr'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setLangOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-muted ${lang === l ? 'font-semibold text-primary bg-primary/5' : 'text-foreground/80'}`}
              >
                {l === 'en' ? t.lang.en : t.lang.fr}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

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

          {/* CTA + lang switcher + hamburger */}
          <div className="flex items-center gap-2">
            <LangDropdown />
            <Button
              className="hidden sm:flex rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
              onClick={() => navigate('/dashboard')}
            >
              {t.nav.startLearning}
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
                onClick={() => { setMobileOpen(false); navigate('/dashboard'); }}
              >
                {t.nav.startLearning}
              </Button>
              {/* Mobile language toggle */}
              <div className="flex gap-3 mt-2">
                {(['en', 'fr'] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-colors ${lang === l ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'}`}
                  >
                    {l === 'en' ? t.lang.en : t.lang.fr}
                  </button>
                ))}
              </div>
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

const BiologyIllustration = () => (
  <div className="relative w-full select-none" style={{ aspectRatio: '11/10' }}>

    {/* ── Dark biology-world background card ── */}
    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none"
      style={{ background: 'linear-gradient(145deg, #050E1C 0%, #0C1F38 55%, #060F1C 100%)' }}>
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(96,165,250,0.10) 1px, transparent 1px)',
        backgroundSize: '26px 26px'
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[440px] h-[440px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.16) 0%, transparent 65%)', opacity: 0.55 }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.13) 0%, transparent 65%)', opacity: 0.4 }} />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.11) 0%, transparent 65%)', opacity: 0.35 }} />
    </div>

    {/* ════════════════════════════════════════════════════════════
        MAIN SVG — biology world
       ════════════════════════════════════════════════════════════ */}
    <svg viewBox="0 0 680 600" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="relative z-10 w-full h-full" aria-hidden="true">
      <defs>
        <filter id="bglow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="sglow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id="bodyAura" cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.13"/>
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Faint orbital guide ring */}
      <ellipse cx="340" cy="300" rx="212" ry="190"
        stroke="rgba(96,165,250,0.05)" strokeWidth="1" fill="none" strokeDasharray="7 9"/>

      {/* ══ CONNECTION PATHWAYS (animated dots travel along these) ══ */}
      <path id="cpDna"    d="M 340,148 C 340,130 340,113 340,96"       stroke="rgba(96,165,250,0.28)"  strokeWidth="1.5" strokeDasharray="5 4"/>
      <path id="cpCell"   d="M 372,222 C 418,196 458,170 496,150"      stroke="rgba(45,212,191,0.28)"  strokeWidth="1.5" strokeDasharray="5 4"/>
      <path id="cpGraph"  d="M 378,292 C 428,292 474,294 518,296"      stroke="rgba(96,165,250,0.24)"  strokeWidth="1.5" strokeDasharray="5 4"/>
      <path id="cpImmune" d="M 368,350 C 408,376 450,396 492,412"      stroke="rgba(244,114,182,0.28)" strokeWidth="1.5" strokeDasharray="5 4"/>
      <path id="cpChrom"  d="M 308,350 C 266,378 224,404 184,424"      stroke="rgba(74,222,128,0.28)"  strokeWidth="1.5" strokeDasharray="5 4"/>
      <path id="cpNeuron" d="M 303,246 C 263,246 222,246 182,246"      stroke="rgba(167,139,250,0.28)" strokeWidth="1.5" strokeDasharray="5 4"/>

      {/* Traveling molecular dots */}
      <circle r="3" fill="#60A5FA" opacity="0.95" filter="url(#bglow)">
        <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#cpDna"/></animateMotion>
      </circle>
      <circle r="3" fill="#2DD4BF" opacity="0.95" filter="url(#bglow)">
        <animateMotion dur="3.1s" repeatCount="indefinite" begin="0.6s"><mpath href="#cpCell"/></animateMotion>
      </circle>
      <circle r="3" fill="#60A5FA" opacity="0.9" filter="url(#bglow)">
        <animateMotion dur="2.9s" repeatCount="indefinite" begin="1.1s"><mpath href="#cpGraph"/></animateMotion>
      </circle>
      <circle r="3" fill="#F472B6" opacity="0.95" filter="url(#bglow)">
        <animateMotion dur="3.3s" repeatCount="indefinite" begin="0.4s"><mpath href="#cpImmune"/></animateMotion>
      </circle>
      <circle r="3" fill="#4ADE80" opacity="0.95" filter="url(#bglow)">
        <animateMotion dur="2.7s" repeatCount="indefinite" begin="0.9s"><mpath href="#cpChrom"/></animateMotion>
      </circle>
      <circle r="3" fill="#A78BFA" opacity="0.95" filter="url(#bglow)">
        <animateMotion dur="2.4s" repeatCount="indefinite" begin="1.4s"><mpath href="#cpNeuron"/></animateMotion>
      </circle>

      {/* ══ CENTRAL HUMAN ANATOMY FIGURE ══════════════════════════ */}
      <ellipse cx="340" cy="298" rx="68" ry="108" fill="url(#bodyAura)"/>

      {/* Head */}
      <circle cx="340" cy="176" r="30" stroke="#2DD4BF" strokeWidth="1.6"
        fill="rgba(45,212,191,0.07)" filter="url(#sglow)"/>
      {/* Brain outline */}
      <path d="M 323,169 Q 328,161 335,164 Q 340,157 346,164 Q 353,161 357,169 Q 360,176 355,181 Q 358,188 352,191 Q 340,195 328,191 Q 322,188 325,181 Q 320,176 323,169 Z"
        stroke="#60A5FA" strokeWidth="0.9" fill="rgba(96,165,250,0.08)" opacity="0.75"/>
      {/* Eye dots */}
      <circle cx="333" cy="177" r="2.5" fill="#2DD4BF" opacity="0.7"/>
      <circle cx="348" cy="177" r="2.5" fill="#2DD4BF" opacity="0.7"/>

      {/* Neck */}
      <rect x="333" y="204" width="14" height="17" rx="6"
        stroke="#2DD4BF" strokeWidth="1.2" fill="rgba(45,212,191,0.05)"/>

      {/* Shoulders */}
      <path d="M 296,229 Q 308,223 340,221 Q 372,223 384,229"
        stroke="#2DD4BF" strokeWidth="1.5" fill="none"/>

      {/* Torso */}
      <path d="M 307,229 L 307,356 Q 324,364 340,366 Q 356,364 373,356 L 373,229 Z"
        stroke="#2DD4BF" strokeWidth="1.5" fill="rgba(45,212,191,0.03)"/>

      {/* Spine dashed line */}
      <line x1="340" y1="221" x2="340" y2="356"
        stroke="#60A5FA" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.25"/>

      {/* Ribcage arcs */}
      <path d="M 315,252 Q 340,246 365,252" stroke="#60A5FA" strokeWidth="0.7" fill="none" opacity="0.22"/>
      <path d="M 314,270 Q 340,264 366,270" stroke="#60A5FA" strokeWidth="0.7" fill="none" opacity="0.20"/>
      <path d="M 313,288 Q 340,282 367,288" stroke="#60A5FA" strokeWidth="0.7" fill="none" opacity="0.18"/>
      <path d="M 312,306 Q 340,300 368,306" stroke="#60A5FA" strokeWidth="0.7" fill="none" opacity="0.15"/>

      {/* Heart */}
      <path d="M 332,265 C 332,259 340,255 340,262 C 340,255 349,259 349,265 C 349,272 340,281 340,281 C 340,281 332,272 332,265 Z"
        stroke="#F472B6" strokeWidth="1.3" fill="rgba(244,114,182,0.13)" filter="url(#sglow)"/>

      {/* Lungs */}
      <ellipse cx="321" cy="299" rx="10" ry="18"
        stroke="#60A5FA" strokeWidth="0.9" fill="rgba(96,165,250,0.06)"/>
      <ellipse cx="360" cy="299" rx="10" ry="18"
        stroke="#60A5FA" strokeWidth="0.9" fill="rgba(96,165,250,0.06)"/>

      {/* Trachea + bronchi */}
      <line x1="340" y1="221" x2="340" y2="259"
        stroke="#2DD4BF" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5"/>
      <path d="M 340,259 Q 332,269 321,279" stroke="#2DD4BF" strokeWidth="1" fill="none" opacity="0.4"/>
      <path d="M 340,259 Q 348,269 360,279" stroke="#2DD4BF" strokeWidth="1" fill="none" opacity="0.4"/>

      {/* Diaphragm */}
      <path d="M 309,320 Q 340,326 371,320"
        stroke="#2DD4BF" strokeWidth="0.8" fill="none" opacity="0.35"/>

      {/* Intestines simplified loop */}
      <path d="M 322,333 Q 340,327 358,333 Q 370,341 356,349 Q 340,355 324,349 Q 310,341 322,333 Z"
        stroke="#4ADE80" strokeWidth="0.9" fill="rgba(74,222,128,0.05)" opacity="0.6"/>

      {/* Pelvis curve */}
      <path d="M 307,356 Q 317,369 340,373 Q 363,369 373,356"
        stroke="#2DD4BF" strokeWidth="1.3" fill="none"/>

      {/* Arms */}
      <path d="M 307,245 Q 280,276 263,316" stroke="#2DD4BF" strokeWidth="1.3" fill="none"/>
      <path d="M 263,316 Q 255,336 251,356" stroke="#2DD4BF" strokeWidth="1.1" fill="none"/>
      <path d="M 373,245 Q 400,276 417,316" stroke="#2DD4BF" strokeWidth="1.3" fill="none"/>
      <path d="M 417,316 Q 425,336 429,356" stroke="#2DD4BF" strokeWidth="1.1" fill="none"/>

      {/* Legs */}
      <path d="M 321,371 Q 317,417 313,463" stroke="#2DD4BF" strokeWidth="1.3" fill="none"/>
      <path d="M 313,463 Q 311,483 309,503" stroke="#2DD4BF" strokeWidth="1.1" fill="none"/>
      <path d="M 360,371 Q 364,417 368,463" stroke="#2DD4BF" strokeWidth="1.3" fill="none"/>
      <path d="M 368,463 Q 370,483 372,503" stroke="#2DD4BF" strokeWidth="1.1" fill="none"/>

      {/* ══ 1. DNA DOUBLE HELIX — top center ═════════════════════ */}
      <g transform="translate(298, 14)">
        {/* Label */}
        <rect x="2" y="0" width="80" height="14" rx="7"
          fill="rgba(96,165,250,0.16)" stroke="rgba(96,165,250,0.32)" strokeWidth="0.8"/>
        <text x="42" y="10" fontSize="6.5" fill="#93C5FD" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.5">DNA &amp; GENETICS</text>
        {/* Strand A — blue, S-curve */}
        <path d="M 42,18 C 42,23.5 56,28.5 56,34 C 56,39.5 42,44.5 42,50 C 42,55.5 28,60.5 28,66 C 28,71.5 42,76.5 42,82 C 42,87.5 56,92.5 56,98"
          stroke="#60A5FA" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Strand B — green, mirror S-curve */}
        <path d="M 42,18 C 42,23.5 28,28.5 28,34 C 28,39.5 42,44.5 42,50 C 42,55.5 56,60.5 56,66 C 56,71.5 42,76.5 42,82 C 42,87.5 28,92.5 28,98"
          stroke="#34D399" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Base-pair rungs at max-spread positions */}
        <line x1="29" y1="34" x2="55" y2="34" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3"/>
        <circle cx="56" cy="34" r="3.5" fill="#60A5FA" opacity="0.9"/>
        <circle cx="28" cy="34" r="3.5" fill="#34D399" opacity="0.9"/>
        <line x1="29" y1="50" x2="55" y2="50" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3"/>
        <circle cx="28" cy="50" r="3.5" fill="#60A5FA" opacity="0.9"/>
        <circle cx="56" cy="50" r="3.5" fill="#34D399" opacity="0.9"/>
        <line x1="29" y1="66" x2="55" y2="66" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3"/>
        <circle cx="56" cy="66" r="3.5" fill="#60A5FA" opacity="0.9"/>
        <circle cx="28" cy="66" r="3.5" fill="#34D399" opacity="0.9"/>
        <line x1="29" y1="82" x2="55" y2="82" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3"/>
        <circle cx="28" cy="82" r="3.5" fill="#60A5FA" opacity="0.9"/>
        <circle cx="56" cy="82" r="3.5" fill="#34D399" opacity="0.9"/>
        {/* Crossing dots */}
        <circle cx="42" cy="18" r="2" fill="white" opacity="0.25"/>
        <circle cx="42" cy="50" r="2" fill="white" opacity="0.22"/>
        <circle cx="42" cy="82" r="2" fill="white" opacity="0.22"/>
      </g>

      {/* ══ 2. EUKARYOTIC CELL — upper right ═════════════════════ */}
      <g transform="translate(486, 88)">
        {/* Label */}
        <rect x="-4" y="-14" width="88" height="14" rx="7"
          fill="rgba(45,212,191,0.16)" stroke="rgba(45,212,191,0.32)" strokeWidth="0.8"/>
        <text x="40" y="-4" fontSize="6.5" fill="#5EEAD4" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.5">CELL BIOLOGY</text>
        {/* Outer membrane */}
        <ellipse cx="50" cy="52" rx="50" ry="44"
          stroke="#2DD4BF" strokeWidth="1.6" fill="rgba(45,212,191,0.06)" opacity="0.9"/>
        <ellipse cx="50" cy="52" rx="50" ry="44"
          stroke="rgba(45,212,191,0.18)" strokeWidth="0.5" fill="none" strokeDasharray="2 3"/>
        {/* Nucleus */}
        <ellipse cx="50" cy="52" rx="18" ry="15"
          stroke="#60A5FA" strokeWidth="1.4" fill="rgba(96,165,250,0.14)"/>
        {/* Nuclear pores */}
        <circle cx="68" cy="52" r="1.5" fill="#60A5FA" opacity="0.5"/>
        <circle cx="59" cy="38" r="1.5" fill="#60A5FA" opacity="0.5"/>
        <circle cx="41" cy="38" r="1.5" fill="#60A5FA" opacity="0.5"/>
        <circle cx="32" cy="52" r="1.5" fill="#60A5FA" opacity="0.5"/>
        <circle cx="41" cy="66" r="1.5" fill="#60A5FA" opacity="0.5"/>
        <circle cx="59" cy="66" r="1.5" fill="#60A5FA" opacity="0.5"/>
        {/* Nucleolus */}
        <circle cx="50" cy="52" r="6" fill="#60A5FA" opacity="0.32"/>
        {/* Chromatin */}
        <path d="M 42,49 Q 46,45 50,49 Q 54,53 58,49"
          stroke="#818CF8" strokeWidth="1" fill="none" opacity="0.6"/>
        <path d="M 42,56 Q 46,60 50,56 Q 54,52 58,56"
          stroke="#818CF8" strokeWidth="1" fill="none" opacity="0.5"/>
        {/* Mitochondria */}
        <g transform="rotate(-35 20 30)">
          <ellipse cx="20" cy="30" rx="10" ry="5"
            stroke="#0EA5E9" strokeWidth="1.2" fill="rgba(14,165,233,0.14)"/>
          <path d="M 13,30 Q 16,27 19,30 Q 22,33 25,30"
            stroke="#0EA5E9" strokeWidth="0.8" fill="none" opacity="0.6"/>
        </g>
        <g transform="rotate(20 76 72)">
          <ellipse cx="76" cy="72" rx="9" ry="4.5"
            stroke="#0EA5E9" strokeWidth="1.1" fill="rgba(14,165,233,0.12)"/>
        </g>
        {/* Chloroplast */}
        <g transform="rotate(18 18 72)">
          <ellipse cx="18" cy="72" rx="11" ry="5.5"
            stroke="#34D399" strokeWidth="1.2" fill="rgba(52,211,153,0.13)"/>
          <line x1="9" y1="72" x2="27" y2="72" stroke="#34D399" strokeWidth="0.8" opacity="0.5"/>
        </g>
        {/* Endoplasmic reticulum */}
        <path d="M 33,66 Q 38,60 44,66 Q 50,72 56,66 Q 62,60 66,66"
          stroke="#A78BFA" strokeWidth="1" fill="none" opacity="0.5"/>
        {/* Ribosomes */}
        <circle cx="76" cy="36" r="2.5" fill="#6EE7B7" opacity="0.68"/>
        <circle cx="82" cy="50" r="2.5" fill="#6EE7B7" opacity="0.68"/>
        <circle cx="68" cy="26" r="2.5" fill="#6EE7B7" opacity="0.68"/>
        <circle cx="28" cy="26" r="2.5" fill="#6EE7B7" opacity="0.68"/>
        <circle cx="16" cy="48" r="2.5" fill="#6EE7B7" opacity="0.68"/>
        {/* Vacuole */}
        <ellipse cx="68" cy="36" rx="8" ry="6"
          stroke="#BAE6FD" strokeWidth="0.9" fill="rgba(186,230,253,0.08)" opacity="0.7"/>
      </g>

      {/* ══ 3. SCIENTIFIC GRAPH — right middle ═══════════════════ */}
      <g transform="translate(522, 250)">
        <rect x="0" y="0" width="114" height="85" rx="8"
          fill="rgba(4,12,26,0.90)" stroke="rgba(96,165,250,0.26)" strokeWidth="1"/>
        <rect x="8" y="7" width="72" height="13" rx="6.5" fill="rgba(96,165,250,0.14)"/>
        <text x="44" y="16.5" fontSize="6.5" fill="#93C5FD" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.3">IMMUNE GRAPH</text>
        {/* Graph area */}
        <rect x="10" y="24" width="94" height="53" rx="4" fill="rgba(8,22,48,0.65)"/>
        {/* Grid */}
        <line x1="16" y1="36" x2="100" y2="36" stroke="rgba(96,165,250,0.10)" strokeWidth="0.5"/>
        <line x1="16" y1="48" x2="100" y2="48" stroke="rgba(96,165,250,0.10)" strokeWidth="0.5"/>
        <line x1="16" y1="60" x2="100" y2="60" stroke="rgba(96,165,250,0.10)" strokeWidth="0.5"/>
        {/* Primary response curve */}
        <path d="M 16,75 L 25,75 C 33,75 38,61 44,53 C 50,45 54,55 60,65 C 64,71 70,73 78,74"
          stroke="#60A5FA" strokeWidth="1.8" fill="none"/>
        <path d="M 16,75 L 25,75 C 33,75 38,61 44,53 C 50,45 54,55 60,65 C 64,71 70,73 78,74 L 78,75 Z"
          fill="rgba(96,165,250,0.14)"/>
        {/* Secondary response curve */}
        <path d="M 60,75 L 65,75 C 69,63 72,30 76,27 C 80,27 84,39 88,51 C 92,62 96,70 100,73"
          stroke="#34D399" strokeWidth="1.8" fill="none"/>
        <path d="M 60,75 L 65,75 C 69,63 72,30 76,27 C 80,27 84,39 88,51 C 92,62 96,70 100,73 L 100,75 Z"
          fill="rgba(52,211,153,0.14)"/>
        {/* Peak dots */}
        <circle cx="44" cy="53" r="2.5" fill="#60A5FA" filter="url(#bglow)"/>
        <circle cx="76" cy="27" r="2.5" fill="#34D399" filter="url(#bglow)"/>
        {/* Axes */}
        <line x1="16" y1="75" x2="102" y2="75" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8"/>
        <line x1="16" y1="24" x2="16" y2="75" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8"/>
        {/* Legend */}
        <line x1="10" y1="83" x2="20" y2="83" stroke="#60A5FA" strokeWidth="1.5"/>
        <text x="22" y="85" fontSize="5.5" fill="#93C5FD" fontFamily="DM Sans, sans-serif">Primary</text>
        <line x1="58" y1="83" x2="68" y2="83" stroke="#34D399" strokeWidth="1.5"/>
        <text x="70" y="85" fontSize="5.5" fill="#6EE7B7" fontFamily="DM Sans, sans-serif">Secondary</text>
      </g>

      {/* ══ 4. IMMUNE CELLS + ANTIBODY — lower right ═════════════ */}
      <g transform="translate(474, 370)">
        {/* Label */}
        <rect x="-4" y="-14" width="90" height="14" rx="7"
          fill="rgba(244,114,182,0.16)" stroke="rgba(244,114,182,0.32)" strokeWidth="0.8"/>
        <text x="41" y="-4" fontSize="6.5" fill="#F9A8D4" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.5">IMMUNOLOGY</text>
        {/* B-lymphocyte */}
        <circle cx="22" cy="32" r="18" stroke="#F472B6" strokeWidth="1.3" fill="rgba(244,114,182,0.08)"/>
        <line x1="40" y1="32" x2="45" y2="32" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="37" y1="19" x2="41" y2="15" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="27" y1="14" x2="27" y2="9"  stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="14" y1="19" x2="10" y2="15" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="4"  y1="32" x2="-1" y2="32" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="14" y1="45" x2="10" y2="49" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="27" y1="50" x2="27" y2="55" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <line x1="37" y1="45" x2="41" y2="49" stroke="#F472B6" strokeWidth="1" opacity="0.5"/>
        <circle cx="22" cy="32" r="9" fill="rgba(244,114,182,0.18)" stroke="#F472B6" strokeWidth="0.8"/>
        {/* T-lymphocyte */}
        <circle cx="68" cy="32" r="16" stroke="#E879F9" strokeWidth="1.3" fill="rgba(232,121,249,0.08)"/>
        <line x1="84" y1="32" x2="88" y2="32" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <line x1="79" y1="21" x2="83" y2="17" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <line x1="68" y1="16" x2="68" y2="12" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <line x1="57" y1="21" x2="53" y2="17" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <line x1="52" y1="32" x2="48" y2="32" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <line x1="57" y1="43" x2="53" y2="47" stroke="#E879F9" strokeWidth="1" opacity="0.5"/>
        <circle cx="68" cy="32" r="8" fill="rgba(232,121,249,0.18)" stroke="#E879F9" strokeWidth="0.8"/>
        {/* Y-shaped antibody */}
        <path d="M 114,66 L 114,52 C 114,50 116,48 118,48 C 120,48 122,50 122,52 L 122,66"
          stroke="#F472B6" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <rect x="112" y="64" width="12" height="5" rx="2.5"
          fill="rgba(244,114,182,0.2)" stroke="#F472B6" strokeWidth="0.8"/>
        <line x1="118" y1="48" x2="118" y2="42" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M 118,42 C 114,36 108,30 104,24"
          stroke="#F472B6" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="104" cy="24" r="4" fill="rgba(244,114,182,0.25)" stroke="#F472B6" strokeWidth="1.2"/>
        <path d="M 118,42 C 122,36 128,30 132,24"
          stroke="#F472B6" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="132" cy="24" r="4" fill="rgba(244,114,182,0.25)" stroke="#F472B6" strokeWidth="1.2"/>
        {/* Antigen dots */}
        <circle cx="26" cy="66" r="4" stroke="#FCA5A5" strokeWidth="0.8" fill="rgba(252,165,165,0.1)"/>
        <circle cx="26" cy="66" r="1.8" fill="#FCA5A5" opacity="0.6"/>
        <circle cx="56" cy="68" r="4" stroke="#FCA5A5" strokeWidth="0.8" fill="rgba(252,165,165,0.1)"/>
        <circle cx="56" cy="68" r="1.8" fill="#FCA5A5" opacity="0.6"/>
        <circle cx="80" cy="65" r="4" stroke="#FCA5A5" strokeWidth="0.8" fill="rgba(252,165,165,0.1)"/>
        <circle cx="80" cy="65" r="1.8" fill="#FCA5A5" opacity="0.6"/>
      </g>

      {/* ══ 5. CHROMOSOME PAIR — lower left ══════════════════════ */}
      <g transform="translate(88, 384)">
        {/* Label */}
        <rect x="-4" y="-14" width="90" height="14" rx="7"
          fill="rgba(74,222,128,0.16)" stroke="rgba(74,222,128,0.32)" strokeWidth="0.8"/>
        <text x="41" y="-4" fontSize="6.5" fill="#86EFAC" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.5">CHROMOSOME</text>
        {/* X-chromosome */}
        <path d="M 16,0 Q 20,10 16,20 Q 20,30 16,40"
          stroke="#4ADE80" strokeWidth="6.5" strokeLinecap="round" fill="none"/>
        <path d="M 0,16 Q 10,20 20,16 Q 30,20 38,16"
          stroke="#60A5FA" strokeWidth="6.5" strokeLinecap="round" fill="none"/>
        <circle cx="19" cy="18" r="5.5" fill="#4ADE80" opacity="0.9"/>
        <rect x="14" y="3"  width="5" height="3.5" rx="1.5" fill="#86EFAC" opacity="0.6"/>
        <rect x="14" y="34" width="5" height="3.5" rx="1.5" fill="#86EFAC" opacity="0.6"/>
        <rect x="4"  y="14" width="3.5" height="4" rx="1.5" fill="#93C5FD" opacity="0.6"/>
        <rect x="31" y="14" width="3.5" height="4" rx="1.5" fill="#93C5FD" opacity="0.6"/>
        {/* Y-chromosome */}
        <path d="M 58,34 L 58,52" stroke="#34D399" strokeWidth="5.5" strokeLinecap="round"/>
        <path d="M 58,34 Q 52,26 47,18" stroke="#34D399" strokeWidth="5.5" strokeLinecap="round"/>
        <path d="M 58,34 Q 64,26 69,18" stroke="#34D399" strokeWidth="5.5" strokeLinecap="round"/>
        <circle cx="58" cy="34" r="5" fill="#34D399"/>
        <rect x="56" y="42" width="4.5" height="3" rx="1.5" fill="#6EE7B7" opacity="0.7"/>
        {/* Base-pair snippet */}
        <circle cx="16" cy="62" r="3" fill="#4ADE80" opacity="0.7"/>
        <circle cx="72" cy="62" r="3" fill="#60A5FA" opacity="0.7"/>
        <line x1="19" y1="62" x2="69" y2="62" stroke="rgba(255,255,255,0.18)" strokeWidth="1.1"/>
        <text x="38" y="65.5" fontSize="6" fill="rgba(255,255,255,0.28)" textAnchor="middle"
          fontFamily="monospace">A-T</text>
        <circle cx="16" cy="76" r="3" fill="#4ADE80" opacity="0.7"/>
        <circle cx="72" cy="76" r="3" fill="#60A5FA" opacity="0.7"/>
        <line x1="19" y1="76" x2="69" y2="76" stroke="rgba(255,255,255,0.18)" strokeWidth="1.1"/>
        <text x="38" y="79.5" fontSize="6" fill="rgba(255,255,255,0.28)" textAnchor="middle"
          fontFamily="monospace">G-C</text>
      </g>

      {/* ══ 6. NEURON — left ══════════════════════════════════════ */}
      <g transform="translate(46, 170)">
        {/* Label */}
        <rect x="12" y="-14" width="90" height="14" rx="7"
          fill="rgba(167,139,250,0.16)" stroke="rgba(167,139,250,0.32)" strokeWidth="0.8"/>
        <text x="57" y="-4" fontSize="6.5" fill="#C4B5FD" textAnchor="middle"
          fontFamily="DM Sans, sans-serif" fontWeight="600" letterSpacing="0.5">NEUROSCIENCE</text>
        {/* Soma */}
        <circle cx="60" cy="62" r="20" stroke="#A78BFA" strokeWidth="1.5" fill="rgba(167,139,250,0.10)"/>
        <circle cx="60" cy="62" r="10" fill="rgba(167,139,250,0.18)" stroke="#A78BFA" strokeWidth="0.8"/>
        <circle cx="60" cy="62" r="4"  fill="#A78BFA" opacity="0.4"/>
        {/* Dendrites */}
        <path d="M 46,46 C 34,30 22,20 14,12" stroke="#A78BFA" strokeWidth="1.5" fill="none"/>
        <path d="M 34,30 C 26,26 18,26 12,30"  stroke="#A78BFA" strokeWidth="1"   fill="none"/>
        <path d="M 22,20 C 16,16 10,18 7,23"   stroke="#A78BFA" strokeWidth="0.9" fill="none"/>
        <path d="M 42,62 C 28,60 16,58 8,54"   stroke="#A78BFA" strokeWidth="1.5" fill="none"/>
        <path d="M 20,58 C 14,52 8,48 4,42"    stroke="#A78BFA" strokeWidth="1"   fill="none"/>
        <path d="M 46,76 C 32,84 20,90 10,94"  stroke="#A78BFA" strokeWidth="1.5" fill="none"/>
        <path d="M 28,87 C 22,93 18,100 16,108" stroke="#A78BFA" strokeWidth="0.9" fill="none"/>
        <path d="M 58,44 C 56,30 52,18 48,8"   stroke="#A78BFA" strokeWidth="1.3" fill="none"/>
        <path d="M 52,24 C 46,20 40,20 36,24"  stroke="#A78BFA" strokeWidth="0.9" fill="none"/>
        {/* Axon */}
        <path d="M 80,64 C 92,64 104,66 118,68" stroke="#60A5FA" strokeWidth="2" fill="none"/>
        {/* Myelin sheaths */}
        <rect x="85"  y="61" width="5" height="7" rx="2.5" fill="rgba(96,165,250,0.22)" stroke="#60A5FA" strokeWidth="0.6"/>
        <rect x="93"  y="61" width="5" height="7" rx="2.5" fill="rgba(96,165,250,0.22)" stroke="#60A5FA" strokeWidth="0.6"/>
        <rect x="101" y="61" width="5" height="7" rx="2.5" fill="rgba(96,165,250,0.22)" stroke="#60A5FA" strokeWidth="0.6"/>
        {/* Axon terminals */}
        <circle cx="118" cy="64" r="3"   fill="#60A5FA" opacity="0.7"/>
        <circle cx="116" cy="72" r="2.5" fill="#60A5FA" opacity="0.55"/>
        <circle cx="122" cy="70" r="2"   fill="#60A5FA" opacity="0.45"/>
        {/* Dendrite terminal bulbs */}
        <circle cx="14" cy="12"  r="3" fill="#A78BFA" opacity="0.65"/>
        <circle cx="7"  cy="23"  r="3" fill="#A78BFA" opacity="0.65"/>
        <circle cx="4"  cy="42"  r="3" fill="#A78BFA" opacity="0.65"/>
        <circle cx="8"  cy="54"  r="3" fill="#A78BFA" opacity="0.65"/>
        <circle cx="10" cy="94"  r="3" fill="#A78BFA" opacity="0.65"/>
        {/* Synaptic vesicles */}
        <circle cx="58" cy="57" r="2" fill="rgba(167,139,250,0.55)"/>
        <circle cx="64" cy="60" r="2" fill="rgba(167,139,250,0.55)"/>
        <circle cx="57" cy="67" r="2" fill="rgba(167,139,250,0.55)"/>
        <circle cx="65" cy="68" r="2" fill="rgba(167,139,250,0.55)"/>
      </g>

      {/* Ambient scattered molecules */}
      <circle cx="470" cy="55"  r="2" fill="#60A5FA" opacity="0.50"/>
      <circle cx="514" cy="85"  r="2" fill="#34D399" opacity="0.40"/>
      <circle cx="578" cy="170" r="2" fill="#A78BFA" opacity="0.40"/>
      <circle cx="596" cy="342" r="2" fill="#F472B6" opacity="0.38"/>
      <circle cx="572" cy="516" r="2" fill="#4ADE80" opacity="0.35"/>
      <circle cx="416" cy="542" r="2" fill="#60A5FA" opacity="0.40"/>
      <circle cx="218" cy="530" r="2" fill="#34D399" opacity="0.42"/>
      <circle cx="94"  cy="490" r="2" fill="#A78BFA" opacity="0.38"/>
      <circle cx="56"  cy="374" r="2" fill="#60A5FA" opacity="0.35"/>
      <circle cx="62"  cy="134" r="2" fill="#4ADE80" opacity="0.42"/>
      <circle cx="196" cy="78"  r="2" fill="#F472B6" opacity="0.35"/>
      <circle cx="382" cy="42"  r="2" fill="#34D399" opacity="0.40"/>
    </svg>

    {/* ════════════════════════════════════════════════════════════
        HTML OVERLAY CARDS (Framer Motion)
       ════════════════════════════════════════════════════════════ */}

    {/* AI Feedback Panel */}
    <motion.div
      className="absolute z-20 rounded-2xl p-3"
      style={{
        bottom: '11%', right: '1%', width: 164,
        background: 'rgba(4,12,26,0.94)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(96,165,250,0.24)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.48), 0 0 0 1px rgba(96,165,250,0.07)'
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: [0,-6,0] as number[] }}
      transition={{ delay: 0.5, duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="flex items-center gap-1.5 mb-2.5">
        <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(14,165,233,0.22)' }}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="5" stroke="#38BDF8" strokeWidth="1.5"/>
            <path d="M3 6L5 8L9 4" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-[8.5px] font-bold text-sky-300 uppercase tracking-wider">AI Feedback</span>
        <span className="ml-auto text-[8.5px] font-extrabold" style={{ color: '#34D399' }}>18/20</span>
      </div>
      {([
        ['Scientific accuracy', 90, '#60A5FA', '#2DD4BF'],
        ['Key vocabulary',      76, '#2DD4BF', '#4ADE80'],
        ['Answer structure',    83, '#4ADE80', '#60A5FA'],
      ] as [string,number,string,string][]).map(([label,val,c1,c2]) => (
        <div key={label} className="mb-1.5 last:mb-0">
          <div className="flex justify-between mb-0.5">
            <span className="text-[7px]" style={{ color: '#94A3B8' }}>{label}</span>
            <span className="text-[7px] font-bold" style={{ color: '#CBD5E1' }}>{val}%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full"
              style={{ width:`${val}%`, background:`linear-gradient(to right,${c1},${c2})` }}/>
          </div>
        </div>
      ))}
      <div className="mt-2 pt-1.5" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <p className="text-[7px] leading-snug" style={{ color: '#94A3B8' }}>
          <span style={{ color: '#38BDF8' }}>✦</span>{' '}Add membrane transport steps
        </p>
        <p className="text-[7px] leading-snug mt-0.5" style={{ color: '#94A3B8' }}>
          <span style={{ color: '#34D399' }}>✦</span>{' '}Mention ATP synthesis role
        </p>
      </div>
    </motion.div>

    {/* Exam Document Card */}
    <motion.div
      className="absolute z-20 rounded-xl p-2.5"
      style={{
        top: '3%', left: '33%', width: 142,
        background: 'rgba(4,12,26,0.94)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(45,212,191,0.22)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.42)'
      }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: [0,-5,0] as number[] }}
      transition={{ delay: 0.7, duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(45,212,191,0.18)' }}>
          <svg width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="8" height="8" rx="1.5" stroke="#2DD4BF" strokeWidth="1.2"/>
            <path d="M2.5 5L4 6.5L7.5 3.5" stroke="#2DD4BF" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="text-[8.5px] font-bold text-teal-300">Exam Practice</span>
        <div className="ml-auto text-[6.5px] px-1.5 py-0.5 rounded-full font-semibold"
          style={{ background: 'rgba(74,222,128,0.15)', color: '#4ADE80' }}>Bac 2024</div>
      </div>
      <div className="space-y-1.5">
        {[true,true,false].map((done,i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: done ? 'rgba(52,211,153,0.2)' : 'rgba(251,191,36,0.15)' }}>
              {done
                ? <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><path d="M1.5 4L3 5.5L6.5 2" stroke="#34D399" strokeWidth="1.3" strokeLinecap="round"/></svg>
                : <svg width="7" height="7" viewBox="0 0 8 8" fill="none"><path d="M2 4L6 4" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round"/></svg>
              }
            </div>
            <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div className="h-full rounded-full"
                style={{ width: done ? '100%' : '60%', background: done ? 'rgba(52,211,153,0.5)' : 'rgba(251,191,36,0.4)' }}/>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1 mt-2 pt-1.5"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <span className="text-[7px] font-bold" style={{ color: '#34D399' }}>Score: 17/20</span>
        <span className="ml-auto text-[6.5px]" style={{ color: '#475569' }}>Official Style</span>
      </div>
    </motion.div>

    {/* Progress Card */}
    <motion.div
      className="absolute z-20 rounded-xl p-2.5"
      style={{
        top: '21%', left: '0%', width: 116,
        background: 'rgba(4,12,26,0.92)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(167,139,250,0.22)',
        boxShadow: '0 6px 20px rgba(0,0,0,0.40)'
      }}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, y: [0,-4,0] as number[] }}
      transition={{ delay: 0.9, duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <p className="text-[7px] font-bold uppercase tracking-wide mb-1.5" style={{ color: '#A78BFA' }}>
        Your Progress
      </p>
      {([
        ['Genetics',     88, '#4ADE80'],
        ['Immunology',   74, '#F472B6'],
        ['Cell Biology', 78, '#60A5FA'],
        ['Neuroscience', 66, '#A78BFA'],
        ['Ecology',      60, '#34D399'],
      ] as [string,number,string][]).map(([label,val,c]) => (
        <div key={label} className="mb-1 last:mb-0">
          <div className="flex justify-between mb-0.5">
            <span className="text-[6.5px]" style={{ color: '#64748B' }}>{label}</span>
            <span className="text-[6.5px] font-bold" style={{ color: '#94A3B8' }}>{val}%</span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div className="h-full rounded-full" style={{ width:`${val}%`, background: c }}/>
          </div>
        </div>
      ))}
    </motion.div>

    {/* Achievement Badge */}
    <motion.div
      className="absolute z-20 rounded-xl flex items-center gap-2 px-2.5 py-2"
      style={{
        bottom: '20%', left: '0%',
        background: 'rgba(4,12,26,0.92)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(251,191,36,0.25)',
        boxShadow: '0 6px 16px rgba(0,0,0,0.34)'
      }}
      animate={{ y:[0,-6,0] as number[], scale:[1,1.03,1] as number[] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
    >
      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(251,191,36,0.15)' }}>
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2L12.4 7.5L18.5 8.2L14 12.5L15.3 18.5L10 15.5L4.7 18.5L6 12.5L1.5 8.2L7.6 7.5Z"
            fill="#FBBF24" stroke="#F59E0B" strokeWidth="0.7"/>
        </svg>
      </div>
      <div>
        <p className="text-[8px] font-bold leading-none" style={{ color: '#E2E8F0' }}>Achievement</p>
        <p className="text-[7.5px] leading-none mt-0.5" style={{ color: '#FBBF24' }}>Biology Expert 🎓</p>
      </div>
    </motion.div>

  </div>
);
const Hero = () => {
  const [, navigate] = useLocation();
  const { t } = useLang();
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
            <span>{t.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeIn}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl mb-6"
          >
            {t.hero.h1}{' '}
            <span className="text-gradient">{t.hero.h2}</span>
            <br />
            {t.hero.h3}
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeIn} className="text-lg text-muted-foreground leading-relaxed mb-3 max-w-xl">
            {t.hero.subtitle}
          </motion.p>

          {/* Supporting line */}
          <motion.p variants={fadeIn} className="text-sm text-muted-foreground/70 mb-9 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-secondary flex-shrink-0" />
            {t.hero.supporting}
          </motion.p>

          {/* CTAs — three buttons */}
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto mb-12">
            <Button
              size="lg"
              className="h-12 px-7 text-base font-semibold rounded-full bg-gradient-to-r from-primary to-[hsl(191_95%_38%)] text-white shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              onClick={() => navigate('/dashboard')}
            >
              {t.hero.btnStart}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base font-medium rounded-full border-primary/25 text-primary hover:bg-primary/5 hover:border-primary/40 transition-all duration-200"
              onClick={() => navigate('/exam-practice')}
            >
              <ClipboardList className="mr-2 h-4 w-4 text-accent" />
              {t.hero.btnExam}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-7 text-base font-medium rounded-full border-secondary/25 text-secondary hover:bg-secondary/5 hover:border-secondary/40 transition-all duration-200"
              onClick={() => document.querySelector('#ai-correction')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Brain className="mr-2 h-4 w-4" />
              {t.hero.btnAI}
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div variants={fadeIn} className="flex items-center gap-6 sm:gap-10 flex-wrap">
            {([
              { value: '6+', icon: BookOpen, idx: 0 },
              { value: 'AI', icon: Brain, idx: 1 },
              { value: '100%', icon: Award, idx: 2 },
            ] as const).map(({ value, icon: Icon, idx }) => (
              <div key={value} className="flex items-center gap-3 group">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary/15 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground leading-none">{value}</p>
                  <p className="text-xs text-muted-foreground whitespace-pre-line mt-0.5">{t.hero.stats[idx]}</p>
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
  const { t } = useLang();
  const icons = [Eye, MessageSquare, ClipboardList, TrendingUp];
  const colors = ['text-primary bg-primary/10', 'text-accent bg-accent/10', 'text-secondary bg-secondary/10', 'text-primary bg-primary/10'];
  const borders = ['border-primary/15', 'border-accent/15', 'border-secondary/15', 'border-primary/15'];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">{t.features.badge}</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{t.features.title}</h2>
          <p className="text-muted-foreground text-lg">{t.features.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Card className={`h-full flex flex-col border ${borders[i]} bg-gradient-to-b from-background to-muted/20 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group`}>
                  <CardHeader className="pb-3">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${colors[i]} group-hover:scale-110 transition-transform`}>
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
const WhyBioMonitor = () => {
  const { t } = useLang();
  const pillarIcons = [Eye, FileText, CheckCircle2, TrendingUp];
  const chapters = [
    { chapter: 'Molecular Biology', topics: 'DNA, RNA, protein synthesis, enzyme regulation', pct: 88, color: 'from-primary to-accent' },
    { chapter: 'Genetics', topics: 'Heredity, mutations, genetic disorders, karyotype', pct: 84, color: 'from-accent to-secondary' },
    { chapter: 'Nervous Regulation', topics: 'Neuron, synapse, reflex arc, nervous system', pct: 80, color: 'from-secondary to-primary' },
    { chapter: 'Immunity', topics: 'Humoral & cell-mediated, vaccines, blood groups', pct: 92, color: 'from-primary to-accent' },
    { chapter: 'Reproduction', topics: 'Gametogenesis, hormonal cycles, embryology', pct: 76, color: 'from-accent to-secondary' },
    { chapter: 'Ecology & Environment', topics: 'Ecosystems, energy flow, environmental impact', pct: 70, color: 'from-secondary to-primary' },
  ];
  return (
  <section id="why" className="py-24 bg-primary/5">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left text */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.div variants={fadeIn}>
            <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">{t.why.badge}</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 leading-tight">{t.why.title}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{t.why.body}</p>
          </motion.div>

          {/* 4 pillars */}
          <div className="grid sm:grid-cols-2 gap-4">
            {t.why.pillars.map(({ title, desc }, i) => {
              const Icon = pillarIcons[i];
              return (
                <motion.div key={title} variants={fadeIn} className="flex gap-3 p-4 rounded-2xl bg-background border border-border/40 shadow-sm">
                  <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">{title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right — topic scope visual */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideRight} className="relative">
          <div className="rounded-3xl bg-gradient-to-br from-primary/8 to-accent/8 border border-primary/10 p-8 shadow-xl">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">{t.why.scopeLabel}</p>
            <div className="space-y-3">
              {chapters.map(({ chapter, topics, pct, color }) => (
                <div key={chapter}>
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-sm font-semibold text-foreground">{chapter}</p>
                    <span className="text-xs text-muted-foreground">{pct}{t.why.completeSuffix}</span>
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
};

/* ══════════════════════════════════════════════════════════════════════════
   MORE THAN A BIOLOGY TUTOR
══════════════════════════════════════════════════════════════════════════ */
const MoreThanTutor = () => {
  const { t } = useLang();
  const pointIcons = [Eye, FileText, CheckCircle2, TrendingUp];
  const pointColors = ['bg-primary/10 text-primary', 'bg-accent/10 text-accent', 'bg-secondary/10 text-secondary', 'bg-primary/10 text-primary'];
  const topics = ['Genetics', 'Immunity', 'Nervous Regulation', 'Molecular Biology', 'Reproduction', 'Ecology', 'Cell Division', 'Enzyme Kinetics', 'Hormonal Cycles', 'DNA Replication', 'Protein Synthesis', 'Blood Groups', 'Reflex Arc', 'Neurotransmitters', 'Gametogenesis', 'Ecosystems'];
  const statIcons = [BookOpen, Brain, ClipboardList];
  const statVals = ['6+', 'AI', '∞'];

  return (
    <section className="py-20 bg-[#0a192f] text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/15 rounded-full blur-[120px] pointer-events-none opacity-40" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeIn}>
              <Badge className="mb-5 bg-accent/15 text-accent border-accent/20">{t.moreThan.badge}</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">{t.moreThan.title}</h2>
              <p className="text-blue-200 text-lg leading-relaxed mb-8">{t.moreThan.subtitle}</p>
            </motion.div>

            <div className="space-y-4">
              {t.moreThan.points.map((title, i) => {
                const Icon = pointIcons[i];
                return (
                  <motion.div
                    key={i}
                    variants={fadeIn}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/8 transition-colors"
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${pointColors[i]}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-white font-medium">{title}</p>
                    <CheckCircle2 className="ml-auto h-4 w-4 text-secondary/70 flex-shrink-0" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right side — Biology topics pills */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideRight} className="flex flex-col gap-6">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
              <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-6">{t.moreThan.topicsLabel}</p>
              <div className="flex flex-wrap gap-2.5">
                {topics.map((topic, i) => (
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
              {statVals.map((v, i) => {
                const Icon = statIcons[i];
                return (
                  <div key={v} className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                    <Icon className="h-5 w-5 text-accent mx-auto mb-2" />
                    <p className="text-2xl font-extrabold text-white">{v}</p>
                    <p className="text-[10px] text-blue-300 whitespace-pre-line mt-0.5">{t.moreThan.stats[i]}</p>
                  </div>
                );
              })}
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
const AICorrection = () => {
  const { t } = useLang();
  const nums = ['01', '02', '03', '04'];
  return (
  <section id="ai-correction" className="py-24 bg-background overflow-hidden relative">
    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">{t.aiCorrection.badge}</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">{t.aiCorrection.title}</h2>
          <p className="text-lg text-muted-foreground mb-8">{t.aiCorrection.subtitle}</p>

          <div className="space-y-6">
            {t.aiCorrection.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold font-display">
                  {nums[i]}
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
              <span className="font-semibold text-sm">{t.aiCorrection.demoLabel}</span>
            </div>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">{t.aiCorrection.demoQLabel}</p>
                <p className="text-sm text-foreground/90">{t.aiCorrection.demoQ}</p>
              </div>
              <div className="bg-background border border-border p-4 rounded-lg">
                <p className="text-sm font-medium mb-2 text-muted-foreground">{t.aiCorrection.demoALabel}</p>
                <p className="text-sm text-foreground">{t.aiCorrection.demoA}</p>
              </div>
              <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-accent" />
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-4 w-4 text-accent" />
                  <p className="text-sm font-bold text-accent">{t.aiCorrection.demoFLabel}</p>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {t.aiCorrection.demoF1}<br /><br />
                  <span className="font-semibold text-destructive">{t.aiCorrection.demoMissing}</span><br />
                  {t.aiCorrection.demoF2}{' '}
                  <span className="font-mono text-xs bg-muted px-1">{t.aiCorrection.demoCode1}</span>
                  {t.aiCorrection.demoAnd}
                  <span className="font-mono text-xs bg-muted px-1">{t.aiCorrection.demoCode2}</span>
                  {t.aiCorrection.demoF3}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   EXAM PRACTICE — Immunology only (competition prototype)
══════════════════════════════════════════════════════════════════════════ */
const QuestionBank = () => {
  const [, navigate] = useLocation();
  const { t } = useLang();

  return (
    <section id="exam-practice" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">{t.questionBank.badge}</Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{t.questionBank.title}</h2>
          <p className="text-muted-foreground text-lg">{t.questionBank.subtitle}</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="flex flex-col hover:shadow-lg hover:border-primary/30 transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-background shadow-sm border-border text-foreground font-normal">
                    {t.questionBank.difficulty}
                  </Badge>
                  <Badge className="bg-primary/10 text-primary border-primary/20" variant="outline">{t.questionBank.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-foreground font-medium leading-relaxed mb-6">
                  "{t.questionBank.qText}"
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.questionBank.tags.map(tag => (
                    <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">{tag}</span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4 bg-muted/10">
                <Button
                  className="w-full bg-primary text-white hover:opacity-90 justify-between"
                  onClick={() => navigate('/exam-practice')}
                >
                  {t.questionBank.btnTry} <ArrowRight className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   CURRICULUM ALIGNMENT
══════════════════════════════════════════════════════════════════════════ */
const CurriculumAlignment = () => {
  const { t } = useLang();
  return (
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
          <Badge className="mb-4 bg-primary text-primary-foreground">{t.curriculum.badge}</Badge>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">{t.curriculum.title}</h2>
          <p className="text-muted-foreground mb-6 text-lg">{t.curriculum.body}</p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {t.curriculum.checklist.map((item, i) => (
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
};

/* ══════════════════════════════════════════════════════════════════════════
   TESTIMONIALS — general biology
══════════════════════════════════════════════════════════════════════════ */
const Testimonials = () => {
  const { t } = useLang();
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{t.testimonials.title}</h2>
          <p className="text-muted-foreground text-lg">{t.testimonials.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {t.testimonials.reviews.map((review, i) => (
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
  const { t } = useLang();
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold mb-4">{t.faq.title}</h2>
          <p className="text-muted-foreground">{t.faq.subtitle}</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {t.faq.items.map((faq, i) => (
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
  const { t } = useLang();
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
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">{t.finalCta.title}</h2>
        <p className="text-xl text-primary-foreground/80 mb-10">{t.finalCta.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="h-14 px-8 bg-white text-primary hover:bg-white/90 font-semibold text-base rounded-full shadow-lg"
            onClick={() => navigate('/lessons/immunology')}
          >
            <BookOpen className="mr-2 h-5 w-5" />
            {t.finalCta.btnLesson}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 font-semibold text-base rounded-full"
            onClick={() => navigate('/practice/immunology')}
          >
            <ClipboardList className="mr-2 h-5 w-5" />
            {t.finalCta.btnPractice}
          </Button>
        </div>
        <p className="mt-6 text-sm text-primary-foreground/60">{t.finalCta.footnote}</p>
      </motion.div>
    </div>
  </section>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════════════════════ */
const Footer = () => {
  const { t } = useLang();
  const platformHrefs = ['#features', '#ai-correction', '#exam-practice', '#', '#'];
  return (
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
          <p className="text-sm text-muted-foreground mb-4 max-w-xs">{t.footer.desc}</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t.footer.chaptersTitle}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {['Molecular Biology', 'Genetics', 'Nervous Regulation', 'Immunity', 'Reproduction', 'Ecology'].map((ch) => (
              <li key={ch}><a href="#" className="hover:text-primary transition-colors">{ch}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t.footer.platformTitle}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {t.footer.platformLinks.map((label, i) => (
              <li key={i}><a href={platformHrefs[i]} className="hover:text-primary transition-colors">{label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">{t.footer.connectTitle}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">{t.footer.copyright}</p>
        <Badge variant="outline" className="text-xs font-normal border-border">{t.footer.badge}</Badge>
      </div>
    </div>
  </footer>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   PAGE ASSEMBLY
══════════════════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return (localStorage.getItem('biomonitor-lang') as Lang) || 'en'; }
    catch { return 'en'; }
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem('biomonitor-lang', l); } catch {}
  };

  const t = TRANSLATIONS[lang] as typeof TRANSLATIONS.en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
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
    </LangContext.Provider>
  );
}
