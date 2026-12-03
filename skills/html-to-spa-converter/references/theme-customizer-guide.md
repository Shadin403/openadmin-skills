# Theme Customizer & Settings Gear Widget Guide

Admin HTML templates (like **OpenAdmin**) include a floating **Settings Gear** widget (`.customizer-setting`) and an offcanvas **Theme Customizer** drawer (`#theme-settings-offcanvas`) near the bottom of `<body>`, outside `#layout-wrapper`.

Agents frequently miss this widget, strip its inner visual preview cards, or break its interactivity because `app.js` / `layout.js` DOM listeners do not work reliably across SPA renders. Follow these rules so it renders and works **1:1**.

## Mandatory Rules

1. **Always Include in `MainLayout`**:
   - Extract both `.customizer-setting` (floating spinning gear button) and `#theme-settings-offcanvas` (drawer) into a dedicated `ThemeCustomizer` component rendered inside `MainLayout`.
   - Do **not** omit `.customizer-setting` on desktop (`d-none d-md-block` or visible as in source) and do **not** drop `#theme-settings-offcanvas` because it sits outside `#layout-wrapper`.
2. **Preserve 100% of Inner Content 1:1**:
   - Keep every section and visual `card-radio` preview thumbnail exactly as in the source HTML:
     - Layout (`vertical`, `horizontal`, `twocolumn`, `semibox` if present)
     - Color Scheme (`light`, `dark`)
     - Layout Width (`fluid`, `boxed`)
     - Layout Position (`fixed`, `scrollable`)
     - Topbar Color (`light`, `dark`)
     - Sidebar Size (`lg`, `md`, `sm`, `sm-hover`)
     - Sidebar View (`default`, `detached`)
     - Sidebar Color (`light`, `dark`, `gradient*`)
     - Sidebar Images (`none`, `img-1`..`img-4` with `/assets/images/sidebar/...`)
     - Preloader (`enable`, `disable`)
     - Footer actions (`Reset` button)
3. **Never Rely on Legacy `app.js` / `layout.js` Listeners**:
   - Manage all `data-*` attributes via reactive state (`useTheme` hook in React / `useTheme` composable in Vue) that:
     1. Syncs every key to `document.documentElement.setAttribute(key, value)` on mount and on change.
     2. Persists settings in `localStorage` / `sessionStorage`.
     3. Implements the **Reset** button by restoring default `data-*` attributes and clearing stored overrides.
4. **Reliable Offcanvas Open/Close**:
   - Either control the offcanvas drawer with React/Vue state (`show` class + backdrop + `Escape` key) **or** use Bootstrap's `Offcanvas` JS API (`new bootstrap.Offcanvas(el)`), ensuring clicking the floating gear button always opens the drawer cleanly.

## Reactive Theme Hook Pattern (React Example)

```tsx
import { useEffect, useState } from 'react';

export interface ThemeSettings {
  'data-layout': 'vertical' | 'horizontal' | 'twocolumn';
  'data-bs-theme': 'light' | 'dark';
  'data-layout-width': 'fluid' | 'boxed';
  'data-layout-position': 'fixed' | 'scrollable';
  'data-topbar': 'light' | 'dark';
  'data-sidebar-size': 'lg' | 'md' | 'sm' | 'sm-hover';
  'data-layout-style': 'default' | 'detached';
  'data-sidebar': 'light' | 'dark' | 'gradient' | 'gradient-2' | 'gradient-3' | 'gradient-4';
  'data-sidebar-image': 'none' | 'img-1' | 'img-2' | 'img-3' | 'img-4';
  'data-preloader': 'enable' | 'disable';
}

export const DEFAULT_THEME: ThemeSettings = {
  'data-layout': 'vertical',
  'data-bs-theme': 'light',
  'data-layout-width': 'fluid',
  'data-layout-position': 'fixed',
  'data-topbar': 'light',
  'data-sidebar-size': 'lg',
  'data-layout-style': 'default',
  'data-sidebar': 'dark',
  'data-sidebar-image': 'none',
  'data-preloader': 'disable',
};

export function useThemeSettings() {
  const [settings, setSettings] = useState<ThemeSettings>(() => {
    const saved = localStorage.getItem('openadmin-theme');
    return saved ? { ...DEFAULT_THEME, ...JSON.parse(saved) } : DEFAULT_THEME;
  });

  useEffect(() => {
    Object.entries(settings).forEach(([attr, val]) => {
      document.documentElement.setAttribute(attr, val);
    });
    localStorage.setItem('openadmin-theme', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const resetTheme = () => {
    localStorage.removeItem('openadmin-theme');
    setSettings(DEFAULT_THEME);
  };

  return { settings, updateSetting, resetTheme };
}
```
