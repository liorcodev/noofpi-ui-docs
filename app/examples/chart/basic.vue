<script setup lang="ts">
import type { ChartSeries } from 'noofpi-ui';

const data = [
  { month: 'Jan', visits: 1200, signups: 320 },
  { month: 'Feb', visits: 1650, signups: 410 },
  { month: 'Mar', visits: 1480, signups: 390 },
  { month: 'Apr', visits: 2100, signups: 620 },
  { month: 'May', visits: 2450, signups: 700 },
  { month: 'Jun', visits: 2300, signups: 810 }
];

const series: ChartSeries[] = [
  { key: 'visits', label: 'Visits' },
  { key: 'signups', label: 'Signups' }
];
</script>

<template>
  <NChart :data="data" x="month" :series="series" label="Visits and signups by month" />
</template>
