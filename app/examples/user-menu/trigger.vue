<script setup lang="ts">
import type { MenuItem } from 'noofpi-ui';

const items: MenuItem[] = [
  { label: 'Profile', icon: 'i-lucide-user', to: '#' },
  { label: 'Sign out', icon: 'i-lucide-log-out', color: 'error' }
];
</script>

<template>
  <div class="flex justify-end">
    <NUserMenu name="Jane Doe" description="jane@example.com" :items="items">
      <template #default="{ open }">
        <NButton
          label="Jane Doe"
          variant="outline"
          color="neutral"
          :trailing-icon="open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
        />
      </template>
    </NUserMenu>
  </div>
</template>
