<script setup lang="ts">
import { NPhoneInput } from 'noofpi-ui/countries';

const phone = ref<string | null>('+972501234567');
</script>

<template>
  <NPhoneInput v-model="phone" :countries="['IL', 'US', 'GB', 'FR']" locale="he" class="max-w-xs" />
</template>
