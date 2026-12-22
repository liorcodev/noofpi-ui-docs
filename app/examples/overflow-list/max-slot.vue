<script setup lang="ts">
const tags = ['Vue', 'Nuxt', 'Tailwind', 'TypeScript', 'Vite', 'Bun', 'Prisma', 'Postgres'];
</script>

<template>
  <div class="flex flex-col gap-4">
    <NOverflowList :items="tags" :max="4">
      <template #item="{ item }">
        <NBadge :label="item" variant="outline" color="secondary" />
      </template>
    </NOverflowList>
    <NOverflowList :items="tags" :max="3">
      <template #item="{ item }">
        <NBadge :label="item" variant="soft" />
      </template>
      <template #overflow="{ count }">
        <NBadge :label="`${count} hidden`" color="neutral" />
      </template>
    </NOverflowList>
  </div>
</template>
