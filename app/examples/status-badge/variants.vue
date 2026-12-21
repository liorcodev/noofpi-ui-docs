<script setup lang="ts">
import type { StatusBadgeItem } from 'noofpi-ui';

const statuses: Record<string, StatusBadgeItem> = {
  active: { color: 'success', label: 'Active' }
};
const variants = ['soft', 'subtle', 'outline', 'solid'] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NStatusBadge
      v-for="variant in variants"
      :key="variant"
      status="active"
      :statuses="statuses"
      :variant="variant"
    />
    <NStatusBadge status="active" :statuses="statuses" size="lg" />
    <NStatusBadge status="active" :statuses="statuses" :pill="false" />
    <NStatusBadge status="active" :statuses="statuses" color="info" label="Overridden" pulse />
  </div>
</template>
