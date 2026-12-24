<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const;
const variants = ['solid', 'soft', 'subtle', 'outline'] as const;
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-for="variant in variants" :key="variant" class="flex flex-wrap gap-3">
      <NButton
        v-for="color in colors"
        :key="color"
        glass
        :variant="variant"
        :color="color"
        :label="variant"
      />
    </div>
    <div class="dark flex flex-wrap gap-3 rounded-xl bg-neutral-900 p-4">
      <NButton v-for="color in colors" :key="color" glass :color="color" label="dark" />
    </div>
  </div>
</template>
