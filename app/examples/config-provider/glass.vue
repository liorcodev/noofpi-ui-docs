<script setup lang="ts">
const on = ref(true);
const checked = ref(true);
const page = ref(2);
</script>

<template>
  <NConfigProvider :button="{ glass: true }">
    <div class="flex flex-wrap items-center gap-6">
      <NButton label="Save" />
      <NSwitch v-model="on" label="Notifications" />
      <NCheckbox v-model="checked" label="Remember me" />
      <NPagination v-model="page" :total="50" />
    </div>
  </NConfigProvider>
</template>
