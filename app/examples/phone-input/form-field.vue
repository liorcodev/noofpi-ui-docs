<script setup lang="ts">
import { NPhoneInput } from 'noofpi-ui/countries';

const phone = ref<string | null>(null);
</script>

<template>
  <NFormField label="Mobile" hint="Required" class="max-w-xs">
    <NPhoneInput v-model="phone" name="phone" />
  </NFormField>
</template>
