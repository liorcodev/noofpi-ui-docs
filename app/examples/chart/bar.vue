<script setup lang="ts">
import type { ChartSeries } from 'noofpi-ui';

const data = [
  { quarter: 'Q1', free: 420, pro: 180 },
  { quarter: 'Q2', free: 510, pro: 260 },
  { quarter: 'Q3', free: 480, pro: 340 },
  { quarter: 'Q4', free: 620, pro: 450 }
];

const series: ChartSeries[] = [
  { key: 'free', label: 'Free', color: 'neutral' },
  { key: 'pro', label: 'Pro', color: 'primary' }
];
</script>

<template>
  <div class="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
    <NChart type="bar" :data="data" x="quarter" :series="series" label="Accounts by plan" />
    <NChart
      type="bar"
      :data="data"
      x="quarter"
      :series="series"
      stacked
      label="Accounts by plan, stacked"
    />
  </div>
</template>
