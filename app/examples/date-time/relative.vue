<script setup lang="ts">
const now = Date.now();
const minute = 60 * 1000;
const hour = 60 * minute;
const day = 24 * hour;
</script>

<template>
  <div class="flex flex-col gap-2 text-sm">
    <NDateTime :value="now - 5 * minute" format="relative" />
    <NDateTime :value="now - 2 * hour" format="relative" />
    <NDateTime :value="now - 3 * day" format="relative" />
    <NDateTime :value="now + 2 * day" format="relative" />
  </div>
</template>
