<script setup lang="ts">
import type { MenuItem } from 'noofpi-ui';

const items: MenuItem[][] = [
  [
    { label: 'Profile', icon: 'i-lucide-user', to: '#' },
    { label: 'Settings', icon: 'i-lucide-settings', to: '#' }
  ],
  [{ label: 'Sign out', icon: 'i-lucide-log-out', color: 'error' }]
];
</script>

<template>
  <div class="flex justify-end">
    <NUserMenu name="Jane Doe" description="jane@example.com" :items="items" />
  </div>
</template>
