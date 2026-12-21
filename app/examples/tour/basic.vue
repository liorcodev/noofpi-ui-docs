<script setup lang="ts">
import type { TourStep } from 'noofpi-ui';

const open = ref(false);
const step = ref(0);

const steps: TourStep[] = [
  { title: 'Welcome', content: 'A step without a target is centered.' },
  {
    target: '#tour-demo-search',
    title: 'Search',
    content: 'Find anything from here.',
    placement: 'bottom'
  },
  {
    target: '#tour-demo-create',
    title: 'Create',
    content: 'Start a new project.',
    placement: 'bottom'
  }
];
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <div id="tour-demo-search" class="w-48">
      <NInput placeholder="Search" icon="i-lucide-search" />
    </div>
    <div id="tour-demo-create">
      <NButton icon="i-lucide-plus" label="New project" variant="soft" />
    </div>
    <NButton label="Start tour" variant="outline" @click="open = true" />
    <NTour v-model:open="open" v-model:step="step" :steps="steps" />
  </div>
</template>
