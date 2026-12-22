<script setup lang="ts">
const key = ref('my-secret-api-key-123');
const revealed = ref(false);
</script>

<template>
  <div class="grid max-w-md gap-3">
    <NSecretInput v-model="key" v-model:revealed="revealed" />
    <NButton
      :label="revealed ? 'Hide the key' : 'Show the key'"
      variant="outline"
      size="sm"
      @click="revealed = !revealed"
    />
  </div>
</template>
