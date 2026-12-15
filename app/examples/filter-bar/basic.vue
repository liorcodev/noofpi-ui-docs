<script setup lang="ts">
import { useFilterBar, type FilterBarFilter } from 'noofpi-ui';

const filters: FilterBarFilter[] = [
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
  { key: 'verified', label: 'Verified', type: 'boolean' }
];

const users = [
  { name: 'Ava Martin', status: 'active', verified: true },
  { name: 'Noah Kim', status: 'pending', verified: false },
  { name: 'Priya Shah', status: 'active', verified: false },
  { name: 'Leo Fischer', status: 'blocked', verified: true }
];

const list = useFilterBar(users, { filters, searchKeys: ['name'] });
</script>

<template>
  <div class="flex flex-col gap-4">
    <NFilterBar v-bind="list.bind" search-placeholder="Search users" />

    <ul class="flex flex-col gap-1 text-sm">
      <li v-for="user in list.filtered.value" :key="user.name">
        {{ user.name }} ({{ user.status }})
      </li>
      <li v-if="!list.filtered.value.length" class="text-neutral-500">No users match.</li>
    </ul>
  </div>
</template>
