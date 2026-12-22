<script setup lang="ts">
const key = ref('my-secret-api-key-123');
</script>

<template>
  <div class="max-w-md">
    <NSecretInput v-model="key" />
  </div>
</template>
