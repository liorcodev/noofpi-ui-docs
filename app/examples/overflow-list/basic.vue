<script setup lang="ts">
const tags = [
  'Vue',
  'Nuxt',
  'Tailwind',
  'TypeScript',
  'Vite',
  'Bun',
  'Prisma',
  'Postgres',
  'Redis',
  'Docker'
];
</script>

<template>
  <div
    class="w-full min-w-40 max-w-full resize-x overflow-auto rounded-xl border border-neutral-300 p-3 dark:border-neutral-700"
  >
    <NOverflowList :items="tags">
      <template #item="{ item }">
        <NBadge :label="item" variant="soft" />
      </template>
    </NOverflowList>
  </div>
</template>
