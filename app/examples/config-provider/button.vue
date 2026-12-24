<template>
  <NConfigProvider :button="{ glass: true, shape: 'pill' }">
    <div class="flex flex-wrap items-center gap-3">
      <NButton label="Save" />
      <NButton variant="soft" label="Preview" />
      <NButton :glass="false" shape="rounded" variant="outline" label="Cancel" />
    </div>
  </NConfigProvider>
</template>
