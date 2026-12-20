<script setup lang="ts">
const open = ref(false);
const loading = ref(false);

const ban = () => {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
    open.value = false;
  }, 2000);
};
</script>

<template>
  <NConfirm
    v-model:open="open"
    title="Ban user?"
    description="The confirm button spins for two seconds, then the dialog closes."
    confirm-label="Ban"
    color="warning"
    :loading="loading"
    :close-on-confirm="false"
    @confirm="ban"
  >
    <NButton label="Ban user" variant="outline" color="warning" />
  </NConfirm>
</template>
