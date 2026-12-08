<template>
  <NSection
    align="start"
    title="Recent activity"
    description="Aligned to the start, with actions under the text and a footer."
  >
    <template #actions>
      <NButton label="Export" variant="outline" color="neutral" icon="i-lucide-download" />
      <NButton label="New entry" icon="i-lucide-plus" />
    </template>
    <NCard>
      <p class="text-sm text-neutral-500">The content of the section.</p>
    </NCard>
    <template #footer>
      <NButton label="View all" variant="link" trailing-icon="i-lucide-arrow-right" />
    </template>
  </NSection>
</template>
