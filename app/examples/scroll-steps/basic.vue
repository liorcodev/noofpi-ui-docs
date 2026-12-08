<template>
  <NScrollSteps v-model="active" :steps="steps" :top="16" />
  <p class="mt-4 text-sm">Active step: {{ active }}</p>
</template>

<script setup lang="ts">
const art = (from: string, to: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1200" height="900" fill="url(#g)"/></svg>`
  )}`;

const active = ref(0);

const steps = [
  {
    title: 'Install',
    description: 'Add the package and import its styles.',
    image: art('#f97316', '#7c3aed'),
    alt: 'Orange to purple'
  },
  {
    title: 'Use',
    description: 'Drop the components in your pages.',
    image: art('#06b6d4', '#1e3a8a'),
    alt: 'Cyan to blue'
  },
  {
    title: 'Theme',
    description: 'Change the tokens to match your brand.',
    image: art('#22c55e', '#064e3b'),
    alt: 'Green'
  }
];
</script>
