<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const;
const variants = ['solid', 'soft', 'subtle', 'outline'] as const;
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="grid grid-cols-2 gap-3 px-4 sm:grid-cols-4">
      <template v-for="color in colors" :key="color">
        <NButton
          v-for="variant in variants"
          :key="variant"
          glass
          block
          :variant="variant"
          :color="color"
          :label="variant"
        />
      </template>
    </div>
    <div class="dark grid grid-cols-2 gap-3 rounded-xl bg-neutral-900 p-4 sm:grid-cols-4">
      <NButton v-for="color in colors" :key="color" glass block :color="color" label="dark" />
    </div>
  </div>
</template>
