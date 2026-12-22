<script setup lang="ts">
const range = ref('week');

const ranges = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'A much longer month label' }
];
</script>

<template>
  <div class="flex flex-wrap items-start gap-6">
    <NToggleGroup v-model="range" :items="ranges" label="Range" />
    <NToggleGroup v-model="range" :items="ranges" equal label="Range, equal widths" />
    <NToggleGroup
      v-model="range"
      :items="ranges"
      equal
      orientation="vertical"
      label="Range, equal widths"
    />
  </div>
</template>
