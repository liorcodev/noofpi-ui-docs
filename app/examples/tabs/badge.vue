<script setup lang="ts">
import type { TabItem } from 'noofpi-ui';

const tabs: TabItem[] = [
  { label: 'All', value: 'all', badge: 128 },
  { label: 'Active', value: 'active', badge: 96, badgeColor: 'success' },
  { label: 'Pending', value: 'pending', badge: 24, badgeColor: 'warning' },
  { label: 'Banned', value: 'banned', badge: 8, badgeColor: 'error' }
];
</script>

<template>
  <div class="flex flex-col gap-8">
    <NTabs :items="tabs" label="Users by status">
      <template #panel="{ item }">
        <p class="text-sm">{{ item.label }} users.</p>
      </template>
    </NTabs>
    <NTabs :items="tabs" variant="pill" label="Users by status">
      <template #panel="{ item }">
        <p class="text-sm">{{ item.label }} users.</p>
      </template>
    </NTabs>
  </div>
</template>
