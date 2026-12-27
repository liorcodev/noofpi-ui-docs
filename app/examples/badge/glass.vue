<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle'] as const;
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <NBadge
        v-for="variant in variants"
        :key="variant"
        glass
        :variant="variant"
        :label="variant"
      />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <NBadge glass as="a" href="https://vuejs.org" target="_blank" label="Link with sheen" />
      <NBadge glass :glass-shadow="false" label="No shadow" />
    </div>
  </div>
</template>
