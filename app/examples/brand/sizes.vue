<script setup lang="ts">
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1f8f62"/><path d="M7 17V7l10 10V7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const logo = `data:image/svg+xml,${encodeURIComponent(svg)}`;
</script>

<template>
  <div class="flex flex-wrap items-center gap-8">
    <NBrand :logo="logo" text="noofpi" size="sm" />
    <NBrand :logo="logo" text="noofpi" />
    <NBrand :logo="logo" text="noofpi" size="lg" />
    <NBrand :logo="logo" text="noofpi" logo-size="3.5rem" />
  </div>
</template>
