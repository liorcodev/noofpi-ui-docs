<script setup lang="ts">
import type { StatusBadgeItem } from 'noofpi-ui';

const statuses: Record<string, StatusBadgeItem> = {
  active: { color: 'success', label: 'Active' },
  live: { color: 'info', label: 'Live', pulse: true },
  pending: { color: 'warning', label: 'Pending' },
  banned: { color: 'error', label: 'Banned' }
};
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NStatusBadge status="active" :statuses="statuses" />
    <NStatusBadge status="live" :statuses="statuses" />
    <NStatusBadge status="pending" :statuses="statuses" />
    <NStatusBadge status="banned" :statuses="statuses" />
    <NStatusBadge status="archived" :statuses="statuses" />
  </div>
</template>
