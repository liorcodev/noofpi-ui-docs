<script setup lang="ts">
const on = ref(true);
const tab = ref('day');
const page = ref(2);
const items = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' }
];
</script>

<template>
  <NConfigProvider
    :switch="{ color: 'success', size: 'lg' }"
    :tabs="{ variant: 'pill', glass: true }"
    :pagination="{ color: 'secondary', size: 'sm' }"
  >
    <div class="flex flex-wrap items-center gap-6">
      <NSwitch v-model="on" label="Notifications" />
      <NTabs v-model="tab" :items="items" />
      <NPagination v-model="page" :total="50" />
    </div>
  </NConfigProvider>
</template>
