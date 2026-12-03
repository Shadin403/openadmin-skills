<div align="center">

# OpenAdmin Skills

**AI Agent Skills for Converting Multi-Page HTML Templates into React & Vue 3 SPAs**

[![GitHub Repo](https://img.shields.io/badge/GitHub-Shadin403%2Fopenadmin--skills-181717?style=for-the-badge&logo=github)](https://github.com/Shadin403/openadmin-skills)
[![React](https://img.shields.io/badge/React_18%2B-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vue 3](https://img.shields.io/badge/Vue_3-35495E?style=for-the-badge&logo=vue.js&logoColor=4FC08D)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

</div>

---

## Overview

**OpenAdmin Skills** provides structured, agent-ready workflows that allow any developer and their AI coding assistant to cleanly convert static multi-page HTML/CSS/JS websites—such as **[OpenAdmin](https://github.com/Shadin403/openadmin)**—into maintainable **React** or **Vue 3** single-page applications.

Instead of naive copy-pasting that leaves broken relative asset paths, `<script>` tags in templates, and leaking chart instances, this skill enforces a disciplined **5-phase architecture**.

---

## Included Skills

| Skill | Path | Purpose |
|---|---|---|
| `html-to-spa-converter` | [`skills/html-to-spa-converter/SKILL.md`](skills/html-to-spa-converter/SKILL.md) | End-to-end 5-phase workflow for HTML-to-React/Vue migration |
| React Guide | [`skills/html-to-spa-converter/references/react-guide.md`](skills/html-to-spa-converter/references/react-guide.md) | HTML-to-JSX conversion rules, Vite folder layout, `useEffect` plugin cleanup |
| Vue 3 Guide | [`skills/html-to-spa-converter/references/vue-guide.md`](skills/html-to-spa-converter/references/vue-guide.md) | Vue 3 `<script setup>` SFC rules, `RouterLink`, `onMounted`/`onUnmounted` cleanup |

---

## 5-Phase Conversion Pipeline

| Phase | What the Agent Does |
|---|---|
| **1. Inventory & Route Mapping** | Scans `.html` files, groups them by layout shell (`MainLayout`, `AuthLayout`, `LandingLayout`), maps URLs to SPA routes, and catalogs vendor JS/CSS plugins. |
| **2. Scaffold & Asset Setup** | Initializes Vite + `react-router-dom` or `vue-router`, places static assets in `public/assets/`, normalizes relative paths to `/assets/...`, and preserves CSS cascade order. |
| **3. Layout & Navigation Extraction** | Extracts `Sidebar`, `Topbar`, `Footer`, and `ThemeCustomizer`, replacing `<a href="*.html">` with `<Link>` / `<RouterLink>` and DOM toggles with reactive state. |
| **4. Page & Plugin Conversion** | Converts markup to JSX or Vue SFCs, extracts demo data into `src/data/`, and wraps ApexCharts/Swiper/DataTables in lifecycle-safe hooks with `.destroy()` cleanup. |
| **5. Verification & Polish** | Runs `npm run build`, checks nested routes for asset 404s, verifies interactive components, and ensures zero memory leaks across route transitions. |

---

## Installation

### Quick Install via `npx` (Recommended)

Install globally into your Antigravity / Gemini skills directory with a single command:

```bash
npx github:Shadin403/openadmin-skills
```

Or choose a specific target:

```bash
# Install into current project (.agent/skills/)
npx github:Shadin403/openadmin-skills --local

# Install for Claude Code (~/.claude/skills/)
npx github:Shadin403/openadmin-skills --claude

# Install using the standard skills CLI
npx skills add Shadin403/openadmin-skills
```

### Manual Install

**Windows (PowerShell):**
```powershell
git clone https://github.com/Shadin403/openadmin-skills.git
Copy-Item -Recurse -Force ".\openadmin-skills\skills\html-to-spa-converter" "$env:USERPROFILE\.gemini\config\skills\html-to-spa-converter"
```

**macOS / Linux:**
```bash
git clone https://github.com/Shadin403/openadmin-skills.git
mkdir -p ~/.gemini/config/skills
cp -r openadmin-skills/skills/html-to-spa-converter ~/.gemini/config/skills/
```

### Option 2: Project-Local Install

Place the skill inside any project's `.agent/skills/` directory so teammates and agents pick it up automatically:

```bash
mkdir -p .agent/skills
cp -r openadmin-skills/skills/html-to-spa-converter .agent/skills/
```

---

## Usage Examples

Once installed, open your HTML template project (for example, [OpenAdmin](https://github.com/Shadin403/openadmin)) and prompt your AI agent:

- **Convert to React (TypeScript):**
  > *"Use the `html-to-spa-converter` skill to convert this entire HTML template into a React + TypeScript + Vite SPA with React Router."*
- **Convert to Vue 3:**
  > *"Use the `html-to-spa-converter` skill to convert this website into a Vue 3 + Vite + Vue Router application."*
- **Convert specific sections first:**
  > *"Use `html-to-spa-converter` to scaffold the MainLayout, AuthLayout, and convert the Dashboard + Auth pages into React."*

---

## Related Repository

- **[Shadin403/openadmin](https://github.com/Shadin403/openadmin)** — Responsive multi-page HTML admin & dashboard template.
