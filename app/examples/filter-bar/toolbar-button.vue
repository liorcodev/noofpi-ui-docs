<script setup lang="ts">
import { useFilterBar, type FilterBarFilter } from 'noofpi-ui';

const filters: FilterBarFilter[] = [{ key: 'verified', label: 'Verified', type: 'boolean' }];
const users = [
  { name: 'Ava Martin', verified: true },
  { name: 'Noah Kim', verified: false }
];

const list = useFilterBar(users, { filters, searchKeys: ['name'] });
</script>

<template>
  <NConfigProvider :button="{ glass: true }">
    <NFilterBar v-bind="list.bind" :toolbar-button="{ glassShadow: false }" />
  </NConfigProvider>
</template>
