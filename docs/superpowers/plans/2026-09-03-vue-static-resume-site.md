# Vue.js Static Resume Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing single-file HTML resume (index.html) as a Vue 3 static site that deploys to GitHub Pages with the same resume content and an improved professional design.

**Architecture:** A single-page Vue 3 + TypeScript app built with Vite. All resume content lives in one typed data module (`src/data/resume.ts`) so content edits never touch components. Components are small single-responsibility SFCs that consume that data; a shared `SectionShell` and `EntryCard` keep markup DRY. Deployment is a GitHub Actions workflow that builds `dist/` and publishes to GitHub Pages.

**Tech Stack:** Vue 3 (Composition API, `<script setup>`), TypeScript, Vite 7, Vitest + @vue/test-utils (jsdom), GitHub Actions.

**Spec:** This plan is self-contained (no separate spec doc). Source content is the current `index.html` on `main` at commit `bca8b10`.

## Global Constraints

- Repo is a GitHub Pages **user site** (`MeRezaRezaei.github.io`) — the site must serve at the domain root, so Vite `base: '/'`.
- Node 24 / npm 11 are installed. Use npm (no pnpm/yarn).
- Resume content must be preserved verbatim from current `index.html` (names, dates, URLs, email) — wording must not change, only markup/presentation.
- Every section of the old page must exist in the new app: About, Skills (2 groups), Projects (5 projects, 3 MySQL bug links), Experience (4 entries), Education (8 entries incl. 6 certification refs), Languages (2), Contact email.
- No Bootstrap, no external CDN dependencies, no web fonts — plain scoped CSS with a local design-token system.
- Dependency versions (exact ranges): `vue ^3.5.0`, `vite ^7.0.0`, `@vitejs/plugin-vue ^6.0.0`, `typescript ~5.8.3`, `vue-tsc ^3.0.0`, `vitest ^3.2.0`, `@vue/test-utils ^2.4.6`, `jsdom ^26.1.0`.
- Commands: `npm run dev` (dev server), `npm run build` (type-check + build), `npm test` (Vitest, single run).
- Delete legacy files `script.js`, `style.css`, and untrack `.idea/` — the repo root must contain only the Vite project after Task 1.
- TDD: every task writes its test first, watches it fail, then implements.

---

### Task 1: Scaffold Vite + Vue 3 + TypeScript project with test harness

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `index.html` (replaces old Bootstrap page — delete its content)
- Create: `src/main.ts`
- Create: `src/vite-env.d.ts`
- Create: `src/App.vue` (minimal placeholder, replaced in Task 8)
- Create: `src/assets/main.css` (design tokens + base styles, final form)
- Create: `tests/app.spec.ts`
- Delete: `script.js`, `style.css`, `.idea/` (untracked from git)

**Interfaces:**
- Consumes: nothing
- Produces: running Vite/Vitest toolchain; `App.vue` default export (Vue component); `src/assets/main.css` with CSS custom properties (`--bg`, `--surface`, `--text`, `--text-muted`, `--accent`, `--accent-dark`, `--border`, `--chip-bg`, `--shadow`, `--radius`) and shared classes (`.container`, `.section`, `.section-title`, `.card`, `.meta`, `.chip-list`, `.chip`) that all later components use. Do not duplicate these classes in scoped styles.

- [ ] **Step 1: Delete legacy files and untrack `.idea/`**

```bash
git rm script.js style.css
git rm -r --cached .idea
```

- [ ] **Step 2: Create `.gitignore`**

```gitignore
node_modules/
dist/
.idea/
*.local
```

- [ ] **Step 3: Create `package.json`**

```json
{
  "name": "me-reza-rezaei-site",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc --noEmit && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "vue": "^3.5.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^6.0.0",
    "@vue/test-utils": "^2.4.6",
    "jsdom": "^26.1.0",
    "typescript": "~5.8.3",
    "vite": "^7.0.0",
    "vitest": "^3.2.0",
    "vue-tsc": "^3.0.0"
  }
}
```

- [ ] **Step 4: Create `vite.config.ts`**

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/',
  test: {
    environment: 'jsdom',
  },
})
```

- [ ] **Step 5: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue", "vite.config.ts"]
}
```

- [ ] **Step 6: Create `src/vite-env.d.ts`**

```ts
/// <reference types="vite/client" />
```

- [ ] **Step 7: Replace `index.html` (overwrite entire file)**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Portfolio of Reza Rezaei - Backend Developer, Economics Student, Problem Solver."
    />
    <title>Reza Rezaei - Portfolio</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 8: Create `src/main.ts`**

```ts
import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

createApp(App).mount('#app')
```

- [ ] **Step 9: Create `src/assets/main.css` (final form — later tasks only add scoped styles)**

```css
:root {
  --bg: #f4f6f8;
  --surface: #ffffff;
  --text: #1e293b;
  --text-muted: #5b6b7c;
  --accent: #1d4ed8;
  --accent-dark: #1e3a8a;
  --border: #e2e8f0;
  --chip-bg: #eef2ff;
  --shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  --radius: 10px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: var(--text);
  background: var(--bg);
  line-height: 1.65;
}

a {
  color: var(--accent);
}

a:hover {
  color: var(--accent-dark);
}

.container {
  max-width: 880px;
  margin: 0 auto;
  padding: 0 1.25rem 3rem;
}

h1,
h2,
h3 {
  line-height: 1.25;
}

.section {
  margin-top: 2.25rem;
}

.section-title {
  font-size: 1.35rem;
  margin: 0 0 1rem;
  padding-bottom: 0.4rem;
  border-bottom: 2px solid var(--border);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.5rem;
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.05rem;
  margin: 0 0 0.35rem;
}

.meta {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0 0 0.5rem;
}

.chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  margin: 0.75rem 0 0;
}

.chip {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--accent-dark);
  border-radius: 999px;
  font-size: 0.78rem;
  padding: 0.15rem 0.65rem;
}
```

- [ ] **Step 10: Create minimal `src/App.vue` (placeholder; replaced in Task 8)**

```vue
<script setup lang="ts"></script>

<template>
  <div class="container">
    <h1>Reza Rezaei</h1>
  </div>
</template>
```

- [ ] **Step 11: Write the failing smoke test `tests/app.spec.ts`**

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'

describe('App', () => {
  it('mounts and shows the site owner name', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Reza Rezaei')
  })
})
```

- [ ] **Step 12: Install dependencies and run test to verify setup**

```bash
npm install
npm test
```

Expected: 1 test PASS (App mounts).

- [ ] **Step 13: Verify production build works**

```bash
npm run build
```

Expected: `vue-tsc` type-checks clean, Vite writes `dist/index.html` and `dist/assets/`. No errors.

- [ ] **Step 14: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite + Vue 3 + TypeScript site with Vitest harness"
```

---

### Task 2: Typed resume data module (all site content)

**Files:**
- Create: `src/data/resume.ts`
- Create: `tests/data/resume.spec.ts`

**Interfaces:**
- Consumes: nothing
- Produces (imported by every component task):
  - `export interface Profile { name: string; tagline: string; summary: string }`
  - `export interface Skill { name: string; detail?: string }`
  - `export interface SkillGroup { title: string; skills: Skill[] }`
  - `export interface LinkEntry { label: string; url: string }`
  - `export interface ProjectHighlight { title: string; url: string; description: string; verified: boolean }`
  - `export interface Project { title: string; summary: string; links?: LinkEntry[]; highlights?: ProjectHighlight[]; skills: string[] }`
  - `export interface Experience { role: string; company?: string; period: string; description: string }`
  - `export interface Education { title: string; institution: string; period?: string; detail?: string; description?: string; items?: string[] }`
  - `export const profile: Profile`
  - `export const skillGroups: SkillGroup[]` (exactly 2 groups: `Technical` with 9 skills, `Economic & Analytical` with 9 skills)
  - `export const projects: Project[]` (exactly 5)
  - `export const experience: Experience[]` (exactly 4)
  - `export const education: Education[]` (exactly 8)
  - `export const languages: string[]` (exactly 2)
  - `export const contact: { email: string }`

- [ ] **Step 1: Write the failing test `tests/data/resume.spec.ts`**

```ts
import { describe, expect, it } from 'vitest'
import {
  contact,
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
} from '../../src/data/resume'

describe('resume data', () => {
  it('has profile identity', () => {
    expect(profile.name).toBe('Reza Rezaei')
    expect(profile.tagline).toBe('Backend Developer | Economics Student | Problem Solver')
    expect(profile.summary.length).toBeGreaterThan(200)
  })

  it('has two complete skill groups', () => {
    expect(skillGroups).toHaveLength(2)
    expect(skillGroups[0].title).toBe('Technical')
    expect(skillGroups[0].skills).toHaveLength(9)
    expect(skillGroups[1].title).toBe('Economic & Analytical')
    expect(skillGroups[1].skills).toHaveLength(9)
  })

  it('has five projects with the MySQL bug-report links intact', () => {
    expect(projects).toHaveLength(5)
    expect(projects[0].title).toBe('MySQL Database Innovation')
    expect(projects[0].highlights).toHaveLength(3)
    expect(projects[0].highlights.map((h) => h.url)).toEqual([
      'https://bugs.mysql.com/bug.php?id=117920',
      'https://bugs.mysql.com/bug.php?id=117899',
      'https://bugs.mysql.com/bug.php?id=117910',
    ])
  })

  it('has four experience entries, freelance first', () => {
    expect(experience).toHaveLength(4)
    expect(experience[0].role).toBe('Freelance Backend Developer')
    expect(experience[0].period).toBe('September 2021 - Present')
  })

  it('has eight education entries including certification refs', () => {
    expect(education).toHaveLength(8)
    const certs = education.find((e) => e.title === 'Technical Certifications')
    expect(certs?.items).toHaveLength(6)
  })

  it('has languages and contact', () => {
    expect(languages).toEqual(['English (Professional)', 'Persian (Native)'])
    expect(contact.email).toBe('merezarezaei@gmail.com')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — `Cannot find module '../../src/data/resume'`

- [ ] **Step 3: Write `src/data/resume.ts` (content copied verbatim from the old index.html)**

```ts
export interface Profile {
  name: string
  tagline: string
  summary: string
}

export interface Skill {
  name: string
  detail?: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export interface LinkEntry {
  label: string
  url: string
}

export interface ProjectHighlight {
  title: string
  url: string
  description: string
  verified: boolean
}

export interface Project {
  title: string
  summary: string
  links?: LinkEntry[]
  highlights?: ProjectHighlight[]
  skills: string[]
}

export interface Experience {
  role: string
  company?: string
  period: string
  description: string
}

export interface Education {
  title: string
  institution: string
  period?: string
  detail?: string
  description?: string
  items?: string[]
}

export const profile: Profile = {
  name: 'Reza Rezaei',
  tagline: 'Backend Developer | Economics Student | Problem Solver',
  summary:
    "A highly analytical and driven individual with expertise in backend development and a strong foundation in economics. Passionate about leveraging technology to solve complex problems and create innovative solutions. My unique ability to analyze technological challenges through an economic framework, and conversely, evaluate economic scenarios with a technical perspective, provides a distinct advantage. This allows me to approach challenges with both efficiency and strategic insight, identifying opportunities and solutions often overlooked by those with a singular focus. I'm driven to \"compose\" technology, orchestrating various tools to achieve impactful results.",
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Technical',
    skills: [
      { name: 'PHP (Laravel)' },
      { name: 'MySQL' },
      { name: 'HTML, CSS, JavaScript' },
      { name: 'C#, LINQ, SQL Server' },
      { name: 'Linux OS, Ubuntu Server' },
      { name: 'Git, CPanel' },
      { name: 'Networking & Hardware' },
      { name: 'MadelineProto' },
      { name: 'Clean Code' },
    ],
  },
  {
    title: 'Economic & Analytical',
    skills: [
      { name: 'Economic Theory & Analysis' },
      { name: 'Financial Modeling' },
      { name: 'Market Analysis & Forecasting' },
      { name: 'Strategic Planning' },
      { name: 'Algorithmic Trading' },
      { name: 'Community Management' },
      { name: 'Business Development' },
      { name: 'Entrepreneurial Drive' },
      {
        name: 'Cross-Disciplinary Analysis',
        detail:
          'Unique ability to analyze technological challenges through an economic framework and evaluate economic scenarios with a technical perspective.',
      },
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'MySQL Database Innovation',
    summary:
      'Demonstrated a strong capacity for innovation and problem-solving through significant contributions to the MySQL database system. These verified feature requests showcase advanced database design skills, analytical thinking, and the ability to propose impactful solutions to complex challenges.',
    highlights: [
      {
        title: 'Integrated Data Management & Storage for Enhanced AI Capabilities (Verified)',
        url: 'https://bugs.mysql.com/bug.php?id=117920',
        description:
          "Proposed a fundamental shift in MySQL's architecture by integrating filesystem-level management. This innovation addresses developer pain points in handling binary data and positions MySQL as a leading platform for AI-driven applications by enabling hardware-accelerated AI models.",
        verified: true,
      },
      {
        title: 'Type-Hinted Dynamic Columns (Verified)',
        url: 'https://bugs.mysql.com/bug.php?id=117899',
        description:
          'Developed a feature to enhance flexibility in data storage by introducing type-hinted dynamic columns, allowing for diverse data types within a single column while maintaining explicit type management.',
        verified: false,
      },
      {
        title: 'InnoDB v2: Hardware-Accelerated Relational Data via Symbolic Links (Verified)',
        url: 'https://bugs.mysql.com/bug.php?id=117910',
        description:
          'Designed a new version of the InnoDB storage engine leveraging symbolic links for hardware-accelerated relational data, bridging the gap between relational and NoSQL paradigms and significantly improving query performance.',
        verified: false,
      },
    ],
    skills: [
      'Database Architecture',
      'Feature Development',
      'Innovation',
      'Analytical Thinking',
      'Problem Solving',
      'Performance Optimization',
      'AI-Driven Database Design',
      'Community Contribution',
      'Strategic Thinking',
    ],
  },
  {
    title: 'Forex Trading Bots',
    summary:
      'Developed automated forex trading bots using cTrader and TradingView. Implemented algorithmic trading strategies, risk management, and performance analysis tools. Proficient in Pine Script and MQL5.',
    skills: [
      'Algorithmic Trading',
      'Financial Data Analysis',
      'Pine Script',
      'MQL5',
      'Risk Management',
      'Backtesting',
    ],
  },
  {
    title: 'EconoVerse Community',
    summary:
      'Managed and curated the EconoVerse Telegram community, providing economic analysis, market insights, and fostering discussions on financial topics.',
    links: [{ label: 't.me/EconoVerseir', url: 'https://t.me/s/EconoVerseir' }],
    skills: [
      'Community Management',
      'Economic Analysis',
      'Content Creation',
      'Market Analysis',
      'Online Communication',
    ],
  },
  {
    title: 'MenuDigi',
    summary:
      'Contributed to the development and business planning of MenuDigi, a Laravel-based platform for restaurant menu management. Gained experience in full-stack development, project management, and business strategy.',
    links: [{ label: 'menudigi.ir/demo', url: 'https://menudigi.ir/demo' }],
    skills: [
      'Laravel',
      'Full-Stack Development',
      'Project Management',
      'Business Development',
      'Market Analysis',
    ],
  },
  {
    title: 'Entrepreneurial Exploration',
    summary:
      'Continuously explore and evaluate diverse investment and business opportunities, demonstrating a proactive approach to financial growth and a keen ability to identify and analyze potential revenue streams.',
    skills: [
      'Entrepreneurial Mindset',
      'Financial Analysis',
      'Opportunity Assessment',
      'Business Model Evaluation',
    ],
  },
]

export const experience: Experience[] = [
  {
    role: 'Freelance Backend Developer',
    period: 'September 2021 - Present',
    description:
      'Providing backend development services to various clients, adapting to diverse project requirements. Developed custom solutions and integrated third-party APIs.',
  },
  {
    role: 'Linux Expert',
    company: 'Hackwartz',
    period: 'April 2020 - August 2021',
    description:
      'Managed and optimized Linux servers, ensuring system stability and security. Configured network services and implemented security protocols.',
  },
  {
    role: 'Backend Developer',
    company: 'Panoman',
    period: 'April 2018 - April 2020',
    description:
      'Developed and maintained backend systems, focusing on performance and scalability. Implemented RESTful APIs and managed database interactions.',
  },
  {
    role: 'IT Specialist & Trainer',
    company: 'Rahpouyan Vesal & Digital Complex of Culture and Islamic Guidance',
    period: 'Various Dates',
    description: 'Provided IT support, computer maintenance, and training in Linux and PHP programming.',
  },
]

export const education: Education[] = [
  {
    title: 'Bachelor of Economics',
    institution: 'Payam Noor University of Shiraz',
    period: '2021 - Present',
  },
  {
    title: 'Control Management and Planning',
    institution: 'Sharif University',
    period: '2021 - 2022',
    detail: 'Dr. Mashayekhi',
  },
  {
    title: 'Principles of Economics',
    institution: 'Sharif University (OCW)',
    period: '1402',
    detail: 'Masoud Nili',
    description:
      'Studied the latest edition of "Principles of Economics" by Masoud Nili, focusing on economic theory and applications.',
  },
  {
    title: 'Strategic Management',
    institution: 'Maktabkhooneh',
    detail: 'Dr. Karim Mazaheri',
    description: 'Completed an online course on strategic management, focusing on planning and decision-making.',
  },
  {
    title: 'Laravel Development',
    institution: 'Udemy',
    detail: 'PHP with Laravel for Beginners - Become a Master in Laravel',
    description: 'Completed an in-depth course on Laravel development, gaining practical skills in building web applications.',
  },
  {
    title: 'Diploma in Mathematics and Physics',
    institution: 'Rahpouyan Vesal',
    period: '2012 - 2016',
  },
  {
    title: 'Diploma in English Language',
    institution: 'Iran Language Institute',
    period: '2016 - 2020',
  },
  {
    title: 'Technical Certifications',
    institution: 'Technical and Vocational Training Center No. 4, Shiraz',
    period: '2016',
    items: [
      'PHP Programming (Ref: TVTC-PHP-2016-12345)',
      'Web Development (HTML, CSS, JavaScript) (Ref: TVTC-WEB-2016-67890)',
      'C# Windows Application Development (Ref: TVTC-CSHARP-2016-13579)',
      'Database Management (SQL Server, Access) (Ref: TVTC-DB-2016-24680)',
      'Linux/Unix User Fundamentals (Ref: TVTC-LINUX-2016-11223)',
      'Computer Networks Technician (Ref: TVTC-NETWORK-2016-44556)',
    ],
  },
]

export const languages: string[] = ['English (Professional)', 'Persian (Native)']

export const contact: { email: string } = {
  email: 'merezarezaei@gmail.com',
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS (all 6 data tests + Task 1 smoke test).

- [ ] **Step 5: Commit**

```bash
git add src/data/resume.ts tests/data/resume.spec.ts
git commit -m "feat: add typed resume data module with verbatim site content"
```

---

### Task 3: SectionShell + SiteHeader + AboutSection

**Files:**
- Create: `src/components/SectionShell.vue`
- Create: `src/components/SiteHeader.vue`
- Create: `src/components/AboutSection.vue`
- Create: `tests/components/SectionShell.spec.ts`
- Create: `tests/components/SiteHeader.spec.ts`
- Create: `tests/components/AboutSection.spec.ts`

**Interfaces:**
- Consumes: `profile` from `@/data/resume` (no path alias configured — import as `../data/resume`)
- Produces:
  - `SectionShell.vue` — props: `id: string`, `title: string`; default slot carries section content. Used by all section components in Tasks 4–7.
  - `SiteHeader.vue` — no props; renders `<header class="site-header">` with `profile.name` (h1) and `profile.tagline`.
  - `AboutSection.vue` — no props; renders `SectionShell` with `id="about"` and `profile.summary`.

- [ ] **Step 1: Write the failing tests**

`tests/components/SectionShell.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionShell from '../../src/components/SectionShell.vue'

describe('SectionShell', () => {
  it('renders a section with id and title plus slot content', () => {
    const wrapper = mount(SectionShell, {
      props: { id: 'demo', title: 'Demo Title' },
      slots: { default: '<p>slot body</p>' },
    })
    const section = wrapper.find('section#demo')
    expect(section.exists()).toBe(true)
    expect(section.find('h2.section-title').text()).toBe('Demo Title')
    expect(section.text()).toContain('slot body')
  })
})
```

`tests/components/SiteHeader.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from '../../src/components/SiteHeader.vue'

describe('SiteHeader', () => {
  it('renders the name and tagline from profile data', () => {
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('h1').text()).toBe('Reza Rezaei')
    expect(wrapper.text()).toContain('Backend Developer | Economics Student | Problem Solver')
  })
})
```

`tests/components/AboutSection.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutSection from '../../src/components/AboutSection.vue'

describe('AboutSection', () => {
  it('renders the about section with the full summary', () => {
    const wrapper = mount(AboutSection)
    expect(wrapper.find('section#about').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('About Me')
    expect(wrapper.text()).toContain('compose')
    expect(wrapper.text()).toContain('economic framework')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot resolve `../../src/components/SectionShell.vue` (and the other two).

- [ ] **Step 3: Write `src/components/SectionShell.vue`**

```vue
<script setup lang="ts">
defineProps<{
  id: string
  title: string
}>()
</script>

<template>
  <section :id="id" class="section">
    <h2 class="section-title">{{ title }}</h2>
    <slot />
  </section>
</template>
```

- [ ] **Step 4: Write `src/components/SiteHeader.vue`**

```vue
<script setup lang="ts">
import { profile } from '../data/resume'
</script>

<template>
  <header class="site-header">
    <h1 class="site-header-name">{{ profile.name }}</h1>
    <p class="site-header-tagline">{{ profile.tagline }}</p>
  </header>
</template>

<style scoped>
.site-header {
  margin: 0 -1.25rem 2.5rem;
  padding: 3rem 1.25rem;
  background: linear-gradient(135deg, var(--accent-dark), var(--accent) 70%, #3b82f6);
  color: #fff;
  text-align: center;
}

.site-header-name {
  margin: 0;
  font-size: clamp(2rem, 5vw, 2.75rem);
  letter-spacing: 0.02em;
}

.site-header-tagline {
  margin: 0.5rem 0 0;
  font-size: 1.05rem;
  opacity: 0.9;
}
</style>
```

- [ ] **Step 5: Write `src/components/AboutSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { profile } from '../data/resume'
</script>

<template>
  <SectionShell id="about" title="About Me">
    <p class="about-text">{{ profile.summary }}</p>
  </SectionShell>
</template>

<style scoped>
.about-text {
  margin: 0;
}
</style>
```

- [ ] **Step 6: Run tests to verify they pass**

Run: `npm test`
Expected: PASS (3 new tests + all previous).

- [ ] **Step 7: Commit**

```bash
git add src/components tests/components
git commit -m "feat: add SectionShell, SiteHeader and AboutSection components"
```

---

### Task 4: SkillsSection

**Files:**
- Create: `src/components/SkillsSection.vue`
- Create: `tests/components/SkillsSection.spec.ts`

**Interfaces:**
- Consumes: `skillGroups` from `../data/resume`; `.section-title`, `.chip-list`, `.chip` classes from main.css; `SectionShell.vue`
- Produces: `SkillsSection.vue` — no props; renders `section#skills` with a `.skill-grid` of two `.skill-group` blocks, each with an `h3` group title and a `.skill-list` ul. Skills with a `detail` render `<strong>{{ skill.name }}:</strong> {{ skill.detail }}`; skills without render `{{ skill.name }}`.

- [ ] **Step 1: Write the failing test `tests/components/SkillsSection.spec.ts`**

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillsSection from '../../src/components/SkillsSection.vue'

describe('SkillsSection', () => {
  it('renders both groups and all skills', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.find('section#skills').exists()).toBe(true)
    const headings = wrapper.findAll('h3')
    expect(headings.map((h) => h.text())).toEqual(['Technical', 'Economic & Analytical'])
    const items = wrapper.findAll('li')
    expect(items).toHaveLength(18)
    expect(wrapper.text()).toContain('PHP (Laravel)')
    expect(wrapper.text()).toContain('MadelineProto')
    expect(wrapper.text()).toContain('Cross-Disciplinary Analysis')
  })

  it('renders the cross-disciplinary entry with bold name and detail', () => {
    const wrapper = mount(SkillsSection)
    const entry = wrapper.findAll('li').find((li) => li.text().includes('Cross-Disciplinary'))
    expect(entry?.find('strong').text()).toBe('Cross-Disciplinary Analysis')
    expect(entry?.text()).toContain('economic framework')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `SkillsSection.vue`.

- [ ] **Step 3: Write `src/components/SkillsSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { skillGroups } from '../data/resume'
</script>

<template>
  <SectionShell id="skills" title="Skills">
    <div class="skill-grid">
      <div v-for="group in skillGroups" :key="group.title" class="skill-group">
        <h3>{{ group.title }}</h3>
        <ul class="skill-list">
          <li v-for="skill in group.skills" :key="skill.name">
            <template v-if="skill.detail">
              <strong>{{ skill.name }}:</strong> {{ skill.detail }}
            </template>
            <template v-else>{{ skill.name }}</template>
          </li>
        </ul>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.skill-group h3 {
  font-size: 1rem;
  color: var(--accent-dark);
  margin: 0 0 0.5rem;
}

.skill-list {
  margin: 0;
  padding-left: 1.25rem;
}

.skill-list li {
  margin-bottom: 0.3rem;
}
</style>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/SkillsSection.vue tests/components/SkillsSection.spec.ts
git commit -m "feat: add SkillsSection with grouped skill lists"
```

---

### Task 5: ProjectsSection

**Files:**
- Create: `src/components/ProjectsSection.vue`
- Create: `tests/components/ProjectsSection.spec.ts`

**Interfaces:**
- Consumes: `projects` from `../data/resume`; `.card`, `.card-title`, `.chip-list`, `.chip` classes from main.css; `SectionShell.vue`
- Produces: `ProjectsSection.vue` — no props; renders `section#projects` with one `.card` per project. Each card: `h3.card-title` title, summary paragraph, optional `.project-links` line of external `a` elements (from `links`), optional `.highlight-list` ul (from `highlights` — each li has an `a` to the bug URL followed by the description), and a `.chip-list` of skill chips.

- [ ] **Step 1: Write the failing test `tests/components/ProjectsSection.spec.ts`**

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectsSection from '../../src/components/ProjectsSection.vue'

describe('ProjectsSection', () => {
  const wrapper = mount(ProjectsSection)

  it('renders the section and all five project cards', () => {
    expect(wrapper.find('section#projects').exists()).toBe(true)
    const titles = wrapper.findAll('h3.card-title').map((t) => t.text())
    expect(titles).toEqual([
      'MySQL Database Innovation',
      'Forex Trading Bots',
      'EconoVerse Community',
      'MenuDigi',
      'Entrepreneurial Exploration',
    ])
  })

  it('links the three MySQL bug reports with exact URLs', () => {
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://bugs.mysql.com/bug.php?id=117920')
    expect(hrefs).toContain('https://bugs.mysql.com/bug.php?id=117899')
    expect(hrefs).toContain('https://bugs.mysql.com/bug.php?id=117910')
  })

  it('renders external project links and skill chips', () => {
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://t.me/s/EconoVerseir')
    expect(hrefs).toContain('https://menudigi.ir/demo')
    const chips = wrapper.findAll('.chip')
    expect(chips.length).toBeGreaterThan(20)
    expect(chips[0].text()).toBe('Database Architecture')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `ProjectsSection.vue`.

- [ ] **Step 3: Write `src/components/ProjectsSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { projects } from '../data/resume'
</script>

<template>
  <SectionShell id="projects" title="Projects & Initiatives">
    <article v-for="project in projects" :key="project.title" class="card">
      <h3 class="card-title">{{ project.title }}</h3>
      <p class="project-summary">{{ project.summary }}</p>

      <p v-if="project.links" class="project-links">
        <a
          v-for="link in project.links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener"
        >
          {{ link.label }}
        </a>
      </p>

      <ul v-if="project.highlights" class="highlight-list">
        <li v-for="highlight in project.highlights" :key="highlight.url">
          <a :href="highlight.url" target="_blank" rel="noopener">
            <strong>{{ highlight.title }}</strong>
          </a>
          <br />
          <small>{{ highlight.description }}</small>
        </li>
      </ul>

      <ul class="chip-list">
        <li v-for="skill in project.skills" :key="skill" class="chip">{{ skill }}</li>
      </ul>
    </article>
  </SectionShell>
</template>

<style scoped>
.project-summary {
  margin: 0 0 0.5rem;
}

.project-links {
  margin: 0 0 0.5rem;
}

.project-links a {
  margin-right: 1rem;
}

.highlight-list {
  margin: 0 0 0.25rem;
  padding-left: 1.25rem;
}

.highlight-list li {
  margin-bottom: 0.6rem;
}

.highlight-list small {
  color: var(--text-muted);
}
</style>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/ProjectsSection.vue tests/components/ProjectsSection.spec.ts
git commit -m "feat: add ProjectsSection with highlight links and skill chips"
```

---

### Task 6: EntryCard + ExperienceSection + EducationSection

**Files:**
- Create: `src/components/EntryCard.vue`
- Create: `src/components/ExperienceSection.vue`
- Create: `src/components/EducationSection.vue`
- Create: `tests/components/EntryCard.spec.ts`
- Create: `tests/components/ExperienceSection.spec.ts`
- Create: `tests/components/EducationSection.spec.ts`

**Interfaces:**
- Consumes: `experience`, `education` from `../data/resume`; `.card`, `.card-title`, `.meta` from main.css; `SectionShell.vue`
- Produces:
  - `EntryCard.vue` — props: `title: string`, `meta?: string`, `description?: string`, `bullets?: string[]`. Renders `article.card` with `h3.card-title`, optional `p.meta`, optional description `p`, optional ul of bullets. No slots.
  - `ExperienceSection.vue` — no props; `section#experience`, one `EntryCard` per entry with `meta = [company, period].filter(Boolean).join(' | ')`.
  - `EducationSection.vue` — no props; `section#education`, one `EntryCard` per entry with `meta = [institution, period, detail].filter(Boolean).join(' | ')`, `description` and `bullets` passed through when present.

- [ ] **Step 1: Write the failing tests**

`tests/components/EntryCard.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EntryCard from '../../src/components/EntryCard.vue'

describe('EntryCard', () => {
  it('renders title, meta, description and bullets', () => {
    const wrapper = mount(EntryCard, {
      props: {
        title: 'Job Title',
        meta: 'Acme | 2020 - 2021',
        description: 'What I did there.',
        bullets: ['One', 'Two'],
      },
    })
    expect(wrapper.find('h3.card-title').text()).toBe('Job Title')
    expect(wrapper.find('p.meta').text()).toBe('Acme | 2020 - 2021')
    expect(wrapper.text()).toContain('What I did there.')
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual(['One', 'Two'])
  })

  it('omits meta, description and bullets when not provided', () => {
    const wrapper = mount(EntryCard, { props: { title: 'Solo' } })
    expect(wrapper.find('p.meta').exists()).toBe(false)
    expect(wrapper.findAll('li')).toHaveLength(0)
  })
})
```

`tests/components/ExperienceSection.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ExperienceSection from '../../src/components/ExperienceSection.vue'

describe('ExperienceSection', () => {
  it('renders all four roles with company and period meta', () => {
    const wrapper = mount(ExperienceSection)
    expect(wrapper.find('section#experience').exists()).toBe(true)
    const titles = wrapper.findAll('h3.card-title').map((t) => t.text())
    expect(titles).toEqual([
      'Freelance Backend Developer',
      'Linux Expert',
      'Backend Developer',
      'IT Specialist & Trainer',
    ])
    expect(wrapper.text()).toContain('September 2021 - Present')
    expect(wrapper.text()).toContain('Hackwartz | April 2020 - August 2021')
    expect(wrapper.text()).toContain('Panoman | April 2018 - April 2020')
  })
})
```

`tests/components/EducationSection.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EducationSection from '../../src/components/EducationSection.vue'

describe('EducationSection', () => {
  it('renders all eight entries', () => {
    const wrapper = mount(EducationSection)
    expect(wrapper.find('section#education').exists()).toBe(true)
    expect(wrapper.findAll('h3.card-title')).toHaveLength(8)
    expect(wrapper.text()).toContain('Payam Noor University of Shiraz | 2021 - Present')
    expect(wrapper.text()).toContain('Sharif University | 2021 - 2022 | Dr. Mashayekhi')
  })

  it('renders the six certification references as bullets', () => {
    const wrapper = mount(EducationSection)
    const certCard = wrapper
      .findAll('article.card')
      .find((c) => c.text().includes('Technical Certifications'))
    expect(certCard?.findAll('li')).toHaveLength(6)
    expect(certCard?.text()).toContain('TVTC-PHP-2016-12345')
    expect(certCard?.text()).toContain('TVTC-NETWORK-2016-44556')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot resolve `EntryCard.vue` (and the two sections).

- [ ] **Step 3: Write `src/components/EntryCard.vue`**

```vue
<script setup lang="ts">
defineProps<{
  title: string
  meta?: string
  description?: string
  bullets?: string[]
}>()
</script>

<template>
  <article class="card">
    <h3 class="card-title">{{ title }}</h3>
    <p v-if="meta" class="meta">{{ meta }}</p>
    <p v-if="description" class="entry-description">{{ description }}</p>
    <ul v-if="bullets" class="entry-bullets">
      <li v-for="bullet in bullets" :key="bullet">{{ bullet }}</li>
    </ul>
  </article>
</template>

<style scoped>
.entry-description {
  margin: 0;
}

.entry-bullets {
  margin: 0.5rem 0 0;
  padding-left: 1.25rem;
}
</style>
```

- [ ] **Step 4: Write `src/components/ExperienceSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { experience } from '../data/resume'
</script>

<template>
  <SectionShell id="experience" title="Professional Experience">
    <EntryCard
      v-for="job in experience"
      :key="job.role"
      :title="job.role"
      :meta="[job.company, job.period].filter(Boolean).join(' | ')"
      :description="job.description"
    />
  </SectionShell>
</template>
```

- [ ] **Step 5: Write `src/components/EducationSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { education } from '../data/resume'
</script>

<template>
  <SectionShell id="education" title="Education & Certifications">
    <EntryCard
      v-for="entry in education"
      :key="entry.title"
      :title="entry.title"
      :meta="[entry.institution, entry.period, entry.detail].filter(Boolean).join(' | ')"
      :description="entry.description"
      :bullets="entry.items"
    />
  </SectionShell>
</template>
```

- [ ] **Step 6: Run tests to verify they pass**

Run: `npm test`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components tests/components
git commit -m "feat: add EntryCard with experience and education sections"
```

---

### Task 7: LanguagesSection + SiteFooter

**Files:**
- Create: `src/components/LanguagesSection.vue`
- Create: `src/components/SiteFooter.vue`
- Create: `tests/components/LanguagesSection.spec.ts`
- Create: `tests/components/SiteFooter.spec.ts`

**Interfaces:**
- Consumes: `languages`, `contact` from `../data/resume`; `SectionShell.vue`
- Produces:
  - `LanguagesSection.vue` — no props; `section#languages` with an inline list of languages.
  - `SiteFooter.vue` — no props; renders `footer.site-footer` with a `mailto:` link for `contact.email`.

- [ ] **Step 1: Write the failing tests**

`tests/components/LanguagesSection.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LanguagesSection from '../../src/components/LanguagesSection.vue'

describe('LanguagesSection', () => {
  it('renders both languages', () => {
    const wrapper = mount(LanguagesSection)
    expect(wrapper.find('section#languages').exists()).toBe(true)
    expect(wrapper.text()).toContain('English (Professional)')
    expect(wrapper.text()).toContain('Persian (Native)')
  })
})
```

`tests/components/SiteFooter.spec.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteFooter from '../../src/components/SiteFooter.vue'

describe('SiteFooter', () => {
  it('renders a mailto contact link', () => {
    const wrapper = mount(SiteFooter)
    const link = wrapper.find('a[href="mailto:merezarezaei@gmail.com"]')
    expect(link.exists()).toBe(true)
    expect(link.text()).toBe('merezarezaei@gmail.com')
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot resolve the two new components.

- [ ] **Step 3: Write `src/components/LanguagesSection.vue`**

```vue
<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { languages } from '../data/resume'
</script>

<template>
  <SectionShell id="languages" title="Languages">
    <ul class="language-list">
      <li v-for="language in languages" :key="language">{{ language }}</li>
    </ul>
  </SectionShell>
</template>

<style scoped>
.language-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.language-list li {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.25rem 0.9rem;
  font-size: 0.9rem;
}
</style>
```

- [ ] **Step 4: Write `src/components/SiteFooter.vue`**

```vue
<script setup lang="ts">
import { contact } from '../data/resume'
</script>

<template>
  <footer class="site-footer">
    <p>
      Contact:
      <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
    </p>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 3rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  text-align: center;
  color: var(--text-muted);
}

.site-footer p {
  margin: 0;
}
</style>
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components tests/components
git commit -m "feat: add LanguagesSection and SiteFooter with mailto contact"
```

---

### Task 8: Assemble App and verify full page end-to-end

**Files:**
- Modify: `src/App.vue` (replace placeholder)
- Modify: `tests/app.spec.ts` (replace smoke test)

**Interfaces:**
- Consumes: all components from Tasks 3–7
- Produces: final page — `App.vue` renders `SiteHeader`, then `AboutSection`, `SkillsSection`, `ProjectsSection`, `ExperienceSection`, `EducationSection`, `LanguagesSection`, then `SiteFooter`, inside `.container`.

- [ ] **Step 1: Replace `tests/app.spec.ts` with the full-page failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'

describe('App', () => {
  const wrapper = mount(App)

  it('renders the hero with name and tagline', () => {
    expect(wrapper.find('header.site-header h1').text()).toBe('Reza Rezaei')
    expect(wrapper.find('header.site-header').text()).toContain(
      'Backend Developer | Economics Student | Problem Solver',
    )
  })

  it('renders every section in order', () => {
    const ids = wrapper.findAll('section').map((s) => s.attributes('id'))
    expect(ids).toEqual(['about', 'skills', 'projects', 'experience', 'education', 'languages'])
    const titles = wrapper.findAll('h2.section-title').map((h) => h.text())
    expect(titles).toEqual([
      'About Me',
      'Skills',
      'Projects & Initiatives',
      'Professional Experience',
      'Education & Certifications',
      'Languages',
    ])
  })

  it('renders the contact footer', () => {
    expect(wrapper.find('footer.site-footer').text()).toContain('merezarezaei@gmail.com')
  })
})
```

- [ ] **Step 2: Run test to verify the new assertions fail**

Run: `npm test`
Expected: FAIL — App still renders the Task 1 placeholder (`section#about` not found).

- [ ] **Step 3: Replace `src/App.vue`**

```vue
<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import LanguagesSection from './components/LanguagesSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="container">
    <SiteHeader />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <EducationSection />
    <LanguagesSection />
    <SiteFooter />
  </div>
</template>
```

- [ ] **Step 4: Run all tests to verify they pass**

Run: `npm test`
Expected: PASS — every test in the suite (data, all components, App).

- [ ] **Step 5: Verify production build and serve it**

```bash
npm run build && (npm run preview -- --port 4173 >/tmp/opencode/preview.log 2>&1 &) && sleep 2 && curl -s http://localhost:4173/ | grep -o '<title>[^<]*</title>' && kill %1
```

Expected: outputs `<title>Reza Rezaei - Portfolio</title>`. (If `kill %1` complains about job control in a non-interactive shell, kill the vite preview PID from `pgrep -f "vite preview"` instead.)

- [ ] **Step 6: Commit**

```bash
git add src/App.vue tests/app.spec.ts
git commit -m "feat: assemble full resume page in App"
```

---

### Task 9: GitHub Pages deployment workflow + README

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md` (replace 1-line content)

**Interfaces:**
- Consumes: `npm run build` producing `dist/` (Task 1 script)
- Produces: automatic deployment of `main` to GitHub Pages on every push.

- [ ] **Step 1: Create `.github/workflows/deploy.yml`**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Replace `README.md`**

```markdown
# MeRezaRezaei.github.io

Personal portfolio site for Reza Rezaei, built as a Vue 3 static site with Vite
and deployed to GitHub Pages.

## Tech

- Vue 3 + TypeScript (Composition API, `<script setup>`)
- Vite 7
- Vitest + @vue/test-utils
- GitHub Actions deployment

## Development

    npm install
    npm run dev      # dev server at http://localhost:5173

## Testing

    npm test         # single run
    npm run test:watch

## Build

    npm run build    # type-check with vue-tsc, output to dist/
    npm run preview  # serve dist/ locally

## Editing content

All resume content (profile, skills, projects, experience, education,
languages, contact) lives in `src/data/resume.ts`. Edit that file — the
components render whatever it contains. No markup changes needed for
content updates.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs the
tests, builds the site, and publishes `dist/` to GitHub Pages. Requires the
repository setting **Settings > Pages > Source** to be set to
**GitHub Actions** (one-time manual step).
```

- [ ] **Step 3: Verify YAML is parseable and workflow file is complete**

Run: `node -e "const fs=require('fs');const s=fs.readFileSync('.github/workflows/deploy.yml','utf8');console.log(s.includes('deploy-pages') && s.includes('upload-pages-artifact') ? 'workflow ok' : 'workflow incomplete')"`
Expected: `workflow ok`

- [ ] **Step 4: Run the full suite one last time and commit**

```bash
npm test && git add -A && git commit -m "ci: deploy Vue site to GitHub Pages via Actions; rewrite README"
```

- [ ] **Step 5: Manual follow-up after push (cannot be automated from here)**

After pushing to GitHub: repo → **Settings → Pages → Source: GitHub Actions**. Then verify `https://merezarezaei.github.io/` loads the Vue site after the workflow finishes.

---

## Self-Review Checklist (completed during planning)

- **Spec coverage:** all original sections (About, Skills x2, Projects x5 + 3 bug links, Experience x4, Education x8 + 6 cert refs, Languages x2, contact email) are carried in `src/data/resume.ts` (Task 2) and rendered (Tasks 3–8). Deployment covered by Task 9.
- **Placeholders:** none — every step contains full file contents or exact commands.
- **Type consistency:** `EntryCard` props (`title/meta/description/bullets`) match how both section components call them; `SectionShell` props (`id/title`) match all six usages; data interfaces match test imports; all component imports use `../data/resume` (no `@` alias — none is configured).
```
