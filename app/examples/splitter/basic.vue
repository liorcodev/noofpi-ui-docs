<script setup lang="ts">
const size = ref(30);
</script>

<template>
  <div class="flex flex-col gap-3">
    <NSplitter
      v-model:size="size"
      :min="15"
      :max="70"
      class="h-48 rounded-lg border border-neutral-200 dark:border-neutral-800"
    >
      <template #start>
        <div class="p-4 text-sm">Sidebar</div>
      </template>
      <template #end>
        <div class="p-4 text-sm">
          Content. Drag the handle, or focus it and use the arrow keys. Double click resets it.
        </div>
      </template>
    </NSplitter>
    <span class="text-sm text-neutral-500">First pane: {{ Math.round(size) }}%</span>
  </div>
</template>
