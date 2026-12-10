<script setup lang="ts">
import { useTableState, type FilterBarFilter, type TableColumn, type TableQuery } from 'noofpi-ui';

type User = { id: number; name: string; role: string };

const columns: TableColumn[] = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'role', label: 'Role', sortable: true }
];

const filters: FilterBarFilter[] = [
  {
    key: 'role',
    label: 'Role',
    type: 'select',
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'Viewer', value: 'viewer' }
    ]
  }
];

const everyone: User[] = Array.from({ length: 95 }, (_, i) => ({
  id: i + 1,
  name: `Member ${i + 1}`,
  role: i % 3 === 0 ? 'admin' : 'viewer'
}));

// Stands in for a request to your API: it filters, sorts and pages on its side
async function fetchUsers({ search, filters, sort, page, pageSize }: TableQuery) {
  await new Promise(resolve => setTimeout(resolve, 300));
  let list = everyone.filter(
    user =>
      user.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!filters.role || user.role === filters.role)
  );
  if (sort) {
    const sign = sort.direction === 'asc' ? 1 : -1;
    const key = sort.key as keyof User;
    list = [...list].sort((a, b) => (a[key] > b[key] ? sign : a[key] < b[key] ? -sign : 0));
  }
  return { rows: list.slice((page - 1) * pageSize, page * pageSize), total: list.length };
}

const rows = ref<User[]>([]);
const total = ref(0);
const loading = ref(false);

const table = useTableState(rows, { columns, filters, manual: true, pageSize: 10, total });
const { pageCount } = table;

watch(
  table.query,
  async query => {
    loading.value = true;
    const result = await fetchUsers(query);
    rows.value = result.rows;
    total.value = result.total;
    loading.value = false;
  },
  { immediate: true }
);
</script>

<template>
  <div class="flex flex-col gap-4">
    <NFilterBar v-bind="table.bind.filterBar" search-placeholder="Search by name" />

    <NTable v-bind="table.bind.table" row-key="id" :loading="loading">
      <template v-if="pageCount > 1" #footer>
        <div class="flex justify-end">
          <NPagination v-bind="table.bind.pagination" />
        </div>
      </template>
    </NTable>
  </div>
</template>
