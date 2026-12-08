<template>
  <NScrollBackground :src="image" :overlay="0.3" class="text-white">
    <div class="space-y-[60svh] px-6 py-[40svh]">
      <h3 class="text-3xl font-bold">A background that stays</h3>
      <p>The image appears as this section comes in and goes as it leaves.</p>
      <p>The text scrolls over it.</p>
    </div>
  </NScrollBackground>
</template>

<script setup lang="ts">
const image = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f97316"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#g)"/></svg>'
)}`;
</script>
