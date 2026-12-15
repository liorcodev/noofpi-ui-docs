<script setup lang="ts">
const tags = ['Vue', 'Nuxt', 'Tailwind', 'TypeScript', 'Vite', 'Vitest', 'Bun', 'Prettier'];
</script>

<template>
  <div class="flex flex-col gap-6">
    <NFlex
      justify="between"
      align="center"
      class="rounded-md border border-neutral-200 p-3 dark:border-neutral-800"
    >
      <span class="text-sm font-medium">Team</span>
      <NButton label="Invite" size="sm" />
    </NFlex>

    <NFlex wrap :gap="2">
      <NBadge v-for="tag in tags" :key="tag" :label="tag" variant="subtle" />
    </NFlex>

    <NFlex direction="column" gap="12px" row-gap="1rem">
      <NInput placeholder="Name" />
      <NInput placeholder="Email" />
    </NFlex>
  </div>
</template>
