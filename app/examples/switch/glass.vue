<script setup lang="ts">
const on = ref(true);
const off = ref(false);
const flat = ref(true);
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <NSwitch v-model="on" glass label="On" />
    <NSwitch v-model="off" glass label="Off" />
    <NSwitch v-model="flat" glass :glass-shadow="false" color="success" label="No shadow" />
  </div>
</template>
