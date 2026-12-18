<script setup lang="ts">
import type { MenuItem } from 'noofpi-ui';

const items: MenuItem[][] = [
  [{ label: 'Profile', icon: 'i-lucide-user', to: '#' }],
  [{ label: 'Sign out', icon: 'i-lucide-log-out', color: 'error' }]
];
</script>

<template>
  <div class="flex justify-end">
    <NUserMenu
      name="Jane Doe"
      description="jane@example.com"
      :badge="{ label: 'Admin', color: 'primary', variant: 'soft', size: 'sm' }"
      :avatar="{ src: 'https://i.pravatar.cc/80?img=32', color: 'primary', bordered: true }"
      size="lg"
      :items="items"
    />
  </div>
</template>
