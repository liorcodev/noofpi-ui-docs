<template>
  <div class="space-y-6">
    <NScrollBackground
      v-for="item in items"
      :key="item.effect"
      :src="image(item.label)"
      :effect="item.effect"
      :distance="item.distance"
      :overlay="0.2"
      class="text-white [--n-scroll-bg-zoom:0.6]"
    >
      <div class="space-y-[60svh] px-6 py-[40svh]">
        <div>
          <h3 class="text-3xl font-bold">{{ item.effect }}</h3>
          <p class="mt-2 max-w-md rounded-lg bg-black/50 p-3">{{ item.hint }}</p>
        </div>
        <p class="max-w-md rounded-lg bg-black/50 p-3">
          Keep scrolling: the image stays while the text moves over it.
        </p>
      </div>
    </NScrollBackground>
  </div>
</template>

<script setup lang="ts">
const items = [
  {
    effect: 'fade',
    label: 'FADE',
    distance: 80,
    hint: 'The image fades in as the section comes up, and fades out as it leaves.'
  },
  {
    effect: 'zoom',
    label: 'ZOOM',
    distance: 80,
    hint: 'The image starts close up and shrinks to its size as the section comes up.'
  },
  {
    effect: 'parallax',
    label: 'PARALLAX',
    distance: 220,
    hint: 'The image drifts up slower than the page while the section scrolls by.'
  }
] as const;

// A grid, rings and a big label, so the zoom and the drift are easy to see
const image = (label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient><pattern id="p" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="white" stroke-opacity=".35" stroke-width="2"/></pattern></defs><rect width="1600" height="1000" fill="url(#g)"/><rect width="1600" height="1000" fill="url(#p)"/><circle cx="800" cy="500" r="420" fill="none" stroke="white" stroke-opacity=".5" stroke-width="6"/><circle cx="800" cy="500" r="250" fill="none" stroke="white" stroke-opacity=".5" stroke-width="6"/><circle cx="1250" cy="230" r="120" fill="#fbbf24"/><text x="800" y="560" font-family="sans-serif" font-size="150" font-weight="800" fill="white" fill-opacity=".9" text-anchor="middle">${label}</text></svg>`
  )}`;
</script>
