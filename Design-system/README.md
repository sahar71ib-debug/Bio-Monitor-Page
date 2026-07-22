# BioMonitor AI — Design System Package

This package is a **reusable design-system reference** for BioMonitor AI, an educational AI platform for Lebanese Grade 12 Biology students. It is derived from the project's own `BRAND_BRIEF.md` and `README.md`, and is meant to keep every future page, feature, or chapter visually and tonally consistent with the existing prototype — without redesigning anything or inventing new features.

This package does **not** modify the BioMonitor AI application code. It is a standalone reference kit.

---

## What This Package Contains

| File | Purpose |
|---|---|
| `SKILL.md` | The operating manual: project purpose, audience, current scope, educational principles, scientific-accuracy rules, exam-alignment rules, tone of voice, design rules, and rules for AI tutor / AI correction content. Read this first. |
| `brand-brief.md` | The full visual design system: exact colour values, typography, layout rules, logo guidance, the pathway-node visual motif, component patterns, accessibility rules, and brand voice. Treat this as binding design law. |
| `template.html` | A single-file, semantic, responsive, accessible HTML/CSS reference implementation of the brand system — nav bar, hero, lesson card, quiz card, exam practice panel, AI correction panel, AI tutor panel, dashboard preview, diagram placeholder, and footer. All example content is clearly labelled as illustrative, not real data. |
| `README.md` | This file. |

---

## How to Use It in Claude

1. Attach or upload all four files to a Claude project (or paste their contents into the conversation) whenever you're working on BioMonitor AI content, copy, UI, or new chapters.
2. Ask Claude to follow `SKILL.md` for tone, scope, and accuracy rules, and `brand-brief.md` for every visual decision (colour, type, spacing, components).
3. When asking for new pages or components, reference `template.html` directly, e.g. *"Using template.html as the base, add a new lesson card for Genetics"* — this keeps new work structurally and visually consistent instead of starting from a blank page.
4. If Claude (or any collaborator) is unsure whether a feature is live or planned, it should check the **Current vs. Future** distinction in `SKILL.md` Section 3 before writing about it.

---

## How to Use It in Replit

1. Copy `template.html` into your Replit project (e.g. as a static reference page, or as the starting markup for a new route/component).
2. Keep `brand-brief.md` and `SKILL.md` in the repository root (or a `/docs` folder) so any contributor — human or AI — can reference the same rules.
3. Map the colour tokens in `template.html`'s `:root` CSS variables to your existing Tailwind / `src/index.css` HSL custom properties — the hex values are already derived from the same HSL values used in the live app, so no renaming should be needed.
4. Use the reusable `.pathway-node`, `.card`, `.btn`, and `.feedback-panel` patterns in `template.html` as a starting point for new React/Tailwind components, translating the CSS classes into your existing component library (e.g. shadcn/ui) rather than duplicating raw CSS in production.

---

## How to Reuse This for Future Biology Chapters

BioMonitor AI's roadmap includes additional Grade 12 chapters (Genetics, Reproduction, Neuroscience, Ecology, Cell Biology). When building any of these:

1. **Do not change** the colour palette, typography, logo, or button/card patterns — every chapter should look like it belongs to the same product as Immunology.
2. **Do reuse** the pathway-node motif for each chapter's own lesson sequence, exam-practice flow, and dashboard progress entry.
3. **Do follow** the same rubric structure for AI correction (named, point-weighted criteria plus the coherence rule) — just with chapter-specific criteria.
4. **Do keep** the same tone-of-voice rules (precise, encouraging, direct, curriculum-honest, non-condescending) regardless of chapter.
5. **Do not** imply a new chapter is live in any user-facing copy until it is actually implemented — check `SKILL.md` Section 3 and update it once a chapter ships.

---

## Current vs. Planned Features

**Current (implemented in the prototype):**
- Immunology visual lesson (pathway stages, phagocytosis animation, T4/T8 diagrams, humoral & cell-mediated response)
- Interactive multiple-choice quiz
- Official exam action-verb tip cards
- Document-analysis practice with AI rubric-based correction
- Sequential two-question official exam practice flow with draft autosave
- AI Tutor (conversational, concept clarification)
- Student progress dashboard
- Bilingual (English/French) landing page

**Planned / future — not yet built:**
- Additional Biology chapters (Genetics, Reproduction, Neuroscience, Ecology, Cell Biology)
- Student accounts and cross-device sync
- Teacher dashboard and class-level analytics
- Subscription billing
- Grade 9 Biology content
- Mobile app
- Past-exam question bank, institutional licensing, parental progress reports
- Regional/language expansion beyond English/French

No user counts, revenue figures, school partnerships, or approvals should ever be presented as achieved — these exist only as projections in business planning documents, not as verified results.

---

## Basic Setup Instructions

1. Unzip `BioMonitor_AI_Design_System.zip`.
2. Open `template.html` directly in any browser to preview the design system live — no build step or dependencies required.
3. Read `SKILL.md` and `brand-brief.md` before making any design or content decisions.
4. Copy relevant markup/CSS from `template.html` into your actual codebase (React/Tailwind or otherwise), adapting class names to your existing component system as needed.

---

## File Structure

```
BioMonitor_AI_Design_System/
├── SKILL.md          # Purpose, scope, rules, tone, AI behavior guidelines
├── brand-brief.md     # Full visual design system (colours, type, layout, components, a11y)
├── template.html      # Semantic, responsive, accessible reference page
└── README.md          # This file
```