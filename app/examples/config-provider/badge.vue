<template>
  <NConfigProvider :badge="{ glass: true }">
    <div class="flex flex-wrap items-center gap-3">
      <NBadge label="New" />
      <NBadge variant="soft" color="info" label="Beta" />
      <NBadge :glass="false" color="neutral" label="Own prop" />
    </div>
  </NConfigProvider>
</template>
