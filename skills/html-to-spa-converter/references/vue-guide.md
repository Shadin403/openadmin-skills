# Vue 3 Conversion Guide (Vite + Vue Router)

## HTML to Vue SFC Checklist

1. Wrap page markup inside `<template>...</template>` with `<script setup>` (or `<script setup lang="ts">`).
2. Replace `<a href="page.html">` with `<RouterLink to="/page">`.
3. Replace inline `onclick="fn()"` with `@click="fn"`.
4. Replace repeated static HTML list items/cards with `v-for="item in items" :key="item.id"`.
5. Bind dynamic classes with `:class="{ active: isActive }"` instead of manual DOM class toggling.
6. Keep global template CSS in `src/main.ts` and use `<style scoped>` only for component-specific overrides.

## Recommended Folder Structure

```text
src/
  components/
    layout/        # MainLayout.vue, AuthLayout.vue, Sidebar.vue, Topbar.vue, Footer.vue
    common/        # StatCard.vue, DataTable.vue, PageTitle.vue
  composables/     # useTheme.ts
  data/            # menuItems.ts, dashboardData.ts
  router/          # index.ts
  views/           # DashboardView.vue, Apps/, Auth/
  App.vue
  main.ts
```

## Safe Third-Party Plugin Pattern

```vue
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import ApexCharts from 'apexcharts';

const props = defineProps<{ options: ApexCharts.ApexOptions }>();
const chartEl = ref<HTMLElement | null>(null);
let chart: ApexCharts | null = null;

onMounted(() => {
  if (!chartEl.value) return;
  chart = new ApexCharts(chartEl.value, props.options);
  chart.render();
});

onUnmounted(() => {
  chart?.destroy();
  chart = null;
});
</script>

<template>
  <div ref="chartEl" />
</template>
```
