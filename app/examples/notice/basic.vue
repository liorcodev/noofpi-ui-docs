<script setup lang="ts">
const open = ref(false);
</script>

<template>
  <NButton label="Create account" @click="open = true" />

  <NNotice
    v-model:open="open"
    title="Account created"
    description="Your account is ready. You can sign in now."
    :actions="[{ label: 'Sign in' }, { label: 'Home', variant: 'outline' }]"
  />
</template>
