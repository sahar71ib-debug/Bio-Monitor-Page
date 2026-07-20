import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, FlaskConical, BookOpen, Dna } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { DrBioLarge, DrBioMini } from '@/components/tutor/DrBioAvatar';

// ─── Demo knowledge base ──────────────────────────────────────────────────────
interface KBEntry { keywords: string[]; response: string }

const KNOWLEDGE_BASE: KBEntry[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'bonjour', 'salut', 'good morning', 'good afternoon'],
    response: "Hello! I'm happy to help you prepare for your Grade 12 Biology exam. You can ask me about any topic in the Immunology unit — phagocytosis, T and B lymphocytes, antibodies, humoral and cell-mediated responses, or how to write official exam-quality answers. Where would you like to start?",
  },
  {
    keywords: ['phagocytosis', 'phagocyte', 'macrophage', 'neutrophil', 'engulf', 'ingest'],
    response: `Phagocytosis is the process by which phagocytes — primarily macrophages and neutrophils — engulf and destroy pathogens. The official Lebanese curriculum describes six steps:

**1. Adhesion** — The macrophage detects PAMPs (pathogen-associated molecular patterns) on the bacterial surface using pattern recognition receptors (PRRs).

**2. Engulfment** — The macrophage extends pseudopods around the pathogen, enclosing it in a phagosome.

**3. Phagosome formation** — The membrane fuses to form a sealed vacuole around the pathogen.

**4. Fusion with lysosome** — The phagosome merges with a lysosome, forming a phagolysosome.

**5. Digestion** — Lysosomal enzymes (proteases, lipases) and reactive oxygen species break down the pathogen.

**6. Antigen presentation** — Fragments of the pathogen (antigens) are displayed on MHC-II molecules on the macrophage surface — this is critical for activating T helper cells.

**Exam tip:** When explaining phagocytosis in an official answer, always include the term "phagolysosome" and mention antigen presentation on MHC-II.`,
  },
  {
    keywords: ['t cell', 't lymphocyte', 'helper', 'cd4', 'cytotoxic', 'cd8', 't4', 't8', 'activation'],
    response: `T lymphocytes are key players in the **specific (adaptive) immune response**. The Lebanese curriculum focuses on two main types:

**T4 Helper Lymphocytes (CD4⁺)**
- Activated when their TCR recognises an antigen displayed on MHC-II of an antigen-presenting cell (APC).
- Once activated, T4 cells secrete cytokines (interleukins) that:
  • Stimulate B lymphocytes to proliferate and differentiate into plasma cells
  • Activate T8 cytotoxic cells
  • Enhance macrophage activity

**T8 Cytotoxic Lymphocytes (CD4⁻ / CD8⁺)**
- Recognise antigens presented on MHC-I molecules (found on all nucleated cells).
- Destroy infected or cancerous cells by releasing **perforin** (creates pores in the target membrane) and **granzymes** (trigger apoptosis).

**Exam tip:** In official answers, always specify whether MHC-I or MHC-II is involved. MHC-I → T8 cytotoxic; MHC-II → T4 helper.`,
  },
  {
    keywords: ['b cell', 'b lymphocyte', 'humoral', 'antibody', 'plasma cell', 'immunoglobulin', 'antibodies'],
    response: `The **humoral immune response** is mediated by B lymphocytes and is directed against free pathogens (bacteria, toxins, viruses in the blood).

**Steps of the humoral response:**
1. An antigen binds to a specific B lymphocyte via its surface immunoglobulin receptor.
2. T4 helper cells provide the co-stimulatory signal (cytokines).
3. Activated B cells proliferate (**clonal expansion**) and differentiate into:
   - **Plasma cells** — produce and secrete large quantities of soluble antibodies (immunoglobulins)
   - **Memory B cells** — persist long-term for a rapid secondary response

**Structure of an antibody:**
- Y-shaped glycoprotein
- Two heavy chains + two light chains
- **Variable region** (Fab): antigen-binding site (highly specific)
- **Constant region** (Fc): triggers complement, opsonisation, ADCC

**How antibodies work:**
- **Neutralisation** — block pathogen binding sites
- **Opsonisation** — coat pathogen for phagocytosis
- **Agglutination** — clump pathogens together
- **Complement activation** — trigger the complement cascade → membrane attack complex

**Exam tip:** The Lebanese curriculum requires you to draw and label the antibody structure. Practise labelling the variable and constant regions, heavy and light chains.`,
  },
  {
    keywords: ['cell mediated', 'cell-mediated', 'ctl', 'cytotoxic', 'perforin', 'granzyme', 'apoptosis', 'mhc-i', 'mhc i'],
    response: `The **cell-mediated immune response** defends against intracellular pathogens (viruses, some bacteria like Mycobacterium) and abnormal cells.

**Mechanism:**
1. Infected cells display viral peptides on **MHC-I** molecules.
2. T8 cytotoxic lymphocytes (CTLs) recognise the antigen–MHC-I complex.
3. CTLs are activated (require T4 helper cytokines for full activation).
4. CTLs perform direct cytotoxicity:
   - **Perforin** — polymerises in the target cell membrane to form pores, leading to osmotic lysis.
   - **Granzymes** — serine proteases enter through the pores and activate caspases → **apoptosis** (programmed cell death).
5. Memory T8 cells persist for future encounters.

**Key distinction for the exam:**
| | Humoral | Cell-Mediated |
|---|---|---|
| Effector | Plasma cells → Antibodies | CTLs |
| Target | Extracellular pathogens | Intracellular / infected cells |
| MHC class | II | I |

**Exam tip:** Use the word "apoptosis" and specify that perforin creates pores — this is commonly asked in Section B of the Lebanese Bac exam.`,
  },
  {
    keywords: ['innate', 'non-specific', 'first line', 'first defense', 'inflammation', 'fever', 'natural killer'],
    response: `The **innate immune response** is the first and fastest line of defence. It is non-specific — it responds to all pathogens in the same way — and has no memory.

**Components of innate immunity:**
- **Physical barriers:** skin, mucous membranes, cilia
- **Chemical barriers:** lysozyme in tears/saliva, stomach acid (pH 2), defensins
- **Cellular defences:** neutrophils, macrophages, natural killer (NK) cells, dendritic cells
- **Inflammation:** triggered by histamine and cytokines from mast cells → vasodilation, increased permeability, heat, pain, swelling
- **Fever:** pyrogens (IL-1, IL-6, TNF-α) act on the hypothalamus → raises body temperature → slows pathogen replication, enhances enzyme activity

**Key cells:**
- **Macrophages** — phagocytose pathogens, present antigens, produce cytokines
- **NK cells** — kill virus-infected and tumour cells without prior sensitisation (recognise absence of MHC-I)
- **Dendritic cells** — most efficient APCs; link innate and adaptive immunity

**Exam tip:** The official curriculum distinguishes sharply between innate (rapid, non-specific, no memory) and adaptive (slow, specific, memory). Always state these three characteristics when comparing them.`,
  },
  {
    keywords: ['memory', 'secondary', 'immune memory', 'memory cell', 'second exposure', 'long term'],
    response: `**Immunological memory** is what makes vaccines work and explains why we rarely get the same infection twice.

**How memory develops:**
During the primary response (first exposure), a subset of activated B and T lymphocytes differentiate into **long-lived memory cells** instead of effector cells. These memory cells:
- Circulate in the blood and lymph tissue for years to decades
- Carry the antigen-specific receptor already configured
- Require fewer co-stimulatory signals to re-activate

**Primary vs Secondary response:**

| | Primary Response | Secondary Response |
|---|---|---|
| **Latency** | 7–14 days | 1–3 days |
| **Antibody titre** | Low | Very high (10×–100×) |
| **Antibody class** | IgM dominant | IgG dominant |
| **Duration** | Short | Prolonged |
| **Affinity** | Lower | Higher (affinity maturation) |

**Vaccines exploit this principle** — they introduce a harmless antigen (attenuated pathogen, protein subunit, mRNA) to prime memory cells without causing disease.

**Exam tip:** When drawing the antibody titre graph, label both axes precisely: x-axis = time (days), y-axis = antibody concentration. Mark the two antigen injections and show the steeper, taller secondary peak.`,
  },
  {
    keywords: ['vaccine', 'vaccination', 'immunisation', 'immunization', 'herd', 'booster'],
    response: `**Vaccines** are biological preparations that provide active, acquired immunity without causing disease.

**Types of vaccines (Lebanese curriculum):**
1. **Live attenuated** — weakened pathogen (MMR, Yellow Fever). Strong immune response, lifelong immunity. Risk: cannot give to immunocompromised patients.
2. **Inactivated (killed)** — dead pathogen (Polio IPV, Flu shot). Safe, stable. Weaker response; needs booster.
3. **Toxoid** — inactivated toxin (Tetanus, Diphtheria). Neutralises toxin, not organism.
4. **Subunit / recombinant** — specific pathogen proteins (Hepatitis B, Pertussis component). Very safe, targeted.
5. **mRNA vaccines** — lipid nanoparticle delivers mRNA; host cells produce antigen protein; immune system responds (COVID-19 mRNA vaccines).

**Mechanism:** All vaccines → antigen presentation → specific lymphocyte activation → effector cells + **long-lived memory B and T cells** → protection on future real infection.

**Herd immunity** requires a threshold vaccination coverage (e.g. ~95% for measles, R₀ = 12–18) such that the pathogen cannot sustain transmission through a population.

**Exam tip:** Define active immunity as "immunity produced by the individual's own immune system following exposure to an antigen" — this phrasing is accepted in the official marking scheme.`,
  },
  {
    keywords: ['antigen', 'epitope', 'pathogen', 'bacteria', 'virus', 'recognition', 'pamp', 'pattern'],
    response: `An **antigen** is any molecule (usually a protein or polysaccharide on the surface of a pathogen) that is recognised as foreign by the immune system and provokes a specific immune response.

**Key terms:**
- **Epitope (antigenic determinant):** The precise 3-D region of an antigen recognised by an antibody or T-cell receptor.
- **PAMP (Pathogen-Associated Molecular Pattern):** Conserved molecular signatures found on many pathogens (e.g. LPS on gram-negative bacteria, flagellin, dsRNA from viruses). Recognised by PRRs on innate immune cells.
- **PRR (Pattern Recognition Receptor):** Includes Toll-like receptors (TLRs) on macrophage and dendritic cell surfaces.

**Self vs Non-self:**
The immune system learns to tolerate "self" antigens in the thymus (central tolerance) and periphery (peripheral tolerance). Failure leads to **autoimmune disease**.

**Self markers:**
- MHC molecules (HLA in humans) are the primary self-recognition signal.
- NK cells use the "missing self" strategy: if a cell lacks MHC-I → kill it.

**Exam tip:** Do not confuse antigen and antibody. An antigen is recognised by an antibody; the antibody is produced by the B cell/plasma cell in response to the antigen.`,
  },
  {
    keywords: ['exam', 'bac', 'official', 'how to write', 'exam answer', 'mark', 'correction', 'grade', 'score', 'question'],
    response: `Great — improving your official exam answers is one of the most effective ways to raise your grade. Here are the key strategies for the Lebanese Baccalaureate Biology paper:

**Structure your answer:**
- Start with a clear opening definition.
- Use a logical sequence (cause → mechanism → effect).
- End with a concluding consequence or clinical relevance.

**Use the correct action verbs from the official program:**
- *Expliquer* (explain) → full mechanism required
- *Décrire* (describe) → observable steps
- *Comparer* (compare) → structured table is always accepted
- *Schématiser* (draw/diagram) → label every arrow and structure

**Scientific vocabulary matters:**
Terms like "phagolysosome," "apoptosis," "MHC-II," "clonal expansion," "affinity maturation," and "perforin" are flagged in the official correction key. Using them correctly earns marks.

**For schema/diagram questions:**
- Use pencil first, then pen.
- All labels must be in French (this is the official language of the Lebanese Biology curriculum).
- Include a title and scale if relevant.

Would you like me to review a specific exam question or practise writing an official-style answer together?`,
  },
  {
    keywords: ['complement', 'complement system', 'opsonin', 'opsonisation', 'mac', 'membrane attack'],
    response: `The **complement system** is a set of ~30 plasma proteins that act as a cascade to destroy pathogens. It bridges innate and adaptive immunity.

**Three activation pathways:**
1. **Classical** — triggered by antibody (IgG or IgM) bound to antigen.
2. **Alternative** — triggered directly by pathogen surface components (no antibody needed).
3. **Lectin (MBL)** — triggered by mannose-binding lectin recognising mannose on pathogen surfaces.

**All three pathways converge on C3 convertase**, which cleaves C3 → C3a + C3b.

**Effects of complement activation:**
- **C3b (opsonin):** coats the pathogen → phagocytes recognise C3b receptors → enhanced phagocytosis (opsonisation)
- **C3a, C5a (anaphylatoxins):** recruit neutrophils and mast cells → inflammation
- **C5b-9 (MAC — Membrane Attack Complex):** inserts into pathogen membrane → pores → osmotic lysis

**Exam tip:** The Lebanese curriculum often asks students to describe the role of opsonisation. Define it precisely: "opsonisation is the coating of a pathogen with opsonins (C3b or IgG) that facilitates recognition and phagocytosis by macrophages."`,
  },
];

const WELCOME_MESSAGE = "Hello, I'm Dr. Bio. I'll help you understand Immunology, analyze biological documents, and improve your official exam answers. Ask me anything from the Lebanese Grade 12 Biology curriculum — I'm here to help you succeed.";

const FALLBACK_RESPONSES = [
  "That's an interesting biology question. While this topic isn't fully covered in the current demonstration mode, I can tell you it connects to the core principles of immunity covered in the Lebanese Grade 12 curriculum. Try asking about phagocytosis, T or B lymphocytes, antibodies, innate vs. adaptive immunity, vaccines, or how to write official exam answers.",
  "Good question! This prototype is focused on the Immunology unit. You can ask me about any of the 9 pathway stages — from Pathogen Entry all the way to Immunological Memory — or ask for exam writing tips.",
  "I want to make sure I give you an accurate, curriculum-aligned answer. Could you rephrase your question around one of these topics: phagocytosis, T cell activation, humoral immunity, cell-mediated immunity, complement system, or vaccines?",
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.response;
    }
  }
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

// ─── Message renderer ─────────────────────────────────────────────────────────
function renderMessageText(text: string) {
  // Bold **text** and basic newlines
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={i}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j}>{part.slice(2, -2)}</strong>;
          }
          // Detect markdown table rows (| ... |)
          if (part.startsWith('|')) return <span key={j} className="font-mono text-xs">{part}</span>;
          return <span key={j}>{part}</span>;
        })}
        {i < lines.length - 1 && <br />}
      </span>
    );
  });
}

// ─── Typing indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <DrBioMini speaking={true} />
      <div className="bg-white border border-border/50 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          {[0, 0.18, 0.36].map((d) => (
            <motion.span
              key={d}
              className="h-2 w-2 rounded-full bg-primary/60"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: d }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Chat message ─────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: 'user' | 'tutor';
  text: string;
  isNew?: boolean;
}

function ChatMessage({ msg, onAnimated }: { msg: Message; onAnimated?: () => void }) {
  const [speaking, setSpeaking] = useState(msg.isNew && msg.role === 'tutor');

  useEffect(() => {
    if (!speaking) return;
    const t = setTimeout(() => { setSpeaking(false); onAnimated?.(); }, 2800);
    return () => clearTimeout(t);
  }, [speaking, onAnimated]);

  if (msg.role === 'user') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[75%] bg-gradient-to-br from-primary to-accent text-white rounded-2xl rounded-br-sm px-4 py-3 shadow-sm text-sm leading-relaxed">
          {msg.text}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-end gap-3"
    >
      <DrBioMini speaking={speaking} />
      <div className="max-w-[75%] bg-white border border-border/50 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm text-sm leading-relaxed text-foreground">
        {renderMessageText(msg.text)}
      </div>
    </motion.div>
  );
}

// ─── Suggested questions ──────────────────────────────────────────────────────
const SUGGESTIONS = [
  'Explain phagocytosis step by step',
  'What is the difference between humoral and cell-mediated immunity?',
  'How do vaccines create immunological memory?',
  'How do I write an official exam answer about T cell activation?',
  'What is the role of the complement system?',
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'tutor', text: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [tutorSpeaking, setTutorSpeaking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = getResponse(text);
    const delay = 1000 + Math.min(responseText.length * 0.8, 2000);

    setTimeout(() => {
      const tutorMsg: Message = {
        id: `t-${Date.now()}`,
        role: 'tutor',
        text: responseText,
        isNew: true,
      };
      setIsTyping(false);
      setTutorSpeaking(true);
      setMessages((prev) => [...prev, tutorMsg]);
    }, delay);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    <DashboardLayout activeSection="tutor">
      <div className="flex flex-col h-full max-h-screen overflow-hidden">

        {/* ── PAGE HEADER ─────────────────────────────────────────── */}
        <div className="shrink-0 border-b border-border/40 bg-gradient-to-r from-primary/5 via-background to-accent/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
            <div className="flex items-center gap-5 flex-wrap">

              {/* Avatar */}
              <motion.div
                className="shrink-0"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <DrBioLarge speaking={tutorSpeaking} />
              </motion.div>

              {/* Title block */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                    Dr. Bio
                  </h1>
                  <Badge className="bg-accent/15 text-accent border-accent/25 font-semibold text-xs px-2.5 py-0.5">
                    AI Biology Tutor
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                  Your personal Grade 12 Biology mentor — covering the complete Lebanese Baccalaureate Immunology curriculum.
                </p>

                {/* Capability chips */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    { Icon: FlaskConical, label: 'Immunology concepts' },
                    { Icon: Dna, label: 'Document analysis' },
                    { Icon: BookOpen, label: 'Exam answer coaching' },
                  ].map(({ Icon, label }) => (
                    <span
                      key={label}
                      className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted/60 border border-border/40 rounded-full px-3 py-1"
                    >
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {label}
                    </span>
                  ))}
                </div>

                {/* Prototype label */}
                <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                  AI Tutor prototype — currently using teacher-approved demonstration responses.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CHAT AREA ────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto bg-muted/20 px-4 sm:px-6 py-5">
          <div className="max-w-3xl mx-auto space-y-5">

            {messages.map((msg, i) => (
              <ChatMessage
                key={msg.id}
                msg={msg}
                onAnimated={i === messages.length - 1 ? () => setTutorSpeaking(false) : undefined}
              />
            ))}

            <AnimatePresence>
              {isTyping && (
                <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <TypingIndicator />
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={endRef} />
          </div>
        </div>

        {/* ── SUGGESTED QUESTIONS ──────────────────────────────────── */}
        <div className="shrink-0 border-t border-border/30 bg-white/80 backdrop-blur-sm px-4 sm:px-6 py-2">
          <div className="max-w-3xl mx-auto overflow-x-auto">
            <div className="flex gap-2 pb-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  disabled={isTyping}
                  className="shrink-0 text-xs text-primary border border-primary/25 bg-primary/5 hover:bg-primary/10 rounded-full px-3 py-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── INPUT ────────────────────────────────────────────────── */}
        <div className="shrink-0 border-t border-border/40 bg-white px-4 sm:px-6 py-3">
          <div className="max-w-3xl mx-auto flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Dr. Bio a biology question…"
              rows={1}
              disabled={isTyping}
              className="flex-1 resize-none rounded-xl border border-border/60 bg-muted/30 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all disabled:opacity-60 max-h-32 min-h-[44px] leading-relaxed"
              style={{ height: 'auto' }}
              onInput={(e) => {
                const t = e.currentTarget;
                t.style.height = 'auto';
                t.style.height = Math.min(t.scrollHeight, 128) + 'px';
              }}
            />
            <Button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary to-accent shrink-0 disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-center text-[10px] text-muted-foreground/60 mt-1.5 max-w-3xl mx-auto">
            Press Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
