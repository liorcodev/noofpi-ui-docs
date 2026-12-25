<script setup lang="ts">
const amount = ref<number | undefined>(3);
</script>

<template>
  <NNumberInput v-model="amount" glass class="max-w-40" aria-label="Amount" />
</template>
