<script setup lang="ts">
const open = ref(false);
</script>

<template>
  <NButton label="What's new" @click="open = true" />

  <NNotice
    v-model:open="open"
    title="New dashboard"
    description="Your projects and reports are now in one place."
    icon="i-lucide-sparkles"
    color="primary"
  >
    <template #actions="{ close }">
      <NButton label="Later" variant="outline" @click="close" />
      <NButton label="Got it" @click="close" />
    </template>
  </NNotice>
</template>
