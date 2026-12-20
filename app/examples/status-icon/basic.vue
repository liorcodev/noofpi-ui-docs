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
  <div class="flex items-center gap-6 text-xl">
    <NStatusIcon :value="true" :on="verified" :off="unverified" />
    <NStatusIcon :value="false" :on="verified" :off="unverified" />
  </div>
</template>
