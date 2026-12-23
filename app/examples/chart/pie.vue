<script setup lang="ts">
const data = [
  { source: 'Search', visits: 4200 },
  { source: 'Direct', visits: 2600 },
  { source: 'Social', visits: 1800 },
  { source: 'Email', visits: 900 }
];

const series = [{ key: 'visits', label: 'Visits' }];
</script>

<template>
  <div class="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
    <NChart type="donut" :data="data" x="source" :series="series" label="Visits by source">
      <template #center="{ total }">
        <strong class="text-2xl">{{ total.toLocaleString('en-US') }}</strong>
        <span>visits</span>
      </template>
    </NChart>
    <NChart type="pie" :data="data" x="source" :series="series" label="Visits by source" />
  </div>
</template>
