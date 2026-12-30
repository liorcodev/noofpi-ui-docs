<script setup lang="ts">
import { NCountry } from 'noofpi-ui/countries';
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <NCountry code="IL" size="sm" />
    <NCountry code="IL" />
    <NCountry code="IL" size="lg" />
    <NCountry code="IL" icon-class="size-8" />
  </div>
</template>
