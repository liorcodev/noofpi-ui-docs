<script setup lang="ts">
const size = ref(60);
</script>

<template>
  <NSplitter
    v-model:size="size"
    orientation="vertical"
    :default-size="60"
    class="h-72 rounded-lg border border-neutral-200 dark:border-neutral-800"
  >
    <template #start>
      <div class="p-4 text-sm">Editor</div>
    </template>
    <template #end>
      <div class="p-4 text-sm">Console</div>
    </template>
  </NSplitter>
</template>
