<script setup lang="ts">
const loading = ref(true);
</script>

<template>
  <div class="flex w-full flex-col items-start gap-4">
    <NButton size="sm" variant="outline" @click="loading = !loading">
      {{ loading ? 'Finish loading' : 'Load again' }}
    </NButton>
    <NChart
      type="bar"
      size="sm"
      :loading="loading"
      :data="[]"
      :series="[{ key: 'orders', label: 'Orders' }]"
      empty-text="No orders yet"
      label="Orders"
    />
  </div>
</template>
