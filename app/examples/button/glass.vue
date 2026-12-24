<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <NButton glass label="Solid" />
      <NButton glass variant="soft" label="Soft" />
      <NButton glass variant="subtle" label="Subtle" />
      <NButton glass variant="outline" label="Outline" />
    </div>
    <div
      class="flex flex-wrap items-center gap-3 rounded-xl bg-linear-to-br from-violet-600 via-sky-500 to-amber-400 p-6"
    >
      <NButton glass label="Primary" />
      <NButton glass color="success" label="Success" />
      <NButton glass color="error" shape="pill" label="Error" />
      <NButton glass color="neutral" icon="i-lucide-settings" aria-label="Settings" />
    </div>
  </div>
</template>
