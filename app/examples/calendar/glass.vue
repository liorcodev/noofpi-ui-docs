<script setup lang="ts">
const date = ref('2026-12-25');
</script>

<template>
  <NCalendar v-model="date" glass />
</template>
