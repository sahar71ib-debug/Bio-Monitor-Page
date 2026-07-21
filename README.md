# BioMonitor AI Lebanon

> **Learn Biology. Improve Every Answer. Prepare Smarter.**

BioMonitor AI is an agentic Biology learning and official exam preparation platform for Grade 12 Lebanese students sitting the Lebanese Baccalaureate (Sciences de la Vie branch). It combines visual lessons, interactive quizzes, AI-powered rubric-based answer correction, and action-verb guidance — all aligned to the official CRDP curriculum.

---

## What the Platform Does

Lebanese Biology students consistently lose exam marks not because they lack knowledge, but because they:

- Misread or misapply official action verbs (*indicate*, *justify*, *compare*, *explain*)
- Cannot interpret document-based questions under exam conditions
- Lack immediate, criterion-level feedback on their written answers

BioMonitor AI solves all three problems in one platform.

---

## Current Features (Prototype)

### Immunology Lesson — Complete

A full end-to-end lesson covering Grade 12 immunology, including:

- **Visual Pathway** — seven-stage animated journey from pathogen entry to immune memory, with stage-by-stage diagrams and explanations
- **Phagocytosis Animation** — step-by-step interactive animation of phagocyte engulfment
- **T4 Helper Lymphocyte Activation** — labelled visual diagram
- **Humoral Immune Response** — antibody production pathway with diagram
- **Cell-Mediated Immune Response** — illustrated 7-step diagram (Antigen presentation → T8 activation → Clonal expansion → CTL attack → Apoptosis)
- **Interactive Quiz** — multiple-choice questions with instant feedback and biological explanations
- **Document Analysis Practice** — graph-based question with AI correction (see below)
- **Official Exam Action-Verb Tips** — embedded tip cards for *Indicate & Justify*, *Explain*, and more
- **Lesson Progress Tracking** — stage-visited progress bar; lesson complete state saved to localStorage

### AI Answer Correction

Students write a free-text answer to a document-based question. The platform scores it against the official marking rubric:

- Criterion 1 (0.5 pt): Correctly identifies the immune response type (humoral)
- Criterion 2 (1 pt): States that antibody concentration increases from 0 a.u. to 35 a.u. with values from the graph
- Criterion 3 (0.5 pt): States that antibodies are the effector molecules of the humoral immune response
- **Coherence rule:** If the wrong response type is named, all criteria score 0 (mirrors official Lebanese marking policy)

Students receive a score bar, criterion-level feedback, model answer, and targeted "what to add" guidance.

### AI Tutor

Conversational AI assistant for concept clarification, available at `/ai-tutor`.

### Progress Dashboard

Per-chapter progress overview, quiz scores, and lesson completion status at `/dashboard`.

### Exam Practice

Sequential two-question official exam practice flow at `/exam-practice`, with draft autosave and rubric-based correction on both questions.

### Landing Page

Bilingual (English / French) marketing landing page at `/` with:
- Hero with Biology Orbit illustration (dark navy panel, animated SVG orbital biology domains)
- Feature overview, interactive demo, curriculum coverage, FAQ
- Language toggle persisted to localStorage

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Routing | Wouter |
| UI components | shadcn/ui (Radix UI primitives) |
| Icons | Lucide React |
| Fonts | Outfit (display) + DM Sans (body) — Google Fonts |
| Monorepo | pnpm workspaces |
| Deployment | Replit |

---

## Project Structure

```
/
├── artifacts/
│   ├── biomonitor-landing/          # Main web application
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   ├── LandingPage.tsx          # Landing page + BiologyIllustration hero
│   │   │   │   ├── ImmunologyLesson.tsx     # Full immunology lesson (2,900+ lines)
│   │   │   │   ├── ExamPracticePage.tsx     # Two-question sequential exam flow
│   │   │   │   ├── AITutorPage.tsx          # AI Tutor chat interface
│   │   │   │   └── StudentDashboard.tsx     # Progress dashboard
│   │   │   ├── components/
│   │   │   │   ├── immunology/
│   │   │   │   │   └── ImmunologyVisuals.tsx  # All SVG diagram components
│   │   │   │   ├── layout/
│   │   │   │   │   └── DashboardLayout.tsx    # Sidebar layout wrapper
│   │   │   │   ├── sections/                  # Landing page section components
│   │   │   │   └── ui/                        # shadcn/ui base components
│   │   │   └── index.css                      # Design tokens (HSL custom properties)
│   │   └── public/
│   │       └── images/                        # Static biology illustrations (PNG)
│   └── api-server/                  # Express API server
├── BUSINESS_PLAN.md
├── MARKETING_STRATEGY.md
├── PRICING_PLAN.md
├── SALES_FORECAST.md
├── BRAND_BRIEF.md
└── README.md
```

---

## Routes

| Path | Page |
|---|---|
| `/` | Landing Page |
| `/dashboard` | Student Dashboard |
| `/lessons/immunology` | Immunology Lesson |
| `/ai-tutor` | AI Tutor |
| `/exam-practice` | Exam Practice |

---

## Design System

See [`BRAND_BRIEF.md`](./BRAND_BRIEF.md) for the complete design system including:

- Exact colour tokens with HSL values and hex codes
- Typography (Outfit display / DM Sans body)
- Component patterns (cards, buttons, badges, form elements)
- Illustration style guide
- Brand voice and accessibility rules

**Core palette at a glance:**

| Colour | Hex | Role |
|---|---|---|
| Deep Oceanic Blue | `#0F4580` | Primary — buttons, links, headings |
| Biological Green | `#2EB895` | Secondary — success, biology accents |
| Teal Cyan | `#06B4DB` | Accent — gradients, highlights |
| Arctic White | `#F5F8FA` | Background |
| Deep Navy | `#132539` | Foreground / body text |

---

## Roadmap

### Phase 2 — Full Grade 12 Curriculum
- All Biology chapters: Genetics, Reproduction, Neuroscience, Ecology, Cell Biology
- Student accounts with cross-device progress sync
- Teacher dashboard with class-level formative analytics
- Subscription billing

### Phase 3 — Expansion
- Grade 9 Biology (Brevet preparation)
- Full French-language lesson content
- Mobile app (iOS + Android via Expo React Native)
- Official past-exam question bank (10+ years)
- Institutional licensing for schools and tutoring centres

### Phase 4 — Regional
- Adaptation to Francophone African curricula (Côte d'Ivoire, Senegal, Morocco)
- Arabic-language interface

---

## Business Documents

| Document | Description |
|---|---|
| [`BUSINESS_PLAN.md`](./BUSINESS_PLAN.md) | Market analysis, product roadmap, risk register, KPIs |
| [`MARKETING_STRATEGY.md`](./MARKETING_STRATEGY.md) | Positioning, channels, launch plan, funnel |
| [`PRICING_PLAN.md`](./PRICING_PLAN.md) | Tier structure, institutional pricing, unit economics |
| [`SALES_FORECAST.md`](./SALES_FORECAST.md) | Three-year revenue model, seasonality, break-even analysis |
| [`BRAND_BRIEF.md`](./BRAND_BRIEF.md) | Complete design system, voice, accessibility rules |

---

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm --filter @workspace/biomonitor-landing run dev

# The app is served at the port assigned by the Replit environment
```

---

## Curriculum Alignment

All content is aligned to the **Lebanese CRDP official Biology curriculum** for Grade 12 Sciences de la Vie (SV):

- Official action verbs enforced throughout (*indicate*, *justify*, *explain*, *compare*, *deduce*, *show*)
- Marking schemes mirror the official Baccalaureate rubric format
- Document-based questions follow official exam document-analysis conventions
- Biological terminology uses CRDP official vocabulary in both English and French

---

*BioMonitor AI Lebanon — built for every Lebanese student who deserves to understand exactly what the examiner is asking.*
