<div align="center">

# OpenAdmin Skills

**AI Agent Skills for Converting Multi-Page HTML Templates into React & Vue 3 SPAs**

[![Live Demo](https://img.shields.io/badge/Live_Preview-OpenAdmin-0AB39C?style=for-the-badge&logo=githubpages&logoColor=white)](https://shadin403.github.io/openadmin/)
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

Install for **all supported AI agents** at once, or pick your specific agent:

```bash
# Default (Antigravity: ~/.gemini/config/skills)
npx github:Shadin403/openadmin-skills

# Install for ALL supported global agents at once
npx github:Shadin403/openadmin-skills --all

# Or install using the universal Vercel skills CLI
npx skills add Shadin403/openadmin-skills
```

### Supported AI Coding Agents & Paths

| AI Agent | `npx` Flag | Global Path | Project-Local Path |
|---|---|---|---|
| **Antigravity** | `--antigravity` *(default)* | `~/.gemini/config/skills/` | `.agent/skills/` (`--local-agent`) |
| **Gemini CLI** | `--gemini` | `~/.gemini/skills/` | `.agents/skills/` (`--local`) |
| **Claude Code** | `--claude` | `~/.claude/skills/` | `.claude/skills/` (`--local-claude`) |
| **Cursor** | `--cursor` | `~/.cursor/skills/` | `.cursor/skills/` (`--local-cursor`) or `.agents/skills/` |
| **OpenAI Codex** | `--codex` | `~/.agents/skills/` | `.agents/skills/` (`--local`) |
| **OpenCode** | `--opencode` | `~/.config/opencode/skills/` | `.agents/skills/` (`--local`) |
| **Windsurf** | `--windsurf` | `~/.config/agents/skills/` | `.agents/skills/` (`--local`) |
| **Cline** | `--cline` | `~/.agents/skills/` | `.agents/skills/` (`--local`) |

#### Examples for Specific Agents

```bash
# Gemini CLI
npx github:Shadin403/openadmin-skills --gemini

# Claude Code
npx github:Shadin403/openadmin-skills --claude

# Cursor
npx github:Shadin403/openadmin-skills --cursor

# OpenAI Codex / Cline (Universal .agents/skills)
npx github:Shadin403/openadmin-skills --codex

# OpenCode / Windsurf
npx github:Shadin403/openadmin-skills --opencode
npx github:Shadin403/openadmin-skills --windsurf

# Project-local universal install (.agents/skills/)
npx github:Shadin403/openadmin-skills --local

# Custom directory
npx github:Shadin403/openadmin-skills --target ./my-skills-dir
```

#### Using `npx skills` (Vercel Agent Skills CLI)

```bash
# Install and select agents interactively
npx skills add Shadin403/openadmin-skills

# Or target specific agents directly
npx skills add Shadin403/openadmin-skills -a claude-code -a cursor -a gemini-cli -a codex -a opencode -a cline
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

- **[Shadin403/openadmin](https://github.com/Shadin403/openadmin)** — Responsive multi-page HTML admin & dashboard template ([Live Preview](https://shadin403.github.io/openadmin/)).
