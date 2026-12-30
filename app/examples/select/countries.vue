<script setup lang="ts">
import { useCountries } from 'noofpi-ui/countries';

const country = ref('IL');
const countries = useCountries();
</script>

<template>
  <NSelect v-model="country" :items="countries" class="max-w-xs" />
</template>
