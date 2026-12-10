<script setup lang="ts">
const colors = ['neutral', 'primary', 'secondary', 'success', 'info', 'warning', 'error'] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
    <NLabel v-for="color in colors" :key="color" :color="color" :label="color" />
  </div>
</template>
