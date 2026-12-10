<template>
  <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
    <NLabel color="success">
      <template #leading>
        <span class="size-2 rounded-full bg-(--ui-success-500)" aria-hidden="true" />
      </template>
      Online
    </NLabel>
    <NLabel color="error">
      <template #leading>
        <span class="size-2 rounded-full bg-(--ui-error-500)" aria-hidden="true" />
      </template>
      Offline
    </NLabel>
    <NLabel>
      Version 1.14
      <template #trailing>
        <NBadge size="xs" label="new" pill />
      </template>
    </NLabel>
  </div>
</template>
