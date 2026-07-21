# BRAND_BRIEF.md

> This document is the authoritative design reference for BioMonitor AI. It separates **CURRENT** design elements (already implemented in the prototype, verified against source code, screenshots, and the project's existing `BRAND_BRIEF.md`/`README.md`) from **RECOMMENDED** improvements (professional design-system practices adapted to strengthen BioMonitor AI's own identity). No element of BioMonitor AI's logo, name, tagline, or educational purpose has been changed or replaced.

**A note on the reference material:** no separate third-party "professional reference design PDF" was found among the attached project files — the only PDF present (`BIOMONITOR_AI_PROJECT_OVERVIEW.pdf`) is BioMonitor AI's own project description, not an external brand. The recommendations below are therefore drawn from established, brand-neutral professional design-system conventions (8pt spacing grids, type-scale discipline, motif consistency, elevation systems, accessible contrast) rather than copied from any named product. If a specific external reference PDF is provided later, its principles can be layered into this document without disturbing BioMonitor AI's core blue/turquoise identity.

---

## 1. Brand Identity *(CURRENT)*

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

### 2.1 Core Palette *(CURRENT — keep as-is)*

| Token | HSL | Hex | Name | Role |
|---|---|---|---|---|
| Primary / Dominant | `211 79% 28%` | `#0F4580` | Deep Oceanic Blue | Primary buttons, links, active nav, headings, key UI |
| Secondary | `165 60% 45%` | `#2EB895` | Biological Green | Success indicators, biology accents, secondary badges |
| Accent | `191 95% 44%` | `#06B4DB` | Teal Cyan | Gradient endpoints, highlights, AI Tutor accent |
| Background | `210 33% 98%` | `#F5F8FA` | Arctic White | Page background — light, clinical, clean |
| Text (foreground) | `211 50% 15%` | `#132539` | Deep Navy | All body text |
| Muted | `210 20% 92%` | `#E6EDF4` | Soft Cloud | Muted backgrounds, disabled states |
| Muted text | `211 20% 45%` | `#5A7490` | Slate | Captions, labels, secondary text |
| Border | `210 20% 88%` | `#DAE4EE` | Pale Blue-Grey | Card borders, dividers, input outlines |
| Card | `0 0% 100%` | `#FFFFFF` | Pure White | Card surfaces |

### 2.2 Semantic / Feedback Colours *(CURRENT)*

| Purpose | Colour | Hex |
|---|---|---|
| Success / correct answer | Emerald | `#059669` |
| Warning / exam tip | Amber | `#D97706` |
| Error / wrong answer | Red | `#DC2626` |
| Info / explain tip | Primary blue | `#0F4580` |
| Cell-mediated immunology accent | Violet | `#6D28D9` |

### 2.3 Gradients & Elevation *(CURRENT)*

- **Primary CTA gradient:** `#0F4580 → #06B4DB` — buttons, hero CTA, score bars, logo mark
- **Hero panel:** `#050E1C` dark navy radial, used only for the Biology Orbit illustration panel
- Elevation: `shadow-sm` (standard cards) → `shadow-lg shadow-primary/25` (primary CTAs) → `shadow-md shadow-primary/20` (logo)

### 2.4 Recommended Refinements *(RECOMMENDED)*

The palette is strong and should not change hue. Two additive refinements would bring it in line with professional multi-surface systems:

- **Add a tertiary neutral surface token** (`#EDF2F7`-range) between `--card` (white) and `--muted` (`#E6EDF4`) for nested panels (e.g., a card inside a card, such as the model-answer box inside a correction card). This avoids flattening hierarchy when two card levels currently share near-identical backgrounds.
- **Define a dark-mode / dark-panel text pair** now, rather than ad hoc: on the `#050E1C` hero panel, standardise body text to `#CBD5E1` and headings to `#FFFFFF` so any future dark surface (e.g., a "focus mode" for exam practice) has a ready-made accessible pairing.

---

## 3. Typography

### 3.1 Current System *(CURRENT)*

| Role | Font | Weight | Usage |
|---|---|---|---|
| Display / Headings | Outfit | 600–800 | Page titles, section headings, card titles, hero text |
| Body / UI | DM Sans | 400–700 | Body copy, labels, buttons, captions, nav |

**Type scale:**

| Size | Px | Usage |
|---|---|---|
| `text-xs` | 12px | Micro-labels, badges, action-verb tags |
| `text-sm` | 14px | Body copy, question text, nav items |
| `text-base` | 16px | Standard body |
| `text-lg` | 18px | Section subtitles |
| `text-xl` | 20px | Section headings (bold) |
| `text-2xl` | 24px | Scores, highlight numbers |
| `text-3xl` | 30px | Hero sub-headlines |
| `text-5xl–6xl` | 48–60px | Hero headline |

**Rules:** Outfit always paired with tight tracking; body copy uses relaxed line-height; uppercase labels are always small, bold, and wide-tracked; italics are reserved exclusively for action verbs in tip cards (e.g. *indicate*, *justify*, *compare*).

### 3.2 Recommended Hierarchy Additions *(RECOMMENDED)*

- Introduce one intermediate heading size (`text-4xl`, ~36px) between the section heading (20px) and hero headline (48–60px) for secondary hero-style moments (e.g., a chapter landing header for Genetics or Neuroscience once Phase 2 chapters ship). Currently there is a large jump with nothing in between.
- Formalise a **line-length rule**: body paragraphs inside lesson content should not exceed ~72 characters per line at `text-sm`/`text-base`, to keep dense biology explanations scannable — this is a spacing/container-width rule, not a new font.
- Capitalisation rule to standardise: **Title Case** for nav items and card titles, **Sentence case** for body copy and feedback messages, **UPPERCASE** reserved only for micro-labels/badges (never for headings or buttons).

---

## 4. Layout System

### 4.1 Current Grid & Spacing *(CURRENT)*

| Property | Value |
|---|---|
| Container max-width | ~1280px, centred |
| Horizontal padding | 16px mobile → 24px tablet → 32px desktop |
| Section vertical rhythm | 80–112px between landing sections; 24px between stacked lesson blocks |
| Card padding | 20–24px |
| Grid gaps | 12px (tight) / 16px (standard) / 24px (loose) |
| Two-column content | Unlocks at 640px |

**Current page structures:**
- **Landing:** sticky nav → hero (2-col: text + Biology Orbit) → feature cards → interactive demo → curriculum grid → FAQ accordion → footer
- **Lesson:** fixed sidebar nav → scrollable fade-in sections → progress bar → floating "complete" action
- **Dashboard:** sidebar layout (Dashboard, Lessons, Exam Practice, AI Tutor, My Progress, Settings)

### 4.2 Recommended Layout Discipline *(RECOMMENDED)*

- **Adopt an 8px base spacing unit explicitly** across all new components (4/8/12/16/24/32/48/64/96) so every future padding/margin decision traces to one scale rather than being chosen per-component. The current values already mostly fit this scale — this recommendation formalises it rather than changing it.
- **Consistent card placement rhythm:** on content-dense pages (lesson, exam practice), alternate full-width diagram blocks with two-column supporting-card rows, so the eye gets a predictable "wide → paired → wide" rhythm as it scrolls. This mirrors the strongest recurring rhythm already visible in the Immunology lesson pathway and should be made a deliberate rule for all future chapters.
- **Sidebar consistency:** ensure the dashboard sidebar and the lesson sidebar share identical width, icon size, and active-state treatment, so navigation feels like one system rather than two similar-but-different ones.

---

## 5. Repeated Visual Motif

### 5.1 Current Strongest Motif *(CURRENT)*

The **numbered pathway node** — a circular, colour-coded step marker connected by directional lines/arrows — is BioMonitor AI's strongest recurring visual device. It already appears in:
- The Immunology lesson pathway (step-by-step immune response stages)
- The Biology Orbit hero illustration (dashed connection paths with travelling dots)
- Progress indicators (step dots along a lesson's completion bar)

### 5.2 How to Extend It Without Copying Anyone Else's Identity *(RECOMMENDED)*

Because this motif is already original to BioMonitor AI, the recommendation is to **systematise it as a first-class UI primitive**, not to import a new one:

- Define one reusable "pathway node" component with three states — *upcoming* (outline, muted), *active* (filled, primary gradient, subtle pulse), *complete* (filled, emerald, checkmark) — and reuse it everywhere a sequence exists: lesson steps, exam-practice question 1-of-2, dashboard chapter progress, and the AI correction rubric checklist.
- Apply the same dashed-connector-with-travelling-dot treatment (currently only in the hero) to the lesson sidebar progress line, so the "biological signal travelling along a path" idea reinforces the brand every time a student moves through content — not just once on the landing page.
- Keep the motif strictly geometric (circles, dashed lines, arrows) and colour-coded by the existing palette — this keeps it clearly BioMonitor AI's own graphic language rather than any borrowed brand device.

---

## 6. Interface Components

| Component | Current *(CURRENT)* | Recommended refinement *(RECOMMENDED)* |
|---|---|---|
| **Navigation** | Sticky top nav (landing); fixed sidebar (dashboard/lesson) with Lucide icons | Unify active-state indicator (left accent bar + primary-tinted background) across both nav types |
| **Hero section** | Two-column: headline + CTA left, dark-panel Biology Orbit illustration right | Add a lighter secondary hero variant (no dark panel) for chapter-intro pages so every chapter doesn't need a full orbit illustration |
| **Lesson cards** | White, `rounded-2xl`, `shadow-sm`, 20–24px padding, fade-in on scroll | Add a subtle top-left colour tab per biology domain (immunology = violet, genetics = green, etc.) for at-a-glance chapter recognition once more chapters ship |
| **Quiz cards** | White card, options as pill buttons, immediate colour feedback (emerald/red) | Add a neutral "not yet answered" pill state distinct from both correct/incorrect, so pre-answer state is visually calmer |
| **Official exam practice panels** | Two-question sequential flow, document panel + answer textarea, action-verb tip cards with italic verbs | Persist a small progress chip ("Question 1 of 2") pinned near the panel top so position in the flow is always visible without scrolling |
| **AI correction feedback** | Rubric-criterion cards, emerald/red backgrounds, animated score bar fill | Add a criterion-level checklist icon (✓ / –) beside each rubric line before the score bar, so students see *why* before they see the number |
| **AI Tutor** | Chat interface, accent-teal bubbles for AI, neutral bubbles for student | Add a lightweight "source concept" tag under AI replies (e.g. "Immunology · Humoral response") to reinforce curriculum-anchored trust |
| **Progress dashboard** | Sidebar layout, per-chapter progress, quiz scores | Add the pathway-node motif (Section 5) as the visual spine of the chapter list instead of a plain progress bar |
| **Buttons** | Primary: `rounded-full`, primary→accent gradient, shadow-lg; Secondary: outline pill; disabled: 40% opacity | Add a distinct **tertiary/ghost** button style (no border, text-only, primary colour) for low-emphasis actions like "Skip" or "Show hint later" |
| **Forms** | Rounded textarea, primary-tinted focus ring, min-height 120px | Add inline character/word-count helper text below long-answer textareas, since exam answers have implicit length expectations |
| **Progress indicators** | Rounded gradient-fill bar, animated width | Pair every progress bar with a numeric label (e.g. "3 of 6 objectives") — never colour/fill alone |
| **Charts & scientific diagrams** | SVG Bézier curves with true peak markers; colour-coded pathway nodes; full-width bordered anatomical PNGs | Standardise axis label size (`text-xs`) and always include a plain-language caption above each graph stating what it shows, for accessibility and exam-literacy training |

---

## 7. Logo Guidance *(CURRENT — do not modify)*

| Element | Specification |
|---|---|
| Container | 36×36px square, `rounded-xl`, primary→accent gradient fill, `shadow-md` |
| Primary icon | Activity/pulse icon, white, centred |
| Badge icon | Small activity icon, white, bottom-right, on accent circle |
| Wordmark | "BioMonitor **AI** Lebanon" in Outfit, bold, tight tracking |

**Placement & spacing:** minimum clear space equal to the height of the logo container (36px) on all sides; never place other UI elements inside that clear-space zone.

**Minimum size:** logo mark never smaller than 24×24px (mobile nav); wordmark never smaller than 14px text.

**On light backgrounds:** use the full gradient mark with dark navy wordmark text.
**On dark backgrounds** (e.g. the hero's `#050E1C` panel): use the gradient mark unchanged, but set wordmark text to white — never navy-on-dark.

This logo is BioMonitor AI's own mark. No element of any reference brand's logo, symbol, or wordmark treatment has been used or adapted here.

---

## 8. Tone of Voice *(CURRENT, formalised into 3 rules)*

1. **Be precise, never vague.** Use exact CRDP scientific terminology and anchor every piece of feedback to a specific, named rubric criterion — never a generic "this is wrong" or "good job."
   - ❌ "Your answer is incomplete." → ✓ "Add: antibody concentration increases from 0 a.u. to 35 a.u."

2. **Be encouraging without softening the science.** Frame gaps as next actions, not failures, while keeping the biology itself fully rigorous — students are treated as capable, missing technique rather than ability.
   - ❌ "You scored 1/2." → ✓ "1 / 2 — one criterion is missing. See the rubric below."

3. **Be direct and student-friendly.** Short sentences, action-oriented language, official exam action verbs used consistently (*indicate, justify, explain, compare, deduce, show*) so students internalise real exam vocabulary rather than a simplified paraphrase.

---

## 9. Accessibility

### 9.1 Current Rules *(CURRENT)*

| Rule | Implementation |
|---|---|
| Colour contrast | Primary `#0F4580` on white exceeds WCAG AA 4.5:1 for normal text |
| Minimum text size | 12px floor for any visible label; never smaller |
| Focus states | All interactive elements use a visible ring tied to the primary colour |
| Disabled states | Reduced opacity + `not-allowed` cursor; never colour alone |
| Touch targets | Minimum 44×44px effective area on mobile |
| Motion | Short animation durations (0.28–0.4s); no persistent flashing |
| Semantic structure | Proper `<section>`/`<h2>`/`<p>` usage; descriptive image `alt` text throughout |

### 9.2 Recommended Additions *(RECOMMENDED)*

- **Contrast audit for feedback colours:** verify amber (`#D97706`) and violet (`#6D28D9`) text-on-tint combinations meet AA at small sizes (12–14px), since amber in particular can fall short at low weights — adjust tint darkness rather than hue if needed.
- **Keyboard accessibility:** ensure the exam-practice question stepper, quiz option pills, and AI Tutor chat input are all reachable and operable via Tab/Enter/Space with a visible focus ring at every stop — not just mouse/touch.
- **Mobile responsiveness:** on screens under 375px, stack the exam-practice document panel above (not beside) the answer textarea, and confirm the pathway-node motif collapses to a vertical single-column sequence.
- **Clear feedback states:** every AI correction result should combine colour + icon + text label (e.g. emerald + check + "Criterion met") so colour-blind students never rely on hue alone.

---

## 10. Do's and Don'ts *(CURRENT, retained)*

| ✓ Do | ✗ Don't |
|---|---|
| Use `rounded-full` for all primary action buttons | Use sharp corners on interactive elements |
| Use the primary→accent gradient for primary CTAs | Use a flat single colour for primary buttons |
| Keep the Biology Orbit illustration on a dark panel | Place it on a white/light background |
| Use Outfit for all headings, DM Sans for all body copy | Swap the two fonts' roles |
| Anchor all feedback to explicit rubric criteria | Give generic praise or generic criticism |
| Use emerald / amber / red consistently for success / tip / error | Use arbitrary colours for feedback states |
| Keep action verbs italicised in tip-card headings | Render action verbs as plain text |
| Test every colour pairing for WCAG AA contrast | Assume a pairing is fine without checking |

---

## 11. Practical Notes for Implementation

- **For Claude / Replit / GitHub:** all tokens above map directly to the existing HSL CSS custom properties in `src/index.css`; no renaming is required — recommended items are additive tokens, not replacements.
- **For Canva / presentation decks:** use the core palette hex values in Section 2.1–2.2 directly as brand swatches; use Outfit (headings) and DM Sans (body) as the deck's font pair to keep pitch materials visually consistent with the product.
- **Versioning:** treat Sections 1–5, 7–8, 10 as stable brand law; treat Section 6 and 9.2 as an evolving backlog to be implemented alongside Phase 2 chapter rollout.

---

*BioMonitor AI Lebanon — built for every Lebanese student who deserves to understand exactly what the examiner is asking.*
