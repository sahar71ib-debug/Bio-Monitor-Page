# brand-brief.md — BioMonitor AI Brand Brief

> This document captures the exact visual design system, voice, and interaction patterns of BioMonitor AI, derived from the application's source code, stylesheet, and project documentation. It is the authoritative reference for all design, marketing, and communication work. Nothing here should be simplified away — treat every section as binding unless explicitly marked as a suggestion.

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

All colours are defined as HSL CSS custom properties in `src/index.css`. Hex values are derived from those HSL values. **Do not change hue.**

### 2.1 Core Palette

| Token | HSL | Hex | Name | Usage |
|---|---|---|---|---|
| `--primary` | `211 79% 28%` | `#0F4580` | Deep Oceanic Blue | Primary buttons, links, active nav, headings, key UI elements |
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
| Cell-mediated immunology accent | Violet | `#6D28D9` |

### 2.3 Gradient Recipes

| Name | Value | Usage |
|---|---|---|
| Primary CTA gradient | `from-primary to-accent` (`#0F4580` → `#06B4DB`) | Primary buttons, hero CTA, score bars, logo mark |
| Hero illustration background | `#050E1C` dark navy radial | Biology illustration dark panel only |

### 2.4 Elevation System

| Level | Value | Usage |
|---|---|---|
| Elevation 1 | `rgba(11, 42, 70, 0.03)` | Subtle hover backgrounds |
| Elevation 2 | `rgba(11, 42, 70, 0.08)` | Cards lifted above page |
| Shadow (cards) | `shadow-sm` | Standard card depth |
| Shadow (primary buttons) | `shadow-lg shadow-primary/25` | CTAs; communicates importance |
| Shadow (logo) | `shadow-md shadow-primary/20` | Brand mark |

### 2.5 Optional Additive Refinements (do not replace existing tokens)

- A tertiary neutral surface token (`#EDF2F7`-range) may be added between `--card` (white) and `--muted` (`#E6EDF4`) for nested panels, such as a model-answer box inside a correction card.
- A dark-panel text pair may be standardised for any future dark surface: body text `#CBD5E1`, headings `#FFFFFF`, matching the existing `#050E1C` hero panel.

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

- Display font (`Outfit`) always paired with `tracking-tight`.
- Body copy uses `leading-relaxed` for readability.
- Uppercase labels always use `uppercase tracking-wide text-xs font-bold`.
- Strong/bold within prose uses `<strong>` or `font-semibold`.
- Italic used **exclusively** for action verbs in tip cards (`italic`) — e.g. *indicate*, *justify*, *compare*.
- Capitalisation convention: **Title Case** for nav items and card titles, **Sentence case** for body copy and feedback messages, **UPPERCASE** reserved only for micro-labels/badges (never for headings or buttons).

### 3.3 Optional Hierarchy Addition

An intermediate heading size (`text-4xl`, ~36px) may be introduced between the section heading (20px) and hero headline (48–60px) for secondary hero-style moments, such as a future chapter-landing header. Body paragraphs inside lesson content should not exceed ~72 characters per line at `text-sm`/`text-base` for readability.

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

- **Landing page:** Sticky navbar → Hero (2-col: text + Biology Orbit illustration) → Feature cards → Interactive demo → Curriculum grid → FAQ accordion → Footer
- **Lesson page:** Fixed sidebar nav → Scrollable content with fade-in section entries → Progress bar → Floating "complete" action
- **Dashboard:** Sidebar layout; sidebar items: Dashboard, Lessons, Exam Practice, AI Tutor, My Progress, Settings

### 4.4 Layout Rules for Small Screens

On screens under 375px, the exam-practice document panel should stack above (not beside) the answer textarea, and the pathway-node motif should collapse to a vertical single-column sequence.

---

## 5. Logo Guidance

| Element | Specification |
|---|---|
| Container | 36×36px square, `rounded-xl`, `bg-gradient-to-br from-primary to-accent`, `shadow-md shadow-primary/20` |
| Primary icon | Activity/pulse icon (Lucide) — white, centred |
| Badge icon | Small activity icon (Lucide) — white, 14×14px, positioned `absolute -bottom-1 -right-1`, on `bg-accent rounded-full p-0.5` |
| Wordmark | "BioMonitor **AI** Lebanon" — `font-display text-lg font-bold tracking-tight`; "AI" is visually distinct via brand context, same weight |

The logo communicates: scientific monitoring, biological activity, and technological intelligence, in a compact, professional mark.

**Placement & spacing:** minimum clear space equal to the height of the logo container (36px) on all sides; never place other UI elements inside that clear-space zone.

**Minimum size:** logo mark never smaller than 24×24px (mobile nav); wordmark never smaller than 14px text.

**On light backgrounds:** use the full gradient mark with dark navy wordmark text.
**On dark backgrounds** (e.g. the hero's `#050E1C` panel): use the gradient mark unchanged, but set wordmark text to white — never navy-on-dark.

This logo is BioMonitor AI's own mark. No third-party or reference brand's logo, symbol, or wordmark treatment is to be used or adapted.

---

## 6. Repeated Visual Motif

### 6.1 The Numbered Pathway Node

BioMonitor AI's strongest recurring visual device is the **numbered pathway node** — a circular, colour-coded step marker connected by directional lines/arrows. It already appears in:

- The Immunology lesson pathway (step-by-step immune response stages)
- The Biology Orbit hero illustration (dashed connection paths with travelling dots)
- Progress indicators (step dots along a lesson's completion bar)

### 6.2 Extending the Motif

- Define one reusable "pathway node" component with three states — *upcoming* (outline, muted), *active* (filled, primary gradient, subtle pulse), *complete* (filled, emerald, checkmark) — and reuse it anywhere a sequence exists: lesson steps, exam-practice question flow, dashboard chapter progress, and the AI correction rubric checklist.
- The same dashed-connector-with-travelling-dot treatment (currently only in the hero) may be applied to the lesson sidebar progress line, reinforcing the "biological signal travelling along a path" idea throughout the product.
- Keep the motif strictly geometric (circles, dashed lines, arrows) and colour-coded by the existing palette.

---

## 7. Interface Components

| Component | Current pattern |
|---|---|
| **Navigation** | Sticky top nav (landing); fixed sidebar (dashboard/lesson) with Lucide icons |
| **Hero section** | Two-column: headline + CTA left, dark-panel Biology Orbit illustration right |
| **Lesson cards** | White, `rounded-2xl`, `shadow-sm`, 20–24px padding, fade-in on scroll |
| **Quiz cards** | White card, options as pill buttons, immediate colour feedback (emerald/red) |
| **Official exam practice panels** | Two-question sequential flow, document panel + answer textarea, action-verb tip cards with italic verbs |
| **AI correction feedback** | Rubric-criterion cards, emerald/red backgrounds, animated score bar fill |
| **AI Tutor** | Chat interface, accent-teal bubbles for AI, neutral bubbles for student |
| **Progress dashboard** | Sidebar layout, per-chapter progress, quiz scores |
| **Buttons** | Primary: `rounded-full`, primary→accent gradient, shadow-lg; Secondary: outline pill; disabled: 40% opacity |
| **Forms** | Rounded textarea, primary-tinted focus ring, min-height 120px |
| **Progress indicators** | Rounded gradient-fill bar, animated width, always paired with a numeric label (e.g. "3 of 6 objectives") |
| **Charts & scientific diagrams** | SVG Bézier curves with true peak markers; colour-coded pathway nodes; full-width bordered anatomical PNGs |

### 7.1 Border Radius

All radius values derive from `--radius: 1rem` (16px base):

| Token | Value | Usage |
|---|---|---|
| `rounded-sm` | 12px | Minor elements |
| `rounded-md` | 14px | Inputs |
| `rounded-lg` | 16px | Standard cards |
| `rounded-xl` | 20px | Prominent cards, answer areas |
| `rounded-2xl` | 24px | Section containers, major cards |
| `rounded-full` | 9999px | Buttons (CTAs, pill badges), avatars |

### 7.2 Card Patterns

| Type | Pattern |
|---|---|
| **Standard card** | `bg-white rounded-2xl border border-border/50 shadow-sm p-5 sm:p-6` |
| **Coloured tip card** | Left border accent `border-l-4 border-amber-500` + `bg-amber-50` header |
| **Feedback correct** | `bg-emerald-50 border border-emerald-200 rounded-xl` |
| **Feedback incorrect** | `bg-red-50 border border-red-200 rounded-xl` |
| **Info card** | `bg-primary/5 border border-primary/15 rounded-xl` |
| **Dark hero card** | `bg-[#050E1C]` gradient with dot-grid overlay; teal line-art illustration |

### 7.3 Buttons

| Type | Classes | Usage |
|---|---|---|
| **Primary CTA** | `rounded-full px-6 bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105` | "Start Learning", hero CTAs |
| **Secondary outline** | `rounded-full border border-primary/30 text-primary hover:bg-primary/5` | Secondary actions |
| **Small action** | `rounded-full px-4 py-1.5 text-sm` + colour variant | Save, Show Model Answer, etc. |
| **Icon button** | `p-1.5 rounded-lg border border-border/40 bg-white/80` | Carousel nav, step controls |
| **Disabled state** | `disabled:opacity-40 disabled:cursor-not-allowed` | All interactive buttons |

A distinct tertiary/ghost button style (no border, text-only, primary colour) may be added for low-emphasis actions like "Skip" or "Show hint later."

### 7.4 Badges and Tags

| Type | Pattern |
|---|---|
| Curriculum badge | `rounded-full border border-border bg-background text-foreground/70 text-xs px-3 py-1` |
| Action-verb tag | `rounded-full bg-emerald-700/15 text-emerald-800 border border-emerald-300 text-[10px] uppercase tracking-wide` |
| Score badge | `rounded-xl px-2 py-0.5 font-bold text-xs` with colour based on score level |

### 7.5 Form Elements

| Element | Pattern |
|---|---|
| Textarea | `rounded-xl border border-border/60 focus:border-primary/50 min-h-[120px] text-sm resize-none` |
| Progress bar | `h-2.5 rounded-full bg-muted` + inner `bg-gradient-to-r from-primary to-accent` animated |

---

## 8. Illustration and Visual Style

### 8.1 Biology Orbit (Hero Illustration)

- **Background:** Dark navy (`#050E1C`) with radial gradient glows and subtle dot-grid overlay
- **Central figure:** Human anatomy outline in teal (`#2DD4BF`) and blue (`#60A5FA`) line-art — head with brain, heart, ribcage, spine, lungs, arms and legs
- **Orbital domains:** Six biology chapters orbit the central figure, each a distinct SVG group: DNA double helix (sky blue), eukaryotic cell cross-section (teal), immune response mini-graph (slate-blue), antibody Y-shape + lymphocytes (rose-pink), chromosome pair (green), neuron with dendrites (violet)
- **Connections:** Dashed SVG paths between body and orbital domains; animated dots travel each path in a continuous loop
- **Overlay cards:** Four floating HTML cards with continuous float loops (AI Feedback, Exam Document, Progress chart, Achievement badge)
- **Contrast principle:** Dark biology panel against the white page background — a deliberate light/dark split

### 8.2 Diagram Style (Lesson Illustrations)

- **Pathway diagrams:** Numbered step nodes connected by arrows; each node colour-coded by immune system layer
- **Scientific graphs:** SVG Bézier curves with peak markers; peak dots sit exactly at curve maxima
- **Anatomical illustrations:** Full-width images displayed inside rounded bordered containers
- **Icon system:** Lucide icons throughout the UI; custom SVG components for biology-specific visuals (antibody Y-shape, neuron, CTL attack, pathway icons)

### 8.3 Animation

| Effect | Usage |
|---|---|
| Section fade-in (`opacity 0→1, y 20→0`) | All lesson sections |
| Score bar fill (`easeOut 0.8s`) | Correction result bars |
| Float loop (y oscillation, infinite) | Hero overlay cards |
| Animated dot motion along dashed paths | Biology orbit connection paths |
| Accordion open/close | FAQ, model answers |
| Hover scale (`hover:scale-105`) | Primary buttons, logo |

Animation durations stay short (0.28–0.4s) with no persistent flashing, for motion safety.

---

## 9. Brand Voice

### 9.1 Tone Principles

| Principle | Description |
|---|---|
| **Precise** | Use exact scientific terminology. Never oversimplify biology. |
| **Encouraging** | Feedback is always constructive — "here is what to add" not "this is wrong". |
| **Direct** | Short sentences. Action-oriented. The student always knows what to do next. |
| **Curriculum-honest** | Never invent marking criteria. All feedback anchors to the official CRDP rubric. |
| **Non-condescending** | Students are intelligent; they lack exam technique, not ability. |

### 9.2 Voice Examples

| Context | ❌ Avoid | ✓ Use |
|---|---|---|
| Marking feedback | "Your answer is incomplete." | "Add: antibody concentration increases from 0 a.u. to 35 a.u." |
| Action-verb tip | "Compare means look at both things." | "To compare, use the same criteria for both, state similarities or differences, and support with values from the document." |
| Empty answer state | "You haven't written anything." | "Write your answer above, then submit for correction." |
| Score result | "You scored 1/2." | "1 / 2 — One criterion is missing. See the rubric below." |
| Progress encouragement | "Great job!" | "Lesson complete — 6 objectives covered." |

### 9.3 Language Rules

- Use "indicate" not "mention" (aligns with official CRDP exam verb).
- Use "humoral immune response" not "antibody response" (official terminology).
- Use "a.u." for antibody units when referencing graph values.
- Chapter and domain names remain in English regardless of UI language.
- Bilingual labels (EN/FR) on the landing page; lesson content is English-first.

---

## 10. Accessibility

| Rule | Implementation |
|---|---|
| Colour contrast | Primary `#0F4580` on white exceeds WCAG AA 4.5:1 for normal text |
| Focus states | All interactive elements use a visible ring tied to the primary colour (`--ring: 211 79% 28%`) |
| Disabled states | `disabled:opacity-40` plus `cursor-not-allowed`; never rely on colour alone |
| Image alt text | All images carry descriptive `alt` attributes |
| Motion safety | Animations use short durations (0.28–0.4s); no persistent flashing |
| Semantic HTML | Lesson sections use `<section>`, headings use `<h2>`, questions use `<p>` with role context |
| Font size floor | Minimum `text-xs` (12px) for any visible label; never smaller |
| Touch targets | All buttons minimum 44×44px effective touch area on mobile |
| Feedback states | Every AI correction result should combine colour + icon + text label (e.g. emerald + check + "Criterion met") so colour-blind students never rely on hue alone |

**Additional checks to maintain:**
- Verify amber (`#D97706`) and violet (`#6D28D9`) text-on-tint combinations meet AA at small sizes (12–14px); adjust tint darkness rather than hue if a pairing fails.
- Ensure the exam-practice question stepper, quiz option pills, and AI Tutor chat input are all reachable and operable via Tab/Enter/Space with a visible focus ring at every stop.

---

## 11. Do's and Don'ts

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

---

## 12. Practical Notes for Implementation

- **For Claude / Replit / GitHub:** all tokens above map directly to the existing HSL CSS custom properties in `src/index.css`; no renaming is required.
- **For Canva / presentation decks:** use the core palette hex values in Section 2.1–2.2 directly as brand swatches; use Outfit (headings) and DM Sans (body) as the deck's font pair to keep pitch materials visually consistent with the product.
- **Versioning:** treat Sections 1–5, 7–9, 11 as stable brand law; treat Section 8 and the additive notes in Sections 2.5, 3.3, 7.3 as an evolving backlog to be considered alongside future chapter rollout — not requirements to implement immediately.

---

*BioMonitor AI Lebanon — built for every Lebanese student who deserves to understand exactly what the examiner is asking.*