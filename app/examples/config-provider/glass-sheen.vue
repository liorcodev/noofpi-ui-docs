<template>
  <NConfigProvider :glass="{ sheen: false }">
    <div class="flex flex-wrap items-center gap-3">
      <NButton glass label="Save" />
      <NButton glass variant="soft" label="Preview" />
      <NBadge glass as="button" type="button" label="Filter" />
    </div>
  </NConfigProvider>
</template>
