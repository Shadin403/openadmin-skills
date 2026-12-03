---
name: html-to-spa-converter
description: >-
  Use when converting a static HTML, CSS, and JS website or multi-page template
  into a full React or Vue single-page application.
metadata:
  category: pattern
  triggers: html to react, html to vue, convert website, spa migration, template conversion
---

# HTML to React / Vue SPA Converter

Systematic workflow for converting any static multi-page HTML/CSS/JS website or admin template into a clean, working **React** or **Vue 3** application.

## When to Use

- Converting a multi-page HTML template (such as [OpenAdmin](https://github.com/Shadin403/openadmin) — [Live Preview](https://shadin403.github.io/openadmin/)) into React or Vue
- Migrating legacy static HTML + jQuery/vanilla JS pages to a component-based SPA
- Rebuilding an existing HTML site while preserving its exact layout, styling, and interactive plugins

## Pre-Flight: Ask Target Stack & Conversion Mode

Before writing any code, **always ask the user** to confirm:
1. **Framework**: React (Vite + React Router) or Vue 3 (Vite + Vue Router)
2. **Language**: TypeScript or JavaScript
3. **Conversion Mode**:
   - **Mode A — Full Copy-to-Copy (All Pages)**: Convert **every single `.html` page** in the source template 1:1 with exact layout, UI blocks, and styling.
   - **Mode B — Project-Logic Tailored**: Ask the user about their **project domain and business logic** (e.g., E-Commerce, CRM, Inventory, SaaS, School/Hospital), inspect the HTML template, and **only convert the pages and components needed for that project**—skipping unrelated demo pages while adapting sidebar menus and routes to fit their app.

## Completeness & Asset Fidelity Rules

- **No Partial or Stub Pages**: Every page in the chosen scope (all pages in Mode A, or all selected pages in Mode B) must be converted completely—never leave `TODO` placeholders or empty screens.
- **Every Image, Icon, Font & Media Asset**: Copy all `assets/images/**`, `assets/fonts/**`, SVGs, favicons, JSON files, and CSS `url(...)` resources into `public/assets/` (or `src/assets/`). Normalize all relative paths (`assets/...`, `./assets/...`, `../assets/...`) to `/assets/...`.
- **Resolve Missing or External Images**: If any `<img>` points to a missing local file or broken external URL, resolve/download it locally or create a clean local SVG/image asset so every image renders with zero 404s.

## 5-Phase Conversion Workflow

### Phase 1: Inventory & Route Mapping

1. List all `.html` files and group them by layout shell:
   - **App/Dashboard Layout** (sidebar + topbar + footer)
   - **Auth/Minimal Layout** (login, register, 404, maintenance)
   - **Landing Layout** (public marketing pages)
2. Identify shared partials repeated across HTML files (`<header>`, `<aside>`, `<nav>`, `<footer>`, theme customizer).
3. Map every `.html` file to a clean SPA route (e.g., `index.html` -> `/`, `apps-chat.html` -> `/apps/chat`, `auth-signin-basic.html` -> `/auth/signin`).
4. Catalog all CSS/JS dependencies in `assets/` and inline `<script>` tags (e.g., Bootstrap, ApexCharts, DataTables, Swiper, SimpleBar, Flatpickr).

### Phase 2: Scaffold & Asset Setup

1. Create the Vite project (`npm create vite@latest`) with `react-router-dom` (React) or `vue-router` (Vue).
2. Copy static `assets/` into `public/assets/` (for global vendor CSS/fonts/images referenced by absolute `/assets/...` paths) or `src/assets/` (for bundled imports).
3. Preserve CSS cascade order in `index.html` or `main.tsx` / `main.ts`:
   - Vendor CSS (Bootstrap, icons, plugins) first
   - App/theme CSS second
   - Custom overrides last
4. Ensure all relative paths (`assets/...`, `./assets/...`, `../assets/...`) are normalized to `/assets/...` so nested routes (e.g. `/apps/chat`) never 404.

### Phase 3: Layout & Navigation Extraction

1. Build reusable layout wrappers (`MainLayout`, `AuthLayout`, `LandingLayout`) with a router outlet (`<Outlet />` in React, `<RouterView />` in Vue).
2. Extract `Sidebar`, `Topbar`, `Footer`, and **`ThemeCustomizer` (the floating Settings Gear `.customizer-setting` + `#theme-settings-offcanvas` drawer)** into standalone components inside `MainLayout`.
3. **Do not omit or simplify the Settings Gear / Theme Customizer** — preserve 100% of its inner preview cards, radio options, sidebar images, and Reset button, wired to reactive state (`document.documentElement.setAttribute(...)`). See [references/theme-customizer-guide.md](references/theme-customizer-guide.md).
4. Replace all `<a href="some-page.html">` links with `<Link to="/some-page">` (React) or `<RouterLink to="/some-page">` (Vue).
5. Replace DOM-based active link highlighting and sidebar collapse scripts with reactive router state (`useLocation()` in React, `useRoute()` in Vue).
6. Convert theme/dark-mode/RTL toggles (`data-bs-theme`, `data-layout`, etc.) into a reactive store or context that syncs `document.documentElement` attributes.

### Phase 4: Page & Script Conversion

Follow the framework-specific conversion rules:
- For **React**: See [references/react-guide.md](references/react-guide.md)
- For **Vue 3**: See [references/vue-guide.md](references/vue-guide.md)

Core rules for both frameworks:
- **Never leave raw `<script>` tags inside page components** — move initialization logic into `useEffect` (React) or `onMounted` (Vue).
- **Always clean up** third-party plugin instances (charts, sliders, tooltips, event listeners) in `useEffect` cleanup / `onUnmounted` so route switching never duplicates widgets or leaks memory.
- **Extract repeated UI blocks** (stat cards, tables, modals, form groups) into reusable components with props instead of copy-pasting thousands of lines of HTML.
- **Extract hardcoded demo data** (table rows, chart series, menu items) into `src/data/*.ts` (or `.js`) files so components stay readable.

### Phase 5: Verification

1. Run `npm run build` and fix any TypeScript, JSX/template, or missing import errors.
2. Start the dev server and verify:
   - Root `/` and nested routes (e.g. `/apps/chat`, `/auth/signin`) render without console errors
   - No 404s for fonts, icons, images, or CSS
   - Sidebar navigation, dropdowns, modals, tabs, and dark/light toggle work across route transitions
   - Charts and JS plugins render once and clean up cleanly when navigating away and back

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Keeping `assets/...` relative paths | Change to `/assets/...` in `public/` so nested routes resolve assets |
| Putting `<script>` tags in JSX/Vue templates | Move logic to `useEffect` / `onMounted` with cleanup |
| Copy-pasting entire 3,000-line HTML files | Extract `Sidebar`, `Topbar`, `Footer`, and `src/data/` first |
| Leaving `<a href="*.html">` links | Convert all internal links to `<Link>` / `<RouterLink>` |
| Forgetting to destroy chart/slider instances | Call `.destroy()` on unmount to prevent duplicate renders |
| Missing or broken Settings Gear / Theme Customizer | Extract `.customizer-setting` + `#theme-settings-offcanvas` into `ThemeCustomizer` with reactive `data-*` state (see `references/theme-customizer-guide.md`) |
