<script setup lang="ts">
const on = ref(true);
const off = ref(false);
const flat = ref(true);
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <NCheckbox v-model="on" glass label="Checked" />
    <NCheckbox v-model="off" glass label="Unchecked" />
    <NCheckbox v-model="flat" glass :glass-shadow="false" label="No shadow" />
  </div>
</template>
