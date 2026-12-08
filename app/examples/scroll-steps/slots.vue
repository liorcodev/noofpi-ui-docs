<template>
  <NScrollSteps :steps="steps" side="start" :top="88">
    <template #step="{ step, index, active }">
      <NBadge :label="`Step ${index + 1}`" :color="active ? 'primary' : 'neutral'" />
      <h3 class="text-2xl font-semibold">{{ step.title }}</h3>
      <p>{{ step.description }}</p>
    </template>
    <template #visual="{ index }">
      <div
        class="grid size-full place-items-center text-6xl font-bold text-white transition-colors duration-500"
        :class="['bg-indigo-600', 'bg-emerald-600', 'bg-rose-600'][index]"
      >
        {{ index + 1 }}
      </div>
    </template>
  </NScrollSteps>
</template>

<script setup lang="ts">
const steps = [
  { title: 'Install', description: 'Add the package.' },
  { title: 'Use', description: 'Drop the components in.' },
  { title: 'Theme', description: 'Match your brand.' }
];
</script>
