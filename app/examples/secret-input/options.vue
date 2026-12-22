<script setup lang="ts">
const key = ref('my-secret-api-key-123');
const token = ref('');
</script>

<template>
  <div class="grid max-w-md gap-4">
    <NSecretInput v-model="key" readonly />
    <NSecretInput v-model="key" :copyable="false" />
    <NSecretInput v-model="key" :revealable="false" />
    <NSecretInput v-model="token" placeholder="Paste a token" size="sm" />
    <NSecretInput v-model="key" invalid />
  </div>
</template>
