<script setup lang="ts">
import { NPhoneInput } from 'noofpi-ui/countries';

const phone = ref<string | null>(null);
const country = ref('IL');
</script>

<template>
  <div class="max-w-xs space-y-2">
    <NPhoneInput v-model="phone" v-model:country="country" />
    <p class="text-sm text-muted">{{ phone ?? 'null' }} · {{ country }}</p>
  </div>
</template>
