<script setup lang="ts">
const tool = ref('hammer');

const tools = [
  { label: 'Hammer', value: 'hammer', icon: 'i-lucide-hammer' },
  { label: 'Wrench', value: 'wrench', icon: 'i-lucide-wrench' },
  { label: 'Paintbrush', value: 'paintbrush', icon: 'i-lucide-paintbrush' },
  { label: 'Scissors', value: 'scissors', icon: 'i-lucide-scissors' },
  { label: 'Ruler', value: 'ruler', icon: 'i-lucide-ruler' }
];
</script>

<template>
  <div class="max-w-xs">
    <NCombobox v-model="tool" :items="tools" placeholder="Search tool" label="Tool" />
  </div>
</template>
