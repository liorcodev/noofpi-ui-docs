<script setup lang="ts">
import { NCountry } from 'noofpi-ui/countries';
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <NCountry code="IL" />
    <NCountry code="IL" locale="he" />
    <NCountry code="FR" flag-only />
    <NCountry code="DE" name-only />
  </div>
</template>
