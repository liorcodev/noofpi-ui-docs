<template>
  <div class="flex flex-wrap items-start gap-8">
    <NKeyValue label="Status">
      <template #value>
        <NBadge label="Active" color="success" variant="soft" />
      </template>
    </NKeyValue>
    <NKeyValue value="jane@example.com">
      <template #label>
        <span class="inline-flex items-center gap-1">
          <NIcon name="i-lucide-mail" />
          Email
        </span>
      </template>
    </NKeyValue>
  </div>
</template>
