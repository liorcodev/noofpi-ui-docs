<template>
  <NSection
    eyebrow="Features"
    title="Everything you need"
    description="Short text that explains what this part of the page is about."
    icon="i-lucide-sparkles"
  >
    <div class="grid gap-3 sm:grid-cols-3">
      <NCard v-for="n in 3" :key="n">
        <p class="font-medium">Feature {{ n }}</p>
        <p class="text-sm text-neutral-500">A short description.</p>
      </NCard>
    </div>
  </NSection>
</template>
