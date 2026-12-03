# OpenAdmin Skills

Reusable AI agent skills for working with **OpenAdmin** and converting static HTML/CSS/JS templates into modern **React** or **Vue 3** single-page applications.

## Included Skills

- **`html-to-spa-converter`** (`skills/html-to-spa-converter/`) — 5-phase workflow and framework guides (`react-guide.md`, `vue-guide.md`) to convert any static HTML website or admin dashboard template into a clean React (Vite + React Router) or Vue 3 (Vite + Vue Router) app.

## Installation

Copy the skill folder into your agent's skills directory:

### Global (Antigravity / Gemini)
```powershell
Copy-Item -Recurse -Force ".\skills\html-to-spa-converter" "$env:USERPROFILE\.gemini\config\skills\html-to-spa-converter"
```

### Project-local
```bash
mkdir -p .agent/skills
cp -r skills/html-to-spa-converter .agent/skills/
```

## Usage

Ask your AI agent:

> "Use the `html-to-spa-converter` skill to convert this HTML website to React (or Vue)."

## Related Repository

- [OpenAdmin Dashboard Template](https://github.com/Shadin403/openadmin)
