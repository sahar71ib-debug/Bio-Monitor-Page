# BioMonitor AI — Brand Brief

> This document captures the exact visual design system, voice, and interaction patterns derived directly from the application source code and stylesheet. It is the authoritative reference for all design, marketing, and communication work.

---

## 1. Brand Identity

| Property | Value |
|---|---|
| **Brand name** | BioMonitor AI Lebanon |
| **Tagline** | Learn Biology. Improve Every Answer. Prepare Smarter. |
| **Category** | EdTech · AI-powered exam preparation |
| **Market** | Grade 12 Lebanese Biology students (CRDP official curriculum) |
| **Personality** | Precise · Trustworthy · Encouraging · Science-forward · Accessible |
| **Brand promise** | Every student understands exactly why they lost marks — and knows how to fix it. |

---

## 2. Colour System

All colours are defined as HSL CSS custom properties in `src/index.css`. Hex values are derived from those HSL values.

### 2.1 Core Palette

| Token | HSL | Hex | Name | Usage |
|---|---|---|---|---|
| `--primary` | `211 79% 28%` | `#0F4580` | Deep Oceanic Blue | Primary buttons, links, active nav, key UI elements |
| `--secondary` | `165 60% 45%` | `#2EB895` | Biological Green | Secondary badges, success indicators, biology accents |
| `--accent` | `191 95% 44%` | `#06B4DB` | Teal Cyan | Gradient endpoints, highlights, the AI Tutor accent |
| `--background` | `210 33% 98%` | `#F5F8FA` | Arctic White | Page background; light, clinical, clean |
| `--foreground` | `211 50% 15%` | `#132539` | Deep Navy | All body text |
| `--muted` | `210 20% 92%` | `#E6EDF4` | Soft Cloud | Muted backgrounds, disabled states |
| `--muted-foreground` | `211 20% 45%` | `#5A7490` | Slate | Captions, labels, secondary text |
| `--border` | `210 20% 88%` | `#DAE4EE` | Pale Blue-Grey | Card borders, dividers, input outlines |
| `--card` | `0 0% 100%` | `#FFFFFF` | Pure White | Card backgrounds |

### 2.2 Semantic / Feedback Colours

| Purpose | Colour | Hex |
|---|---|---|
| Success / correct answer | Emerald | `#059669` |
| Warning / exam tip | Amber | `#D97706` |
| Error / wrong answer | Red | `#DC2626` |
| Info / explain tip | Primary blue | `#0F4580` |
| Purple / cell-mediated immunology | Violet | `#6D28D9` |

### 2.3 Gradient Recipes

| Name | Value | Usage |
|---|---|---|
| Primary CTA gradient | `from-primary to-accent` (`#0F4580` → `#06B4DB`) | Primary buttons, hero CTA, score bars |
| Hero illustration background | `#050E1C` → dark navy radial | Biology illustration dark panel |
| Logo mark | `from-primary to-accent` diagonal | App logo square |

### 2.4 Elevation System

| Level | Value | Usage |
|---|---|---|
| Elevation 1 | `rgba(11, 42, 70, 0.03)` | Subtle hover backgrounds |
| Elevation 2 | `rgba(11, 42, 70, 0.08)` | Cards lifted above page |
| Shadow (cards) | `shadow-sm` | Standard card depth |
| Shadow (primary buttons) | `shadow-lg shadow-primary/25` | CTAs; communicates importance |
| Shadow (logo) | `shadow-md shadow-primary/20` | Brand mark |

---

## 3. Typography

| Role | Font Family | Weight | CSS Class | Usage |
|---|---|---|---|---|
| **Display / Headings** | Outfit | 600–800 | `font-display` | Page titles, section headings, card titles, hero text |
| **Body / UI** | DM Sans | 400–700 | `font-sans` | All body copy, labels, buttons, captions, nav |

Both fonts are loaded from Google Fonts. Outfit is variable-weight (100–900); DM Sans is optical-size and weight variable.

### 3.1 Type Scale (Tailwind)

| Class | Size | Usage |
|---|---|---|
| `text-xs` | 12px | Micro-labels, badge text, rubric notes, action-verb tags |
| `text-sm` | 14px | Body copy, question text, feedback cards, nav items |
| `text-base` | 16px | Standard body text |
| `text-lg` | 18px | Section subtitles |
| `text-xl` | 20px | Section headings (`font-display font-bold`) |
| `text-2xl` | 24px | Scores, highlight numbers |
| `text-3xl` | 30px | Hero sub-headlines |
| `text-5xl–6xl` | 48–60px | Hero headline ("Learn Biology.") |

### 3.2 Typography Rules

- Display font (`Outfit`) always paired with `tracking-tight`
- Body copy uses `leading-relaxed` for readability
- Uppercase labels always use `uppercase tracking-wide text-xs font-bold`
- Strong/bold within prose uses `<strong>` or `font-semibold`
- Italic used exclusively for action verbs in tip cards (`italic`)

---

## 4. Layout System

### 4.1 Grid and Spacing

| Property | Value |
|---|---|
| Container max-width | `container mx-auto` (Tailwind default, ~1280px) |
| Horizontal padding | `px-4 sm:px-6 lg:px-8` |
| Section vertical spacing | `py-20 sm:py-28` (landing) · `space-y-6` (lesson interior) |
| Card internal padding | `p-5 sm:p-6` |
| Gap between grid items | `gap-3` (tight) · `gap-4` (standard) · `gap-6` (loose) |
| Two-column content grid | `grid sm:grid-cols-2 gap-3` |

### 4.2 Responsive Breakpoints (Tailwind defaults)

| Breakpoint | Width | Behaviour |
|---|---|---|
| `sm` | 640px | Two-column grids unlock; mobile nav collapses |
| `md` | 768px | Desktop nav shown; hero becomes `lg:grid-cols-2` |
| `lg` | 1024px | Full two-column hero layout |

### 4.3 Page Structures

**Landing page:** Sticky navbar → Hero (2-col: text + Biology Orbit illustration) → Feature cards → Interactive demo → Curriculum grid → FAQ accordion → Footer

**Lesson page:** Fixed sidebar nav → Scrollable content with `motion.section` fade-in entries → Progress bar → Floating "complete" action

**Dashboard:** Sidebar layout with `DashboardLayout` wrapper; sidebar items: Dashboard, Lessons, Exam Practice, AI Tutor, My Progress, Settings

---

## 5. Component Design Patterns

### 5.1 Border Radius

All radius values derive from `--radius: 1rem` (16px base):

| Token | Value | Usage |
|---|---|---|
| `rounded-sm` | 12px | Minor elements |
| `rounded-md` | 14px | Inputs |
| `rounded-lg` | 16px | Standard cards |
| `rounded-xl` | 20px | Prominent cards, answer areas |
| `rounded-2xl` | 24px | Section containers, major cards |
| `rounded-full` | 9999px | Buttons (CTAs, pill badges), avatars |

### 5.2 Cards

| Type | Pattern |
|---|---|
| **Standard card** | `bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6` |
| **Coloured tip card** | Left border accent `border-l-4 border-amber-500` + `bg-amber-50` header |
| **Feedback correct** | `bg-emerald-50 border border-emerald-200 rounded-xl` |
| **Feedback incorrect** | `bg-red-50 border border-red-200 rounded-xl` |
| **Info card** | `bg-primary/5 border border-primary/15 rounded-xl` |
| **Dark hero card** | `bg-[#050E1C]` gradient with dot-grid overlay; teal line-art illustration |

### 5.3 Buttons

| Type | Classes | Usage |
|---|---|---|
| **Primary CTA** | `rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105` | "Start Learning", hero CTAs |
| **Secondary outline** | `rounded-full border border-primary/30 text-primary hover:bg-primary/5` | Secondary actions |
| **Small action** | `rounded-full px-4 py-1.5 text-sm` + colour variant | Save, Show Model Answer, etc. |
| **Icon button** | `p-1.5 rounded-lg border border-border/40 bg-white/80` | Carousel nav, step controls |
| **Disabled state** | `disabled:opacity-40 disabled:cursor-not-allowed` | All interactive buttons |

All primary buttons use the `from-primary to-accent` gradient and `rounded-full` to convey action and energy.

### 5.4 Badges and Tags

| Type | Pattern |
|---|---|
| Curriculum badge | `rounded-full border border-border bg-background text-foreground/70 text-xs px-3 py-1` |
| Action-verb tag | `rounded-full bg-emerald-700/15 text-emerald-800 border border-emerald-300 text-[10px] uppercase tracking-wide` |
| Score badge | `rounded-xl px-2 py-0.5 font-bold text-xs` with colour based on score level |

### 5.5 Form Elements

| Element | Pattern |
|---|---|
| Textarea | `rounded-xl border border-border/60 focus:border-primary/50 min-h-[120px] text-sm resize-none` |
| Progress bar | `h-2.5 rounded-full bg-muted` + inner `bg-gradient-to-r from-primary to-accent` animated via Framer Motion |

---

## 6. Illustration and Visual Style

### 6.1 Biology Orbit (Hero Illustration)

The hero right-column illustration establishes the brand's visual identity:

- **Background:** Dark navy (`#050E1C`) with radial gradient glows and subtle dot-grid overlay
- **Central figure:** Human anatomy outline in teal (`#2DD4BF`) and blue (`#60A5FA`) line-art — head with brain, heart, ribcage, spine, lungs, arms and legs
- **Orbital domains:** Six biology chapters orbit the central figure, each rendered as a distinct SVG group:
  - DNA double helix (sky blue, top)
  - Eukaryotic cell cross-section (teal, upper-right)
  - Immune response mini-graph (slate-blue, right)
  - Antibody Y-shape + lymphocytes (rose-pink, lower-right)
  - Chromosome pair (green, lower-left)
  - Neuron with dendrites (violet, left)
- **Connections:** Dashed SVG paths between body and orbital domains; `<animateMotion>` dots travel each path in a continuous loop
- **Overlay cards:** Four floating HTML cards with Framer Motion continuous float loops (AI Feedback, Exam Document, Progress chart, Achievement badge)
- **Contrast principle:** Dark biology panel against the white page background — a deliberate light/dark split

### 6.2 Diagram Style (Lesson Illustrations)

- **Pathway diagrams:** Numbered step nodes connected by arrows; each node colour-coded by immune system layer
- **Scientific graphs:** SVG Bézier curves with peak markers; peak dots sit exactly at curve maxima (enforced by horizontal tangent rule: CP2_y = peak_y on rise, CP1_y = peak_y on fall)
- **Anatomical illustrations:** Uploaded PNG images (e.g., cell-mediated immune response diagram) displayed full-width inside rounded bordered containers
- **Icon system:** Lucide React icons throughout the UI; custom SVG components for biology-specific visuals (antibody Y-shape, neuron, CTL attack, pathway icons)

### 6.3 Animation

| Effect | Implementation | Usage |
|---|---|---|
| Section fade-in | `framer-motion` `opacity: 0 → 1, y: 20 → 0` | All lesson sections |
| Score bar fill | `framer-motion` width animation, `easeOut 0.8s` | Correction result bars |
| Float loop | `framer-motion` y oscillation, infinite | Hero overlay cards |
| SVG dot motion | `<animateMotion>` on `<circle>` | Biology orbit connection paths |
| Accordion open/close | `AnimatePresence` + `height: 0 → auto` | FAQ, model answers |
| Hover scale | `hover:scale-105 transition-all` | Primary buttons, logo |

---

## 7. Brand Voice

### 7.1 Tone Principles

| Principle | Description |
|---|---|
| **Precise** | Use exact scientific terminology. Never oversimplify biology. |
| **Encouraging** | Feedback is always constructive — "here is what to add" not "this is wrong". |
| **Direct** | Short sentences. Action-oriented. The student always knows what to do next. |
| **Curriculum-honest** | Never invent marking criteria. All feedback anchors to the official CRDP rubric. |
| **Non-condescending** | Students are intelligent; they lack exam technique, not ability. |

### 7.2 Voice Examples

| Context | ❌ Avoid | ✓ Use |
|---|---|---|
| Marking feedback | "Your answer is incomplete." | "Add: antibody concentration increases from 0 a.u. to 35 a.u." |
| Action-verb tip | "Compare means look at both things." | "To compare, use the same criteria for both, state similarities or differences, and support with values from the document." |
| Empty answer state | "You haven't written anything." | "Write your answer above, then submit for correction." |
| Score result | "You scored 1/2." | "1 / 2 — One criterion is missing. See the rubric below." |
| Progress encouragement | "Great job!" | "Lesson complete — 6 objectives covered." |

### 7.3 Language Rules

- Use "indicate" not "mention" (align with official CRDP exam verb)
- Use "humoral immune response" not "antibody response" (official terminology)
- Use "a.u." for antibody units when referencing graph values
- Chapter and domain names remain in English regardless of UI language
- Bilingual labels (EN/FR) on the landing page; lesson content is English-first

---

## 8. Accessibility Rules

| Rule | Implementation |
|---|---|
| Colour contrast | Primary `#0F4580` on white exceeds WCAG AA 4.5:1 for normal text |
| Focus states | All interactive elements use `ring` utility derived from `--ring: 211 79% 28%` |
| Disabled states | `disabled:opacity-40` plus `cursor-not-allowed`; never rely on colour alone |
| Image alt text | All `<img>` elements carry descriptive `alt` attributes |
| Motion safety | `framer-motion` animations use short durations (0.28–0.4s); no persistent flashing |
| Semantic HTML | Lesson sections use `<section>`, headings use `<h2>`, questions use `<p>` with role context |
| Font size floor | Minimum `text-xs` (12px) for any visible label; never smaller |
| Touch targets | All buttons minimum 44×44px effective touch area on mobile |

---

## 9. Logo and Mark

| Element | Specification |
|---|---|
| Container | 36×36px square, `rounded-xl`, `bg-gradient-to-br from-primary to-accent`, `shadow-md shadow-primary/20` |
| Primary icon | `Activity` (Lucide) — white, centred |
| Badge icon | `Activity` (Lucide) — white, 14×14px, positioned `absolute -bottom-1 -right-1`, on `bg-accent rounded-full p-0.5` |
| Wordmark | "BioMonitor **AI** Lebanon" — `font-display text-lg font-bold tracking-tight`; "AI" is visually distinct (same weight, brand context provides differentiation) |

The logo communicates: scientific monitoring, biological activity, and technological intelligence — in a compact, professional mark.

---

## 10. Do's and Don'ts

| ✓ Do | ✗ Don't |
|---|---|
| Use `rounded-full` for all primary action buttons | Use sharp corners (`rounded-none`) on interactive elements |
| Use the `from-primary to-accent` gradient for primary CTAs | Use a solid single colour for primary buttons |
| Keep the biology illustration on a dark panel | Place the illustration on a white or light background |
| Use `font-display` (Outfit) for all headings | Use DM Sans for headings or Outfit for body copy |
| Anchor all feedback to explicit rubric criteria | Give generic praise or generic criticism |
| Use emerald for success, amber for tips, red for errors | Use arbitrary colours for feedback states |
| Keep action-verb names in italic within tip card headings | Render action verbs in plain text without visual distinction |
| Test all colour combinations for WCAG AA contrast | Assume light-on-light or low-contrast combinations are acceptable |
