<script setup lang="ts">
const restricted = ref(true);
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NButton label="Save" icon="i-lucide-save" tooltip="Save your work" />
    <NButton
      icon="i-lucide-trash-2"
      variant="ghost"
      color="error"
      aria-label="Delete"
      :tooltip="{ text: 'Delete', placement: 'bottom', color: 'error' }"
    />
    <NButton
      label="Publish"
      :disabled="restricted"
      :tooltip="restricted ? 'Only admins can publish' : ''"
    />
    <NSwitch v-model="restricted" label="Restricted" />
  </div>
</template>
