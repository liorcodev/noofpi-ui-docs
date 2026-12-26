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
    description="Welcome back."
    error="Wrong email or password."
    :fields="fields"
    :ui="{ title: 'text-2xl', description: 'text-base', alert: 'text-center', submit: 'mt-5' }"
    class="mx-auto"
  />
</template>
