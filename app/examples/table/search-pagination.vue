<script setup lang="ts">
import { useTableState, type FilterBarFilter, type TableColumn } from 'noofpi-ui';

const columns: TableColumn[] = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', sortable: true, searchable: false },
  { key: 'status', label: 'Status', sortable: true, searchable: false }
];

const filters: FilterBarFilter[] = [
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
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { label: 'Active', value: 'active', color: 'success' },
      { label: 'Inactive', value: 'inactive', color: 'error' }
    ]
  }
];

const names = [
  'Jane Cooper',
  'Wade Warren',
  'Esther Howard',
  'Cameron Williamson',
  'Brooklyn Simmons'
];
const roles = ['admin', 'editor', 'viewer'];

const users = Array.from({ length: 47 }, (_, i) => {
  const name = `${names[i % names.length]} ${i + 1}`;
  return {
    id: i + 1,
    name,
    email: `${name.split(' ')[0]!.toLowerCase()}${i + 1}@example.com`,
    role: roles[i % roles.length]!,
    status: i % 4 === 0 ? 'inactive' : 'active'
  };
});

const table = useTableState(users, { columns, filters, pageSize: 8 });
const { range, total, pageCount, emptyKind } = table;
</script>

<template>
  <div class="flex flex-col gap-4">
    <NFilterBar v-bind="table.bind.filterBar" search-placeholder="Search by name or email" />

    <NTable v-bind="table.bind.table" row-key="id">
      <template #empty>
        {{ emptyKind === 'no-results' ? 'No users match your search.' : 'No users yet.' }}
      </template>
      <template v-if="pageCount > 1" #footer>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <span class="text-sm text-neutral-500"
            >Showing {{ range.from }}–{{ range.to }} of {{ total }}</span
          >
          <NPagination v-bind="table.bind.pagination" />
        </div>
      </template>
    </NTable>
  </div>
</template>
