<script setup lang="ts">
const items = [{ title: '#7c3aed' }, { title: '#0ea5e9' }, { title: '#f59e0b' }];
</script>

<template>
  <NCarousel glass :items="items" label="Colors" class="mx-auto max-w-md">
    <template #slide="{ item }">
      <div class="size-full" :style="{ background: item.title }" />
    </template>
  </NCarousel>
</template>
