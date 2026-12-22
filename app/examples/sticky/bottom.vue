<template>
  <div class="h-64 overflow-auto rounded-xl border border-neutral-300 dark:border-neutral-700">
    <div class="space-y-3 p-4 text-sm text-neutral-600">
      <p v-for="n in 14" :key="n">Row {{ n }}.</p>
    </div>
    <NSticky
      :bottom="0"
      class="flex items-center justify-between border-t border-neutral-300 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-neutral-900"
    >
      <span class="text-sm">14 rows</span>
      <NButton label="Next" size="sm" variant="outline" />
    </NSticky>
  </div>
</template>
