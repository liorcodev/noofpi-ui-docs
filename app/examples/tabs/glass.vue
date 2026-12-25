<script setup lang="ts">
const items = [
  { label: 'Overview', value: 'overview' },
  { label: 'Activity', value: 'activity' },
  { label: 'Settings', value: 'settings' }
];

const tab = ref('overview');
</script>

<template>
  <NTabs v-model="tab" glass variant="pill" :items="items" />
</template>
