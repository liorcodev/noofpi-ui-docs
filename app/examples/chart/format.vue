<script setup lang="ts">
const data = [
  { date: '2026-01-01', profit: 4200 },
  { date: '2026-02-01', profit: -1800 },
  { date: '2026-03-01', profit: 2600 },
  { date: '2026-04-01', profit: null },
  { date: '2026-05-01', profit: 3900 },
  { date: '2026-06-01', profit: 5400 }
];

const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

const formatX = (value: unknown) => month.format(new Date(String(value)));
const formatY = (value: number) => money.format(value);
</script>

<template>
  <NChart
    :data="data"
    x="date"
    :series="[{ key: 'profit', label: 'Profit' }]"
    :format-x="formatX"
    :format-y="formatY"
    label="Profit by month"
  />
</template>
