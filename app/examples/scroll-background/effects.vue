<template>
  <div class="space-y-6">
    <NScrollBackground
      v-for="effect in effects"
      :key="effect"
      :src="image"
      :effect="effect"
      :overlay="0.35"
      class="text-white"
    >
      <div class="px-6 py-32">
        <h3 class="text-3xl font-bold">{{ effect }}</h3>
      </div>
    </NScrollBackground>
  </div>
</template>

<script setup lang="ts">
const effects = ['fade', 'zoom', 'parallax'] as const;

const image = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#g)"/><circle cx="1200" cy="250" r="220" fill="white" fill-opacity=".15"/></svg>'
)}`;
</script>
