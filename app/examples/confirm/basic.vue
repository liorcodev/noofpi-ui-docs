<script setup lang="ts">
const deleted = ref(false);
</script>

<template>
  <div class="flex items-center gap-4">
    <NConfirm
      title="Delete user?"
      description="This can't be undone."
      confirm-label="Delete"
      color="error"
      @confirm="deleted = true"
    >
      <NButton icon="i-lucide-trash" variant="ghost" color="error" aria-label="Delete user" />
    </NConfirm>
    <span class="text-sm text-neutral-500">{{ deleted ? 'Deleted' : 'Nothing deleted yet' }}</span>
  </div>
</template>
