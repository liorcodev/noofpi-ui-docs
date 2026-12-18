<script setup lang="ts">
import type { MenuItem, TableColumn } from 'noofpi-ui';

interface Member {
  id: number;
  name: string;
  role: string;
}

const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'actions', label: '', align: 'end' }
];

const members: Member[] = [
  { id: 1, name: 'Jane Cooper', role: 'Admin' },
  { id: 2, name: 'Wade Warren', role: 'Editor' },
  { id: 3, name: 'Esther Howard', role: 'Viewer' }
];

function actions(member: Member): MenuItem[][] {
  const items: MenuItem[][] = [
    [
      { label: 'Edit', icon: 'i-lucide-pencil' },
      { label: 'Duplicate', icon: 'i-lucide-copy' }
    ]
  ];
  // The admin can't be removed, so that row has a menu without the delete group
  if (member.role !== 'Admin') {
    items.push([{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error' }]);
  }
  return items;
}
</script>

<template>
  <NTable :columns="columns" :data="members" row-key="id" :row-actions="actions" />
</template>
