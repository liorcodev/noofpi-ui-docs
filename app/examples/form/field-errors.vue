<script setup lang="ts">
import type { FieldErrorLayout } from 'noofpi-ui';
import { z } from 'zod';

const layout = ref<FieldErrorLayout>('float');
const layouts = ['push', 'float', 'reserve'].map(value => ({ value, label: value }));

const schema = z.object({
  name: z.string().min(1, 'Enter your name'),
  email: z.email('Enter a valid email')
});

const state = reactive({ name: '', email: '' });
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <NToggleGroup v-model="layout" :items="layouts" label="fieldErrors" />
    <NForm :schema="schema" :state="state" :field-errors="layout">
      <NFormField name="name" label="Name" help="Your full name">
        <NInput v-model="state.name" />
      </NFormField>
      <NFormField name="email" label="Email">
        <NInput v-model="state.email" type="email" placeholder="you@example.com" />
      </NFormField>
      <NButton type="submit" label="Save" />
    </NForm>
  </div>
</template>
