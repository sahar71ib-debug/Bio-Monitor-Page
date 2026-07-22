<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BioMonitor AI — Design System Template</title>

<!--
  BioMonitor AI — Reusable Page Template
  =======================================
  Source of truth: brand-brief.md (this file implements it, does not redefine it)

  Purpose: a single-file, semantic, accessible, responsive HTML/CSS reference
  implementation of the BioMonitor AI design system. It is meant to be copied
  and adapted when building new pages or new Biology chapters — not a live
  application. All content shown below (scores, feedback, chat messages,
  progress numbers) is clearly labelled as EXAMPLE CONTENT, not real results.

  Sections included:
    1. Navigation bar
    2. Hero section
    3. Lesson card
    4. Quiz card
    5. Official exam practice panel
    6. AI correction feedback panel
    7. AI tutor panel
    8. Progress dashboard preview
    9. Scientific diagram placeholder
    10. Footer
-->

<style>
  /* ==========================================================
     1. DESIGN TOKENS — from brand-brief.md, Section 2 & 7.1
     ========================================================== */
  :root {
    /* Core palette */
    --primary: #0F4580;          /* Deep Oceanic Blue */
    --secondary: #2EB895;        /* Biological Green */
    --accent: #06B4DB;           /* Teal Cyan */
    --background: #F5F8FA;       /* Arctic White */
    --foreground: #132539;       /* Deep Navy */
    --muted: #E6EDF4;            /* Soft Cloud */
    --muted-foreground: #5A7490; /* Slate */
    --border: #DAE4EE;           /* Pale Blue-Grey */
    --card: #FFFFFF;             /* Pure White */

    /* Semantic / feedback */
    --success: #059669;   /* Emerald */
    --warning: #D97706;   /* Amber */
    --error: #DC2626;     /* Red */
    --info: var(--primary);
    --violet: #6D28D9;

    /* Hero dark panel */
    --hero-bg: #050E1C;
    --hero-body-text: #CBD5E1;

    /* Radius scale (base 1rem / 16px) */
    --radius-sm: 12px;
    --radius-md: 14px;
    --radius-lg: 16px;
    --radius-xl: 20px;
    --radius-2xl: 24px;
    --radius-full: 9999px;

    /* Elevation */
    --shadow-sm: 0 1px 3px rgba(11, 42, 70, 0.08);
    --shadow-card: 0 4px 14px rgba(11, 42, 70, 0.08);
    --shadow-cta: 0 10px 25px rgba(15, 69, 128, 0.25);
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    font-family: 'DM Sans', system-ui, sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  h1, h2, h3, h4 {
    font-family: 'Outfit', system-ui, sans-serif;
    letter-spacing: -0.01em;
    margin: 0 0 0.5em;
  }

  .container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  a { color: var(--primary); }

  /* Visible focus ring for keyboard accessibility — brand-brief.md Section 10 */
  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  /* ==========================================================
     2. NAVIGATION
     ========================================================== */
  .site-nav {
    position: sticky;
    top: 0;
    z-index: 10;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(6px);
    border-bottom: 1px solid var(--border);
  }
  .site-nav .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
  .brand-mark {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    text-decoration: none;
    color: var(--foreground);
  }
  .brand-mark__icon {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-lg);
    background: linear-gradient(135deg, var(--primary), var(--accent));
    box-shadow: var(--shadow-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 700;
    flex-shrink: 0;
  }
  .brand-mark__word {
    font-family: 'Outfit', sans-serif;
    font-weight: 700;
    font-size: 1.125rem;
  }
  .nav-links {
    display: none;
    gap: 1.5rem;
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: 0.9rem;
    font-weight: 600;
  }
  .nav-links a { text-decoration: none; color: var(--foreground); }
  .nav-links a[aria-current="page"] { color: var(--primary); }
  @media (min-width: 768px) {
    .nav-links { display: flex; }
  }
  .nav-cta {
    font-size: 0.85rem;
  }

  /* ==========================================================
     Buttons — brand-brief.md Section 7.3
     ========================================================== */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    border: none;
    border-radius: var(--radius-full);
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    min-height: 44px; /* touch target */
    padding: 0.6rem 1.5rem;
    font-size: 0.9rem;
    transition: transform 0.15s ease, opacity 0.15s ease;
  }
  .btn-primary {
    color: white;
    background: linear-gradient(90deg, var(--primary), var(--accent));
    box-shadow: var(--shadow-cta);
  }
  .btn-primary:hover { opacity: 0.9; transform: scale(1.03); }
  .btn-secondary {
    color: var(--primary);
    background: transparent;
    border: 1px solid rgba(15, 69, 128, 0.3);
  }
  .btn-secondary:hover { background: rgba(15, 69, 128, 0.05); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* ==========================================================
     3. HERO
     ========================================================== */
  .hero {
    padding: 3.5rem 0;
  }
  .hero .container {
    display: grid;
    gap: 2rem;
    align-items: center;
  }
  @media (min-width: 1024px) {
    .hero .container { grid-template-columns: 1fr 1fr; }
  }
  .hero__eyebrow {
    display: inline-block;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--secondary);
    margin-bottom: 0.75rem;
  }
  .hero h1 {
    font-size: clamp(2rem, 5vw, 3.25rem);
    font-weight: 800;
    color: var(--foreground);
  }
  .hero p.lead {
    color: var(--muted-foreground);
    font-size: 1.05rem;
    max-width: 42ch;
    margin-bottom: 1.5rem;
  }
  .hero__actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }

  /* Dark "Biology Orbit" style hero panel — brand-brief.md Section 8.1 */
  .hero__panel {
    background: radial-gradient(circle at 30% 20%, rgba(6, 180, 219, 0.18), transparent 60%), var(--hero-bg);
    border-radius: var(--radius-2xl);
    min-height: 280px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--hero-body-text);
    text-align: center;
    padding: 2rem;
  }
  .hero__panel figcaption {
    font-size: 0.85rem;
    margin-top: 0.75rem;
    color: var(--hero-body-text);
  }

  /* ==========================================================
     Shared card primitive — brand-brief.md Section 7.2
     ========================================================== */
  .card {
    background: var(--card);
    border: 1px solid rgba(218, 228, 238, 0.6);
    border-radius: var(--radius-2xl);
    box-shadow: var(--shadow-sm);
    padding: 1.5rem;
  }
  section.feature-section {
    padding: 2.5rem 0;
  }
  .section-heading {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 1rem;
  }
  .eyebrow-label {
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--muted-foreground);
    display: block;
    margin-bottom: 0.4rem;
  }
  .status-tag {
    display: inline-block;
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 0.15rem 0.6rem;
    border-radius: var(--radius-full);
    background: var(--muted);
    color: var(--muted-foreground);
    margin-bottom: 0.75rem;
  }
  .status-tag--current { background: rgba(46, 184, 149, 0.15); color: #0d5f4a; }
  .status-tag--example { background: rgba(90, 116, 144, 0.12); color: var(--muted-foreground); }

  /* ==========================================================
     4. LESSON CARD
     ========================================================== */
  .lesson-card__pathway {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    overflow-x: auto;
    padding: 0.5rem 0 1rem;
  }
  .pathway-node {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85rem;
    border: 2px solid var(--border);
    color: var(--muted-foreground);
    background: var(--card);
  }
  .pathway-node--complete { background: var(--success); border-color: var(--success); color: white; }
  .pathway-node--active { background: linear-gradient(135deg, var(--primary), var(--accent)); border-color: var(--primary); color: white; }
  .pathway-connector { flex: 1; min-width: 16px; height: 2px; background: var(--border); }

  /* ==========================================================
     5. QUIZ CARD
     ========================================================== */
  .quiz-options { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: 0.6rem; }
  .quiz-option {
    display: block;
    width: 100%;
    text-align: left;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-full);
    border: 1px solid var(--border);
    background: var(--card);
    font-size: 0.9rem;
    font-family: inherit;
    cursor: pointer;
    min-height: 44px;
  }
  .quiz-option[aria-pressed="true"].is-correct {
    background: #ECFDF5; border-color: #A7F3D0; color: var(--success); font-weight: 600;
  }
  .quiz-option[aria-pressed="true"].is-incorrect {
    background: #FEF2F2; border-color: #FECACA; color: var(--error); font-weight: 600;
  }

  /* ==========================================================
     6 & 7. FEEDBACK / TIP / INFO PANELS
     ========================================================== */
  .feedback-panel {
    border-radius: var(--radius-xl);
    padding: 1.25rem;
    border: 1px solid;
    margin-bottom: 0.75rem;
  }
  .feedback-panel--correct { background: #ECFDF5; border-color: #A7F3D0; }
  .feedback-panel--incorrect { background: #FEF2F2; border-color: #FECACA; }
  .feedback-panel--tip { background: #FFFBEB; border-left: 4px solid var(--warning); border-color: #FDE68A; }
  .feedback-panel__label {
    display: flex; align-items: center; gap: 0.4rem;
    font-weight: 700; font-size: 0.85rem; margin-bottom: 0.35rem;
  }
  .feedback-panel--correct .feedback-panel__label { color: var(--success); }
  .feedback-panel--incorrect .feedback-panel__label { color: var(--error); }
  .action-verb { font-style: italic; font-weight: 700; color: var(--warning); }

  .score-bar-track {
    height: 10px;
    border-radius: var(--radius-full);
    background: var(--muted);
    overflow: hidden;
    margin: 0.5rem 0;
  }
  .score-bar-fill {
    height: 100%;
    border-radius: var(--radius-full);
    background: linear-gradient(90deg, var(--primary), var(--accent));
  }

  textarea.answer-input {
    width: 100%;
    min-height: 120px;
    border-radius: var(--radius-xl);
    border: 1px solid rgba(218, 228, 238, 0.8);
    padding: 0.75rem 1rem;
    font-family: inherit;
    font-size: 0.9rem;
    resize: vertical;
  }
  textarea.answer-input:focus-visible { border-color: rgba(15, 69, 128, 0.5); }

  /* ==========================================================
     7. AI TUTOR PANEL
     ========================================================== */
  .chat-log {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-height: 260px;
    overflow-y: auto;
    padding: 0.25rem;
    margin-bottom: 1rem;
  }
  .chat-bubble {
    max-width: 80%;
    padding: 0.6rem 0.9rem;
    border-radius: var(--radius-lg);
    font-size: 0.88rem;
  }
  .chat-bubble--ai {
    align-self: flex-start;
    background: rgba(6, 180, 219, 0.1);
    border: 1px solid rgba(6, 180, 219, 0.25);
  }
  .chat-bubble--student {
    align-self: flex-end;
    background: var(--muted);
  }
  .chat-input-row { display: flex; gap: 0.5rem; }
  .chat-input-row input[type="text"] {
    flex: 1;
    border-radius: var(--radius-full);
    border: 1px solid var(--border);
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
    min-height: 44px;
  }

  /* ==========================================================
     8. DASHBOARD PREVIEW
     ========================================================== */
  .dashboard-grid {
    display: grid;
    gap: 1rem;
  }
  @media (min-width: 640px) {
    .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
  }
  .dashboard-item { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .dashboard-item__meta { flex: 1; }
  .dashboard-item__title { font-weight: 700; font-size: 0.95rem; margin-bottom: 0.25rem; }
  .progress-track {
    height: 8px; border-radius: var(--radius-full); background: var(--muted); overflow: hidden; margin-top: 0.4rem;
  }
  .progress-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--accent)); border-radius: var(--radius-full); }
  .progress-label { font-size: 0.75rem; color: var(--muted-foreground); margin-top: 0.3rem; }

  /* ==========================================================
     9. DIAGRAM PLACEHOLDER
     ========================================================== */
  .diagram-frame {
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    background: var(--muted);
    min-height: 220px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    color: var(--muted-foreground);
    text-align: center;
    padding: 1.5rem;
  }
  .diagram-frame__caption { font-size: 0.8rem; max-width: 44ch; }

  /* ==========================================================
     10. FOOTER
     ========================================================== */
  .site-footer {
    border-top: 1px solid var(--border);
    padding: 2.5rem 0;
    margin-top: 2rem;
    color: var(--muted-foreground);
    font-size: 0.85rem;
  }
  .site-footer .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  @media (min-width: 768px) {
    .site-footer .container { flex-direction: row; justify-content: space-between; align-items: flex-start; }
  }
  .footer-links { list-style: none; padding: 0; margin: 0; display: flex; gap: 1rem; flex-wrap: wrap; }
  .footer-links a { color: var(--muted-foreground); text-decoration: none; }

  /* Utility */
  .visually-hidden {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
  }
  .two-col-grid { display: grid; gap: 1.25rem; }
  @media (min-width: 900px) { .two-col-grid { grid-template-columns: 1fr 1fr; } }
</style>
</head>

<body>

  <!-- ============================================================
       1. NAVIGATION BAR
       ============================================================ -->
  <header class="site-nav">
    <div class="container">
      <a href="#top" class="brand-mark" aria-label="BioMonitor AI Lebanon, home">
        <span class="brand-mark__icon" aria-hidden="true">B</span>
        <span class="brand-mark__word">BioMonitor <span style="color: var(--accent);">AI</span></span>
      </a>
      <nav aria-label="Primary">
        <ul class="nav-links">
          <li><a href="#lesson" aria-current="page">Lessons</a></li>
          <li><a href="#exam-practice">Exam Practice</a></li>
          <li><a href="#ai-tutor">AI Tutor</a></li>
          <li><a href="#dashboard">Progress</a></li>
        </ul>
      </nav>
      <a href="#lesson" class="btn btn-primary nav-cta">Start Learning</a>
    </div>
  </header>

  <main id="top">

    <!-- ============================================================
         2. HERO SECTION
         ============================================================ -->
    <section class="hero" aria-labelledby="hero-heading">
      <div class="container">
        <div>
          <span class="hero__eyebrow">Grade 12 Biology · CRDP Aligned</span>
          <h1 id="hero-heading">Learn Biology. Improve Every Answer. Prepare Smarter.</h1>
          <p class="lead">
            BioMonitor AI helps Lebanese Grade 12 students turn biology knowledge into
            complete, rubric-ready exam answers — through visual lessons, official exam
            practice, and personalized AI feedback.
          </p>
          <div class="hero__actions">
            <a href="#lesson" class="btn btn-primary">Start the Immunology Lesson</a>
            <a href="#exam-practice" class="btn btn-secondary">Try Exam Practice</a>
          </div>
        </div>
        <figure class="hero__panel">
          <div>
            <p style="margin:0; font-family:'Outfit',sans-serif; font-weight:700; color:white;">
              Scientific Diagram Space
            </p>
            <figcaption>
              Placeholder for the animated Biology Orbit illustration
              (immunology, genetics, cell biology, and related domains).
            </figcaption>
          </div>
        </figure>
      </div>
    </section>

    <!-- ============================================================
         3. LESSON CARD
         ============================================================ -->
    <section class="feature-section" id="lesson" aria-labelledby="lesson-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="lesson-heading">Immunology — Visual Lesson</h2>

        <article class="card">
          <span class="eyebrow-label">Lesson pathway</span>
          <h3>Stages of the Immune Response</h3>
          <p>
            A step-by-step visual journey from pathogen entry to immune memory,
            with a labelled diagram and explanation at every stage.
          </p>

          <!-- Reusable pathway-node motif, brand-brief.md Section 6 -->
          <div class="lesson-card__pathway" role="list" aria-label="Lesson stage progress">
            <span class="pathway-node pathway-node--complete" role="listitem" aria-label="Stage 1, complete">1</span>
            <span class="pathway-connector" aria-hidden="true"></span>
            <span class="pathway-node pathway-node--complete" role="listitem" aria-label="Stage 2, complete">2</span>
            <span class="pathway-connector" aria-hidden="true"></span>
            <span class="pathway-node pathway-node--active" role="listitem" aria-label="Stage 3, in progress">3</span>
            <span class="pathway-connector" aria-hidden="true"></span>
            <span class="pathway-node" role="listitem" aria-label="Stage 4, not started">4</span>
            <span class="pathway-connector" aria-hidden="true"></span>
            <span class="pathway-node" role="listitem" aria-label="Stage 5, not started">5</span>
          </div>

          <p class="progress-label">Example progress — 2 of 5 stages complete</p>
          <a href="#" class="btn btn-secondary">Continue Lesson</a>
        </article>
      </div>
    </section>

    <!-- ============================================================
         4. QUIZ CARD
         ============================================================ -->
    <section class="feature-section" aria-labelledby="quiz-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="quiz-heading">Interactive Quiz</h2>

        <form class="card" aria-describedby="quiz-instructions">
          <span class="eyebrow-label">Multiple choice · Example question</span>
          <h3 id="quiz-instructions">Which cell type presents antigen to T4 helper lymphocytes?</h3>
          <fieldset style="border:none; padding:0; margin:0;">
            <legend class="visually-hidden">Answer options</legend>
            <ul class="quiz-options">
              <li><button type="button" class="quiz-option" aria-pressed="false">B lymphocyte</button></li>
              <li><button type="button" class="quiz-option is-correct" aria-pressed="true">Antigen-presenting cell (e.g. macrophage)</button></li>
              <li><button type="button" class="quiz-option" aria-pressed="false">Red blood cell</button></li>
              <li><button type="button" class="quiz-option" aria-pressed="false">T8 cytotoxic lymphocyte</button></li>
            </ul>
          </fieldset>
          <p class="feedback-panel feedback-panel--correct" role="status">
            <span class="feedback-panel__label">✓ Correct</span>
            Antigen-presenting cells display processed antigen fragments on their surface, which T4 helper lymphocytes recognise to trigger activation.
          </p>
        </form>
      </div>
    </section>

    <!-- ============================================================
         5. OFFICIAL EXAM PRACTICE PANEL
         ============================================================ -->
    <section class="feature-section" id="exam-practice" aria-labelledby="exam-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="exam-heading">Official Exam Practice</h2>
        <p class="progress-label" style="margin-bottom:1rem;">Example — Question 1 of 2</p>

        <div class="two-col-grid">
          <article class="card" aria-labelledby="doc-heading">
            <span class="eyebrow-label">Document</span>
            <h3 id="doc-heading">Antibody Concentration Over Time</h3>
            <div class="diagram-frame" role="img" aria-label="Example placeholder graph showing antibody concentration rising over time after a primary immune response">
              <span>Document / graph placeholder</span>
              <span class="diagram-frame__caption">Illustrative example only — not a real exam document.</span>
            </div>
          </article>

          <article class="card" aria-labelledby="answer-heading">
            <span class="eyebrow-label">Your answer</span>
            <h3 id="answer-heading">
              <span class="action-verb">Indicate</span> and <span class="action-verb">justify</span> the type of immune response shown.
            </h3>
            <label for="student-answer" class="visually-hidden">Write your answer</label>
            <textarea id="student-answer" class="answer-input" placeholder="Write your answer above, then submit for correction."></textarea>
            <div style="margin-top:0.75rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary">Submit for Correction</button>
              <button type="button" class="btn btn-secondary">Show Model Answer</button>
            </div>

            <div class="feedback-panel feedback-panel--tip" style="margin-top:1rem;">
              <span class="feedback-panel__label">Action-verb tip</span>
              To <span class="action-verb">justify</span>, state the relevant idea and support it with specific values or evidence from the document.
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============================================================
         6. AI CORRECTION FEEDBACK PANEL
         ============================================================ -->
    <section class="feature-section" aria-labelledby="correction-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="correction-heading">AI Correction Feedback</h2>

        <article class="card">
          <span class="status-tag status-tag--example">Example result — not a real student score</span>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.25rem;">
            <h3 style="margin:0;">Score</h3>
            <span style="font-family:'Outfit',sans-serif; font-weight:700; font-size:1.4rem;">1 / 2</span>
          </div>
          <div class="score-bar-track" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Example score, 1 out of 2 points">
            <div class="score-bar-fill" style="width:50%;"></div>
          </div>

          <div class="feedback-panel feedback-panel--correct" style="margin-top:1rem;">
            <span class="feedback-panel__label">✓ Criterion met (0.5 pt)</span>
            Correctly identifies the immune response as humoral.
          </div>
          <div class="feedback-panel feedback-panel--incorrect">
            <span class="feedback-panel__label">✗ Criterion missing (1 pt)</span>
            Add: antibody concentration increases from 0 a.u. to 35 a.u.
          </div>
          <div class="feedback-panel feedback-panel--incorrect">
            <span class="feedback-panel__label">✗ Criterion missing (0.5 pt)</span>
            Add: antibodies are the effector molecules of the humoral immune response.
          </div>
        </article>
      </div>
    </section>

    <!-- ============================================================
         7. AI TUTOR PANEL
         ============================================================ -->
    <section class="feature-section" id="ai-tutor" aria-labelledby="tutor-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="tutor-heading">AI Tutor</h2>

        <article class="card">
          <span class="status-tag status-tag--example">Example conversation — for layout purposes only</span>
          <div class="chat-log" role="log" aria-label="Example conversation with the AI Tutor">
            <p class="chat-bubble chat-bubble--student">What's the difference between the humoral and cell-mediated immune response?</p>
            <p class="chat-bubble chat-bubble--ai">The humoral response relies on B lymphocytes producing antibodies that circulate in body fluids, while the cell-mediated response relies on T8 cytotoxic lymphocytes directly destroying infected cells.</p>
          </div>
          <div class="chat-input-row">
            <label for="tutor-input" class="visually-hidden">Ask the AI Tutor a question</label>
            <input id="tutor-input" type="text" placeholder="Ask a question about this lesson…">
            <button type="button" class="btn btn-primary">Send</button>
          </div>
        </article>
      </div>
    </section>

    <!-- ============================================================
         8. PROGRESS DASHBOARD PREVIEW
         ============================================================ -->
    <section class="feature-section" id="dashboard" aria-labelledby="dashboard-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="dashboard-heading">Progress Dashboard</h2>
        <p class="status-tag status-tag--example" style="display:block; width:fit-content;">Example data — for layout purposes only</p>

        <div class="dashboard-grid">
          <article class="card dashboard-item">
            <div class="dashboard-item__meta">
              <p class="dashboard-item__title">Immunology</p>
              <div class="progress-track" role="progressbar" aria-valuenow="66" aria-valuemin="0" aria-valuemax="100" aria-label="Immunology lesson progress, example, 66 percent">
                <div class="progress-fill" style="width:66%;"></div>
              </div>
              <p class="progress-label">4 of 6 objectives complete (example)</p>
            </div>
          </article>

          <article class="card dashboard-item">
            <div class="dashboard-item__meta">
              <p class="dashboard-item__title">Exam Practice — Document Analysis</p>
              <div class="progress-track" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Exam practice progress, example, 50 percent">
                <div class="progress-fill" style="width:50%;"></div>
              </div>
              <p class="progress-label">1 of 2 questions attempted (example)</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ============================================================
         9. SCIENTIFIC DIAGRAM PLACEHOLDER
         ============================================================ -->
    <section class="feature-section" aria-labelledby="diagram-heading">
      <div class="container">
        <span class="status-tag status-tag--current">Current prototype feature</span>
        <h2 class="section-heading" id="diagram-heading">Scientific Diagram</h2>
        <article class="card">
          <span class="eyebrow-label">Cell-mediated immune response</span>
          <div class="diagram-frame" role="img" aria-label="Placeholder for the cell-mediated immune response diagram: antigen presentation, T8 activation, clonal expansion, cytotoxic T lymphocyte attack, and apoptosis">
            <span>Diagram placeholder</span>
            <span class="diagram-frame__caption">
              Replace with the labelled, scientifically-reviewed illustration for this stage — do not substitute an unverified or simplified diagram.
            </span>
          </div>
        </article>
      </div>
    </section>

  </main>

  <!-- ============================================================
       10. FOOTER
       ============================================================ -->
  <footer class="site-footer">
    <div class="container">
      <div>
        <p style="margin:0 0 0.25rem; font-weight:700; color: var(--foreground);">BioMonitor AI Lebanon</p>
        <p style="margin:0;">Learn Biology. Improve Every Answer. Prepare Smarter.</p>
      </div>
      <nav aria-label="Footer">
        <ul class="footer-links">
          <li><a href="#lesson">Lessons</a></li>
          <li><a href="#exam-practice">Exam Practice</a></li>
          <li><a href="#ai-tutor">AI Tutor</a></li>
          <li><a href="#dashboard">Progress</a></li>
        </ul>
      </nav>
    </div>
  </footer>

</body>
</html>