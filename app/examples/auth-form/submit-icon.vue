<script setup lang="ts">
import type { AuthField } from 'noofpi-ui';

const fields: AuthField[] = [
  { name: 'email', type: 'email', label: 'Email' },
  { name: 'password', type: 'password', label: 'Password' }
];
</script>

<template>
  <NAuthForm
    title="Sign in"
    submit-label="Sign in"
    submit-icon="i-lucide-log-in"
    :fields="fields"
    class="mx-auto"
  />
</template>
