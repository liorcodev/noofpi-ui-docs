<template>
  <div class="h-64 overflow-auto rounded-xl border border-neutral-300 dark:border-neutral-700">
    <NSticky
      class="flex items-center justify-between border-b border-neutral-300 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-neutral-900"
    >
      <strong class="text-sm">Toolbar</strong>
      <NButton label="Save" size="sm" />
    </NSticky>
    <div class="space-y-3 p-4 text-sm text-neutral-600">
      <p v-for="n in 14" :key="n">
        Row {{ n }}. The toolbar stays at the top while this box scrolls.
      </p>
    </div>
  </div>
</template>
