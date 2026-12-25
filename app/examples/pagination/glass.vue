<script setup lang="ts">
const page = ref(2);
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <NPagination v-model="page" glass :total="50" />
    <NPagination v-model="page" glass :glass-shadow="false" :total="50" />
  </div>
</template>
