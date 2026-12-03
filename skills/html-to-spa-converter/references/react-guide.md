# React Conversion Guide (Vite + React Router)

## HTML to JSX Checklist

| HTML | JSX |
|------|-----|
| `class="..."` | `className="..."` |
| `for="..."` | `htmlFor="..."` |
| `tabindex="0"` | `tabIndex={0}` |
| `readonly`, `disabled`, `checked` | `readOnly`, `disabled`, `defaultChecked` (or controlled `checked` + `onChange`) |
| `value="..."` on `<input>`/`<select>` | `defaultValue="..."` (uncontrolled) or `value` + `onChange` |
| `style="color: red; font-size: 14px"` | `style={{ color: 'red', fontSize: '14px' }}` |
| `<!-- comment -->` | `{/* comment */}` |
| `<img ...>`, `<input ...>`, `<br>`, `<hr>` | Self-close: `<img ... />`, `<input ... />`, `<br />`, `<hr />` |
| SVG: `stroke-width`, `stroke-linecap`, `viewbox`, `xmlns:xlink` | `strokeWidth`, `strokeLinecap`, `viewBox`, `xmlnsXlink` |
| `onclick="fn()"` | `onClick={fn}` |

## Recommended Folder Structure

```text
src/
  components/
    layout/        # MainLayout, AuthLayout, Sidebar, Topbar, Footer
    common/        # StatCard, DataTable, Modal, PageTitle
  data/            # menuItems.ts, dashboardData.ts
  hooks/           # useTheme.ts, useBootstrapInit.ts
  pages/           # Dashboard/, Apps/, Auth/, UI/
  routes/          # AppRoutes.tsx
  App.tsx
  main.tsx
```

## Safe Third-Party Plugin Pattern

```tsx
import { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';

export function RevenueChart({ options }: { options: ApexCharts.ApexOptions }) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = new ApexCharts(chartRef.current, options);
    chart.render();
    return () => {
      chart.destroy();
    };
  }, [options]);

  return <div ref={chartRef} />;
}
```
