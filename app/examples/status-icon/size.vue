<script setup lang="ts">
import type { StatusIconItem } from 'noofpi-ui';

const verified: StatusIconItem = {
  icon: 'i-lucide-badge-check',
  color: 'success',
  label: 'Verified'
};
const unverified: StatusIconItem = {
  icon: 'i-lucide-badge-alert',
  color: 'warning',
  label: 'Needs verification'
};
</script>

<template>
  <div class="flex items-center gap-6">
    <NStatusIcon :value="true" :on="verified" :off="unverified" class="text-base" />
    <NStatusIcon :value="true" :on="verified" :off="unverified" class="text-2xl" />
    <NStatusIcon :value="true" :on="verified" :off="unverified" class="text-4xl" />
  </div>
</template>
