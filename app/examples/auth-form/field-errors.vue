<script setup lang="ts">
import type { AlertPlacement, AuthField } from 'noofpi-ui';
import { z } from 'zod';

const placement = ref<AlertPlacement>('reserve');
const placements = ['push', 'reserve', 'below'].map(value => ({ value, label: value }));

const fields: AuthField[] = [
  { name: 'email', type: 'email', label: 'Email', autocomplete: 'email' },
  { name: 'password', type: 'password', label: 'Password', autocomplete: 'current-password' }
];

const schema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'Use at least 8 characters')
});

const error = ref<string>();
</script>

<template>
  <div class="mx-auto flex w-full max-w-sm flex-col gap-4">
    <NToggleGroup v-model="placement" :items="placements" label="alertPlacement" />
    <NAuthForm
      title="Sign in"
      submit-label="Sign in"
      field-errors="float"
      :alert-placement="placement"
      :fields="fields"
      :schema="schema"
      :error="error"
      @submit="error = 'Wrong email or password.'"
    />
  </div>
</template>
