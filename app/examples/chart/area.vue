<script setup lang="ts">
import type { ChartSeries } from 'noofpi-ui';

const data = [
  { day: 'Mon', web: 320, mobile: 180 },
  { day: 'Tue', web: 410, mobile: 240 },
  { day: 'Wed', web: 380, mobile: 300 },
  { day: 'Thu', web: 520, mobile: 310 },
  { day: 'Fri', web: 490, mobile: 420 },
  { day: 'Sat', web: 260, mobile: 380 },
  { day: 'Sun', web: 210, mobile: 340 }
];

const series: ChartSeries[] = [
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' }
];
</script>

<template>
  <NChart
    type="area"
    :data="data"
    x="day"
    :series="series"
    stacked
    curve
    label="Sessions by platform"
  />
</template>
