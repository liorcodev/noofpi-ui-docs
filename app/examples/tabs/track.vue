<script setup lang="ts">
import type { TabItem } from 'noofpi-ui';

const tabs: TabItem[] = [
  { label: 'Overview', value: 'overview' },
  { label: 'Analytics', value: 'analytics' },
  { label: 'Reports', value: 'reports' }
];
</script>

<template>
  <div class="flex flex-col items-start gap-6">
    <NTabs :items="tabs" variant="pill" label="Filled track" />
    <NTabs :items="tabs" variant="pill" track="outline" label="Outline track" />
    <NTabs :items="tabs" variant="pill" track="none" label="No track" />
  </div>
</template>
