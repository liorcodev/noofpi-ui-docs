<script setup lang="ts">
const open = ref(false);
</script>

<template>
  <NButton label="Show error" color="error" variant="outline" @click="open = true" />

  <NNotice
    v-model:open="open"
    title="Payment failed"
    description="Your card was declined. You were not charged."
    icon="i-lucide-circle-x"
    icon-size="2.5rem"
    color="error"
    close
  />
</template>
