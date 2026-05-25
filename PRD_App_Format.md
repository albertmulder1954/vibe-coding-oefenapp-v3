# PRD — Vibe Coding Oefenapp Format Specificatie

> **Doel:** Dwingende (maximaal deterministische) instructie die het exacte visuele en structurele format van de Vibe Coding Oefenapp vastlegt. Gebruik als systeemprompt bij het genereren van nieuwe versies zodat het format identiek blijft en alleen de inhoud varieert.

---

## 1. Technische Basis (VAST)

| Aspect | Waarde |
|--------|--------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Taal | TypeScript (strict mode, ES2017 target) |
| Styling | TailwindCSS v4 via `@tailwindcss/postcss` plugin |
| MDX | `next-mdx-remote` v6 (`/rsc` export, Server Component) |
| Frontmatter | `gray-matter` voor YAML parsing |
| Iconen | `lucide-react` |
| Fonts | Systeem-fonts: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` |
| Rendering | SSG — `generateStaticParams()` voor `/exercise/[slug]` |
| Router | App Router met `src/app/` structuur |
| Path alias | `@/*` → `./src/*` |

---

## 2. Design System Tokens (VAST)

### 2.1 CSS Custom Properties (`:root`)

```css
:root {
  --background: #fafafa;
  --foreground: #1e1b4b;
  --primary: #4f46e5;
  --primary-light: #818cf8;
  --primary-light-bg: rgba(79, 70, 229, 0.1);
  --primary-dark: #3730a3;
  --accent: #7c3aed;
  --accent-light: #a78bfa;
  --accent-dark: #5b21b6;
  --surface: #ffffff;
  --surface-hover: #f5f3ff;
  --border: #e0e7ff;
  --muted: #6366f1;
  --muted-foreground: #64748b;
  --success: #10b981;
  --success-light: #d1fae5;
}
```

**16 tokens** — indigo (primary) / violet (accent) kleurenschema. Identiek aan de v2 trainingsapp + 2 extra tokens (`--success`, `--success-light`).

### 2.2 Tailwind `@theme inline` Mapping

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-light: var(--primary-light);
  --color-primary-light-bg: var(--primary-light-bg);
  --color-primary-dark: var(--primary-dark);
  --color-accent: var(--accent);
  --color-accent-light: var(--accent-light);
  --color-accent-dark: var(--accent-dark);
  --color-surface: var(--surface);
  --color-surface-hover: var(--surface-hover);
  --color-border: var(--border);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-success: var(--success);
  --color-success-light: var(--success-light);
}
```

Alle 16 CSS vars doorgemapped naar Tailwind utility classes (bijv. `bg-primary`, `text-accent`).

---

## 3. Prose Styling (VAST)

Alle MDX-content wordt gewrapt in `<div className="prose">`. De volgende regels zijn exact:

```css
.prose h1 { font-size: 2rem; font-weight: 700; margin-bottom: 1rem; color: var(--primary-dark); }
.prose h2 { font-size: 1.5rem; font-weight: 600; margin-top: 2rem; margin-bottom: 0.75rem; color: var(--primary); }
.prose h3 { font-size: 1.25rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.5rem; }
.prose p  { margin-bottom: 1rem; line-height: 1.75; }
.prose ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
.prose ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
.prose li { margin-bottom: 0.25rem; line-height: 1.75; }
.prose blockquote {
  border-left: 4px solid var(--accent);
  padding: 0.75rem 1rem;
  margin: 1.5rem 0;
  background: var(--surface-hover);
  border-radius: 0 0.5rem 0.5rem 0;
  font-style: italic;
}
.prose code {
  background: var(--surface-hover);
  padding: 0.15rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.9em;
}
.prose pre {
  background: #1e1b4b;
  color: #e0e7ff;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin: 1rem 0;
}
.prose pre code { background: transparent; padding: 0; font-size: 0.85em; }
.prose a      { color: var(--primary); text-decoration: underline; }
.prose a:hover { color: var(--primary-dark); }
.prose strong { font-weight: 600; }
```

---

## 4. Layout Structuur (VAST)

### 4.1 Root Layout (`layout.tsx`)

```
html: lang="nl" className="h-full antialiased"
body: className="flex h-full min-h-screen"
├── aside (desktop sidebar):
│   className="hidden w-72 shrink-0 overflow-y-auto border-r border-border bg-surface lg:flex lg:flex-col"
│   ├── <Sidebar />
│   └── div.mt-auto.border-t.border-border.p-4 → <ProgressBar />
└── div.flex.min-h-screen.flex-1.flex-col
    ├── <Header />  (mobiel, lg:hidden)
    └── main: className="flex-1 overflow-y-auto p-4 md:p-8"
```

- **Sidebar breedte:** `w-72` (288px), vast op desktop (`lg:`), verborgen op mobiel
- **ProgressBar** in sidebar footer, gescheiden door `border-t border-border`
- **Main padding:** `p-4` (mobiel) → `md:p-8` (desktop)

### 4.2 Metadata

```ts
title: "Vibe Coding Oefenapp Gevorderden (v3)"
description: "15 interactieve oefeningen voor gevorderden — van PRD schrijven tot een complete AI Product Sprint."
```

---

## 5. Component Specificaties (VAST)

### 5.1 Sidebar (`components/layout/Sidebar.tsx`)

- **Directive:** `"use client"`
- **Hook:** `usePathname()` voor actieve state
- **Container:** `nav` met `flex flex-col gap-0.5 p-4`
- **Header:** `px-3 mb-4`
  - Titel: `text-lg font-bold text-primary-dark` → "Oefenapp"
  - Subtitel: `text-xs text-muted-foreground` → "Gevorderden v3"
- **Nav items:** 17 stuks (Dashboard + 15 oefeningen + Voortgang)
  - Link classes: `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors`
  - **Actief:** `bg-primary text-white`
  - **Inactief:** `text-foreground hover:bg-surface-hover`
  - Icon size: `16`
- **Props:** `onNavigate?: () => void` (voor mobiel menu sluiten)
- **Actief-logica:** `pathname === href || (href !== "/" && pathname.startsWith(href))`
- **Navigatie-items (VARIABEL — labels en iconen wijzigen per oefening):**

| # | href | label | icon |
|---|------|-------|------|
| — | `/` | Dashboard | `Home` |
| 1 | `/exercise/exercise-1` | 1. PRD Schrijven | `FileText` |
| 2 | `/exercise/exercise-2` | 2. Figma-to-Code | `PenTool` |
| ... | ... | ... | ... |
| 15 | `/exercise/exercise-15` | 15. Agentic RAG | `Zap` |
| — | `/voortgang` | Voortgang | `Trophy` |

### 5.2 Header (`components/layout/Header.tsx`)

- **Directive:** `"use client"`
- **Visibility:** `lg:hidden` (alleen mobiel)
- **Header bar:** `sticky top-0 z-40 flex items-center justify-between border-b border-border bg-surface px-4 py-3`
  - Titel: `text-lg font-bold text-primary-dark` → "Oefenapp v3"
  - Toggle button: `rounded-lg p-2 hover:bg-surface-hover`
  - Iconen: `Menu` (gesloten) / `X` (open), size 24
- **Mobile overlay:**
  - Wrapper: `fixed inset-0 z-50 lg:hidden`
  - Backdrop: `absolute inset-0 bg-black/40` (klik sluit menu)
  - Panel: `absolute left-0 top-0 h-full w-72 overflow-y-auto bg-surface shadow-xl`
  - Sluitknop: `rounded-lg p-2 hover:bg-surface-hover` met `X` icon
  - Bevat: `<Sidebar onNavigate={...} />` + `<ProgressBar />`

### 5.3 ExerciseCard (`components/exercise/ExerciseCard.tsx`)

- **Directive:** `"use client"`
- **Props:** `slug, title, description, icon, order, difficulty, estimatedTime`
- **Card:** `Link` met `rounded-xl border border-border bg-surface p-5 shadow-sm transition-all hover:border-primary-light hover:shadow-md`
  - `group flex flex-col`
- **Icon container:** `h-10 w-10 rounded-lg bg-primary-light-bg text-primary`
- **Status badge:** `rounded-full px-2.5 py-0.5 text-xs font-medium`
  - `not-started`: `bg-gray-100 text-gray-600` → "Nog niet begonnen"
  - `in-progress`: `bg-violet-100 text-violet-700` → "Bezig"
  - `completed`: `bg-green-100 text-green-700` → "Afgerond"
- **Oefening nummer:** `text-xs font-medium text-muted-foreground` → "Oefening {order}"
- **Titel:** `text-base font-semibold text-foreground`
- **Moeilijkheid + tijd:** `flex items-center gap-3`
  - `DifficultyStars` met `size={12}`
  - Clock icon size 12, `text-xs text-muted-foreground`
- **Beschrijving:** `flex-1 text-sm leading-relaxed text-muted-foreground mb-4`
- **CTA:** `text-sm font-medium text-primary group-hover:text-primary-dark`
  - "Start oefening" + `ArrowRight` size 16, `transition-transform group-hover:translate-x-1`
- **Icon mapping:** 15 Lucide icons (`FileText`, `PenTool`, `Database`, `ShieldCheck`, `Plug`, `Wrench`, `Bot`, `Users`, `Brain`, `BarChart3`, `TestTube`, `Rocket`, `Smartphone`, `Code2`, `Zap`), fallback: `BookOpen`

### 5.4 DifficultyStars (`components/exercise/DifficultyStars.tsx`)

- **Directive:** `"use client"`
- **Props:** `difficulty: number, size?: number` (default 14)
- **Container:** `flex items-center gap-0.5`
- **Sterren:** 5× `Star` icon
  - Gevuld (i < difficulty): `fill-accent text-accent`
  - Leeg: `text-gray-300`
- **Accessibility:** `aria-label={`Moeilijkheid: ${difficulty} van 5`}`

### 5.5 CodeBlock (`components/exercise/CodeBlock.tsx`)

- **Directive:** `"use client"`
- **Props:** `children: string, language?: string`
- **Container:** `my-4 overflow-hidden rounded-lg border border-border`
- **Taal-label (optioneel):** `border-b border-border bg-surface-hover px-3 py-1.5`
  - Tekst: `text-xs font-medium text-muted-foreground`
- **Pre:** `overflow-x-auto bg-[#1e1b4b] p-4 text-sm text-[#e0e7ff]`
- **Geregistreerd als MDX component** in `page.tsx` via `mdxComponents`

### 5.6 ProgressBar (`components/exercise/ProgressBar.tsx`)

- **Directive:** `"use client"`
- **Label:** `text-sm font-medium text-foreground` → "Voortgang"
- **Fractie:** `text-sm text-muted-foreground` → "{completed}/{total} oefeningen"
- **Track:** `h-2 w-full overflow-hidden rounded-full bg-border`
- **Fill:** `h-full rounded-full bg-primary transition-all duration-500`
  - Breedte via inline style: `width: ${percentage}%`

### 5.7 HintSystem (`components/exercise/HintSystem.tsx`)

- **Directive:** `"use client"`
- **Props:** `slug: string, hints: Hint[]`
- **Container:** `rounded-xl border border-border bg-surface p-5`
- **Header:** `mb-4 flex items-center gap-2`
  - Icon: `Lightbulb` size 20, `text-accent`
  - Titel: `text-lg font-semibold text-foreground` → "Hints"
  - Teller: `ml-auto text-sm text-muted-foreground` → "{revealed}/{total} onthuld"
- **Hint items:** `space-y-2`
  - Card: `rounded-lg border border-accent/30 bg-violet-50`
  - Button: `w-full flex items-center justify-between px-4 py-3 text-left`
  - Label: `text-sm font-medium text-violet-800` → "Hint {id}: {title}"
  - Chevron: `ChevronDown`/`ChevronUp` size 16, `text-violet-600`
  - Expanded content: `border-t border-accent/20 px-4 py-3`
    - Tekst: `text-sm leading-relaxed text-violet-900`
- **Reveal button:** `mt-4 w-full rounded-lg border border-accent/30 bg-violet-50 px-4 py-2.5 text-sm font-medium text-violet-800 transition-colors hover:bg-violet-100`
  - Tekst: "Onthul Hint {n}"
- **Alle onthuld:** `mt-3 text-center text-sm text-muted-foreground` → "Alle hints zijn onthuld"
- **Progressief onthullen:** hints worden één voor één onthuld, opgeslagen in localStorage

### 5.8 SuccessChecklist (`components/exercise/SuccessChecklist.tsx`)

- **Directive:** `"use client"`
- **Props:** `slug: string, criteria: string[]`
- **Container:** `rounded-xl border border-border bg-surface p-5`
- **Header:** `mb-4 flex items-center justify-between`
  - Titel: `text-lg font-semibold text-foreground` → "Succescriteria"
  - Badge: `rounded-full px-2.5 py-0.5 text-xs font-medium`
    - Compleet: `bg-green-100 text-green-700`
    - Incompleet: `bg-gray-100 text-gray-600`
    - Tekst: "{checked}/{total}"
- **Criteria items:** `space-y-2`
  - Button: `w-full flex items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors`
  - **Unchecked:** `bg-surface-hover hover:bg-gray-100`
    - Icon: `Circle` size 18, `mt-0.5 shrink-0 text-muted-foreground`
    - Tekst: `text-sm text-foreground`
  - **Checked:** `bg-success-light`
    - Icon: `CheckCircle2` size 18, `mt-0.5 shrink-0 text-success`
    - Tekst: `text-sm text-green-800`
- **Auto-complete:** wanneer alle criteria gecheckt zijn → `markExerciseCompleted(slug)`

### 5.9 EvaluationRubric (`components/exercise/EvaluationRubric.tsx`)

- **Directive:** `"use client"`
- **Props:** `slug: string, levels: RubricLevel[]`
- **Container:** `rounded-xl border border-border bg-surface p-5`
- **Header:** `mb-4 flex items-center gap-2`
  - Icon: `Award` size 20, `text-primary`
  - Titel: `text-lg font-semibold text-foreground` → "Zelfbeoordeling"
- **Beschrijving:** `mb-4 text-sm text-muted-foreground`
- **3 niveaus met vaste kleuren:**

| Level | bg | border | text | badge |
|-------|----|--------|------|-------|
| `beginner` | `bg-blue-50` | `border-blue-200` | `text-blue-800` | `bg-blue-100 text-blue-700` |
| `gevorderd` | `bg-purple-50` | `border-purple-200` | `text-purple-800` | `bg-purple-100 text-purple-700` |
| `expert` | `bg-amber-50` | `border-amber-200` | `text-amber-800` | `bg-amber-100 text-amber-700` |

- **Level card:** `rounded-lg border` (geselecteerd: `{colors.border} {colors.bg}`, niet-geselecteerd: `border-border`)
- **Level button:** `w-full flex items-center justify-between px-4 py-3 text-left`
  - Badge: `rounded-full px-2.5 py-0.5 text-xs font-medium {colors.badge}`
  - Geselecteerd indicator: `text-xs font-medium text-success` → "Geselecteerd"
  - Chevron: `text-muted-foreground`, size 16
- **Expanded content:** `border-t border-border/50 px-4 py-3`
  - Criteria list: `mb-3 space-y-1.5`
    - Bullet: `mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground`
    - Tekst: `text-sm text-muted-foreground`
  - Selectie-button: `w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors`
    - Niet geselecteerd: `bg-primary text-white hover:bg-primary-dark` → "Dit is mijn niveau"
    - Geselecteerd: `bg-success text-white` → "Geselecteerd"

### 5.10 ToolTips (`components/exercise/ToolTips.tsx`)

- **Directive:** `"use client"`
- **Props:** `tooltips: ToolTip[]`
- **Container:** `rounded-xl border border-border bg-surface p-5`
- **Titel:** `mb-4 text-lg font-semibold text-foreground` → "Tool Tips"
- **Tab bar:** `mb-4 flex gap-1 rounded-lg bg-surface-hover p-1`
  - Tab button: `flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors`
  - **Actief:** `bg-surface text-primary shadow-sm`
  - **Inactief:** `text-muted-foreground hover:text-foreground`
  - Icon size: 16
- **Tool icons:** `claude-code` → `Terminal`, `cursor` → `Code2`
- **Tool labels:** `claude-code` → "Claude Code", `cursor` → "Cursor"
- **Tip items:** `space-y-2`
  - Item: `flex items-start gap-2 rounded-lg bg-surface-hover px-3 py-2.5`
  - Nummer-badge: `mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary`
  - Tekst: `text-sm leading-relaxed text-foreground`

### 5.11 ExerciseClient (`app/exercise/[slug]/ExerciseClient.tsx`)

- **Directive:** `"use client"`
- **Props:** `slug, hints: Hint[], rubric: RubricLevel[], tooltips: ToolTip[], successCriteria: string[]`
- **Container:** `mt-8 space-y-6`
- **Render volgorde (conditioneel):**
  1. `ToolTips` (als `tooltips.length > 0`)
  2. `HintSystem` (als `hints.length > 0`)
  3. `SuccessChecklist` (als `successCriteria.length > 0`)
  4. `EvaluationRubric` (als `rubric.length > 0`)
- **useEffect:** `markExerciseStarted(slug)` op mount

---

## 6. Pagina Specificaties (VAST)

### 6.1 Dashboard (`app/page.tsx`)

- **Max breedte:** `mx-auto max-w-5xl`
- **Hero sectie:** `mb-10`
  - Icon container: `h-12 w-12 rounded-xl bg-accent/20 text-accent-dark` met `Dumbbell` size 28
  - Layout: `flex items-center gap-3`
  - Titel: `text-2xl font-bold text-foreground md:text-3xl`
  - Subtitel: `text-sm text-muted-foreground`
  - Beschrijving: `mb-3 text-muted-foreground`
  - Theorie-link: `inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark`
    - Icon: `ExternalLink` size 14
    - URL: `https://vibe-coding-v3.vercel.app`
- **Oefening split:** `order <= 12` = trainingsoefeningen, `order > 12` = bonus
- **Trainingsoefeningen:**
  - Kop: `mb-4 text-lg font-semibold text-foreground` → "Trainingsoefeningen"
  - Grid: `mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3`
- **Bonus-oefeningen (conditioneel):**
  - Kop: `mb-2 text-lg font-semibold text-foreground` → "Bonus-oefeningen"
  - Beschrijving: `mb-4 text-sm text-muted-foreground`
  - Grid: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`

### 6.2 Oefening Detail (`app/exercise/[slug]/page.tsx`)

- **Max breedte:** `mx-auto max-w-3xl`
- **Breadcrumb:** `mb-6 flex items-center gap-2 text-sm text-muted-foreground`
  - "Dashboard" link: `hover:text-primary`
  - Separator: `/`
  - Huidige: `text-foreground` → "Oefening {order}"
- **Titel:** `mb-2 text-2xl font-bold text-foreground md:text-3xl`
- **Meta-info:** `mb-3 flex flex-wrap items-center gap-4`
  - `DifficultyStars` (default size 14)
  - Tijd: `flex items-center gap-1 text-sm text-muted-foreground` met `Clock` size 14
- **Leerdoel box:** `rounded-lg border border-primary-light/30 bg-primary-light-bg p-4`
  - Label: `text-sm font-medium text-primary-dark` → "Leerdoel"
  - Tekst: `mt-1 text-sm text-foreground`
- **Module links (conditioneel):** `mt-3 flex flex-wrap gap-2`
  - Pill: `inline-flex items-center gap-1 rounded-full bg-surface-hover px-3 py-1 text-xs font-medium text-muted hover:text-primary`
  - Icon: `ExternalLink` size 10
  - URL: `https://vibe-coding-v3.vercel.app/module/{mod}`
  - Label: "Theorie: Module {N}"
- **MDX content:** `<div className="prose">` met `<MDXRemote>` + `mdxComponents`
- **Client section:** `<ExerciseClient>` met hints, rubric, tooltips, successCriteria
- **Navigatie footer:** `mt-10 flex items-center justify-between border-t border-border pt-6`
  - Vorige: `flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark` met `ArrowLeft` size 16
  - Volgende: idem met `ArrowRight` size 16
  - Laatste oefening: link naar `/voortgang` → "Bekijk voortgang"

### 6.3 Voortgang (`app/voortgang/page.tsx`)

- **Directive:** `"use client"`
- **Max breedte:** `mx-auto max-w-3xl`
- **Hero:** `mb-8 flex items-center gap-3`
  - Icon container: `h-12 w-12 rounded-xl bg-accent/20 text-accent-dark` met `Trophy` size 28
  - Titel: `text-2xl font-bold text-foreground` → "Voortgang"
  - Subtitel: `text-sm text-muted-foreground` → "{completed}/{total} oefeningen afgerond ({percentage}%)"
- **Voortgangsbalk:** `mb-8 h-3 w-full overflow-hidden rounded-full bg-border`
  - Fill: `h-full rounded-full bg-primary transition-all duration-500`
  - **Let op:** `h-3` (niet `h-2` zoals ProgressBar component — pagina-variant is dikker)
- **Oefeningen lijst:** `space-y-2`
  - Item: `Link` met `flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-primary-light`
  - Status icons:
    - `not-started`: `Circle` size 18, `text-gray-400`
    - `in-progress`: `Clock` size 18, `text-violet-500`
    - `completed`: `CheckCircle2` size 18, `text-success`
  - Titel: `text-sm font-medium text-foreground`
  - Details: `text-xs text-muted-foreground` → "{dagdeel} — {statusLabel}" + optioneel rubricLevel
- **Oefeningen-data (VARIABEL — titels en dagdelen):**
  - Elke oefening heeft: `slug`, `title`, `dagdeel` (D1–D6 of "Bonus")

---

## 7. Data Structures (VAST)

### 7.1 TypeScript Interfaces

```ts
// types/exercise.ts
interface ExerciseMeta {
  slug: string;
  title: string;
  description: string;
  difficulty: number;        // 1-5
  estimatedTime: number;     // minuten
  learningObjective: string;
  moduleLinks: string[];     // bijv. ["module-3"]
  icon: string;              // lucide icon naam
  order: number;
}

interface Hint {
  id: number;
  title: string;
  content: string;
}

interface RubricLevel {
  level: "beginner" | "gevorderd" | "expert";
  label: string;
  criteria: string[];
}

interface ToolTip {
  tool: "claude-code" | "cursor";
  label: string;
  tips: string[];
}

// types/progress.ts
type ExerciseStatus = "not-started" | "in-progress" | "completed";

interface ExerciseProgress {
  status: ExerciseStatus;
  hintsRevealed: number;
  criteriaChecked: Record<string, boolean>;
  rubricLevel: "beginner" | "gevorderd" | "expert" | null;
  lastVisited: string | null;   // ISO string
}

type ProgressState = Record<string, ExerciseProgress>;
```

### 7.2 localStorage

- **Key:** `"oefenapp-v3-progress"`
- **Structuur:** `ProgressState` — per oefening-slug een `ExerciseProgress` object
- **Default waarden:** `{ status: "not-started", hintsRevealed: 0, criteriaChecked: {}, rubricLevel: null, lastVisited: null }`
- **Functies:**
  - `getProgress()` — hele state
  - `getExerciseProgress(slug)` — per oefening
  - `updateExerciseProgress(slug, update)` — merge + lastVisited timestamp
  - `markExerciseStarted(slug)` — alleen als `not-started`
  - `markExerciseCompleted(slug)` — altijd
  - `revealHint(slug, hintNumber)` — progressief onthullen
  - `toggleCriterion(slug, criterionId)` — `"c-{index}"` keys
  - `setRubricLevel(slug, level)` — beginner/gevorderd/expert
  - `getOverallProgress()` — `{ completed, inProgress, total: 15, percentage }`
  - `getStatusForExercise(slug)` — shortcut

---

## 8. Content Structuur (VAST qua format, VARIABEL qua inhoud)

### 8.1 Bestandsindeling

```
src/content/
├── exercise-1/
│   ├── index.mdx      # Opdracht + leerdoel + frontmatter
│   ├── hints.ts        # 2-3 hints
│   ├── rubric.ts       # 3 niveaus (beginner/gevorderd/expert)
│   └── tooltips.ts     # Tool tips (claude-code + cursor)
├── exercise-2/
│   └── (zelfde structuur)
└── exercise-15/
    └── (zelfde structuur)
```

### 8.2 MDX Frontmatter (verplichte velden)

```yaml
---
title: "Naam van de oefening"
description: "Korte beschrijving (1-2 zinnen)"
difficulty: 2              # 1-5
estimatedTime: 20          # minuten
learningObjective: "Je leert hoe je..."
successCriteria:
  - "Criterium 1"
  - "Criterium 2"
moduleLinks:
  - "module-1"
icon: "file-text"          # lucide icon naam
order: 1                   # volgorde (1-15, bepaalt positie)
---
```

### 8.3 MDX Body Secties (vaste volgorde)

1. **Achtergrond** — context en motivatie
2. **Opdracht** — wat de deelnemer moet doen
3. **Stappen** — genummerde stappen (3-5)
4. **Tips** — praktische aanwijzingen
5. **Deliverable** — wat opgeleverd moet worden

### 8.4 Hints Format

```ts
export const hints: Hint[] = [
  { id: 1, title: "Korte titel", content: "Uitleg..." },
  { id: 2, title: "Korte titel", content: "Uitleg..." },
  // 2-3 hints per oefening
];
```

### 8.5 Rubric Format

```ts
export const rubric: RubricLevel[] = [
  { level: "beginner", label: "Basis", criteria: ["...", "..."] },
  { level: "gevorderd", label: "Gevorderd", criteria: ["...", "..."] },
  { level: "expert", label: "Expert", criteria: ["...", "..."] },
];
```

### 8.6 Tooltips Format

```ts
export const tooltips: ToolTip[] = [
  { tool: "claude-code", label: "Claude Code", tips: ["...", "...", "..."] },
  { tool: "cursor", label: "Cursor", tips: ["...", "...", "..."] },
];
```

### 8.7 Content Registratie (`lib/content.ts`)

- **Statische imports** — geen dynamic `import()`
- Per oefening: `import { hints as hintsN } from "@/content/exercise-N/hints"`
- Drie `Record<string, T[]>` maps: `hintsMap`, `rubricMap`, `tooltipsMap`
- Drie getter functies: `getExerciseHints(slug)`, `getExerciseRubric(slug)`, `getExerciseTooltips(slug)`
- Fallback: lege array `[]`

---

## 9. Navigatie & Routing (VAST)

### 9.1 Routes

| Route | Type | Component |
|-------|------|-----------|
| `/` | Server (SSG) | Dashboard met oefening-grid |
| `/exercise/[slug]` | Server (SSG) | Oefening detail + client componenten |
| `/voortgang` | Client | Voortgangsoverzicht |

### 9.2 MDX Loader (`lib/mdx.ts`)

- **Content directory:** `path.join(process.cwd(), "src", "content")`
- **getExerciseSlugs():** leest directories, sorteert numeriek op `exercise-N`
- **getExerciseMdx(slug):** leest `index.mdx`, parsed met `gray-matter`
- **getAllExercises():** alle meta's, gesorteerd
- **generateStaticParams:** gebruikt `getExerciseSlugs()`

---

## 10. Variabiliteitsmatrix

| Element | VAST | VARIABEL |
|---------|------|----------|
| CSS custom properties (16 tokens) | ✅ | — |
| @theme inline mapping | ✅ | — |
| Prose styling regels | ✅ | — |
| Layout structuur (sidebar/header/main) | ✅ | — |
| Sidebar breedte (w-72) | ✅ | — |
| Sidebar header tekst | ✅ | — |
| Component Tailwind classes | ✅ | — |
| Component render structuur | ✅ | — |
| ExerciseCard status kleuren | ✅ | — |
| DifficultyStars (5 sterren, accent kleur) | ✅ | — |
| HintSystem visueel (violet-50, accent/30) | ✅ | — |
| SuccessChecklist visueel (success-light, green) | ✅ | — |
| EvaluationRubric niveau kleuren (blue/purple/amber) | ✅ | — |
| ToolTips tab structuur (claude-code/cursor) | ✅ | — |
| CodeBlock styling (#1e1b4b, #e0e7ff) | ✅ | — |
| ProgressBar (h-2, bg-primary, rounded-full) | ✅ | — |
| Voortgangspagina bar (h-3) | ✅ | — |
| Dashboard grid (gap-4, sm:2, lg:3) | ✅ | — |
| Oefening split (order ≤12 vs >12) | ✅ | — |
| Navigatie footer (border-t, mt-10, pt-6) | ✅ | — |
| Leerdoel box styling | ✅ | — |
| Module link pill styling | ✅ | — |
| Breadcrumb format | ✅ | — |
| localStorage key ("oefenapp-v3-progress") | ✅ | — |
| TypeScript interfaces | ✅ | — |
| MDX frontmatter schema | ✅ | — |
| Content bestandsstructuur | ✅ | — |
| Rubric niveaus (beginner/gevorderd/expert) | ✅ | — |
| Tool types (claude-code/cursor) | ✅ | — |
| Oefening titels en beschrijvingen | — | ✅ |
| MDX body tekst | — | ✅ |
| Hints inhoud (titels + content) | — | ✅ |
| Rubric criteria teksten | — | ✅ |
| Tooltip tips teksten | — | ✅ |
| Aantal oefeningen (15) | — | ✅ |
| Moeilijkheidsgraden per oefening | — | ✅ |
| Geschatte tijden per oefening | — | ✅ |
| Leerdoelen tekst | — | ✅ |
| Succescriteria tekst | — | ✅ |
| Module links per oefening | — | ✅ |
| Dagdeel-toewijzing per oefening | — | ✅ |
| Icon keuze per oefening | — | ✅ |
| Sidebar nav-labels | — | ✅ |
| Dashboard titels en beschrijving | — | ✅ |
| Theorie-link URL | — | ✅ |
| Metadata (title, description) | — | ✅ |

---

## 11. Validatieregels

Elke nieuwe versie MOET aan deze regels voldoen:

1. **globals.css bevat exact 16 CSS custom properties** met de gespecificeerde hex/rgba waarden
2. **@theme inline bevat exact 16 mappings** — één per CSS property
3. **Prose styling dekt alle 14 selectors** (h1, h2, h3, p, ul, ol, li, blockquote, code, pre, pre code, a, a:hover, strong)
4. **Body font-family is systeem-fonts** — geen Google Fonts of externe font imports
5. **Root layout volgt exact de sidebar/main split** — aside (hidden lg:flex, w-72) + main (p-4 md:p-8)
6. **Sidebar bevat ProgressBar in mt-auto footer** met border-t
7. **ExerciseCard heeft 3 exacte status-kleur mappings** (gray/violet/green)
8. **DifficultyStars toont exact 5 sterren** met fill-accent/text-accent of text-gray-300
9. **HintSystem gebruikt violet-50 achtergrond** en accent/30 border, met progressief onthullen
10. **SuccessChecklist triggert auto-complete** wanneer alle criteria gecheckt zijn
11. **EvaluationRubric heeft exact 3 niveaus** (beginner/gevorderd/expert) met vaste kleurmapping (blue/purple/amber)
12. **ToolTips heeft tab-interface** met claude-code (Terminal icon) en cursor (Code2 icon)
13. **CodeBlock gebruikt #1e1b4b achtergrond** met #e0e7ff tekstkleur
14. **ExerciseClient rendert componenten in vaste volgorde:** ToolTips → HintSystem → SuccessChecklist → EvaluationRubric
15. **Elke oefening heeft 4 bestanden:** index.mdx, hints.ts, rubric.ts, tooltips.ts
16. **MDX frontmatter bevat alle verplichte velden:** title, description, difficulty, estimatedTime, learningObjective, successCriteria, moduleLinks, icon, order
17. **lib/content.ts gebruikt statische imports** — geen dynamic import()
18. **localStorage key is exact** `"oefenapp-v3-progress"` met ProgressState structuur
19. **Dashboard splitst oefeningen op order:** ≤12 = training, >12 = bonus
20. **Alle pagina's met [slug] gebruiken generateStaticParams** voor SSG
21. **MDX wordt gerenderd in Server Component** — ExerciseClient is apart "use client"

---

## 12. Nieuwe Oefening Toevoegen

1. Maak `src/content/exercise-N/` met `index.mdx`, `hints.ts`, `rubric.ts`, `tooltips.ts`
2. Voeg imports toe aan `src/lib/content.ts` (hintsMap + rubricMap + tooltipsMap)
3. Voeg navigatie-item toe aan `Sidebar.tsx` navItems array (met juiste icon)
4. Voeg oefening toe aan `voortgang/page.tsx` exercises array (slug, title, dagdeel)
5. Voeg slug toe aan `EXERCISE_SLUGS` array in `lib/progress.ts`
6. Update `ProgressBar` total als het aantal oefeningen verandert
