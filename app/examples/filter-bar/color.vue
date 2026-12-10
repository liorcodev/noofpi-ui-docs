<script setup lang="ts">
const filters = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { label: 'Active', value: 'active', color: 'success' },
      { label: 'Pending', value: 'pending', color: 'warning' },
      { label: 'Blocked', value: 'blocked', color: 'error' }
    ]
  },
  {
    key: 'role',
    label: 'Role',
    type: 'multiselect',
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'Editor', value: 'editor' },
      { label: 'Viewer', value: 'viewer' }
    ]
  },
  { key: 'verified', label: 'Verified', type: 'boolean' }
] as const;

const value = ref({ search: '', filters: {}, sort: null });
</script>

<template>
  <NFilterBar v-model="value" color="secondary" :filters="[...filters]" />
</template>
