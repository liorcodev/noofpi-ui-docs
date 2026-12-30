<script setup lang="ts">
const image = (from: string, to: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const items = [
  { src: image('#6366f1', '#ec4899'), alt: 'Purple and pink gradient', title: 'Sunrise' },
  {
    src: image('#06b6d4', '#3b82f6'),
    alt: 'Cyan and blue gradient',
    title: 'Ocean',
    description: 'Cool colors from the water'
  },
  { src: image('#f59e0b', '#ef4444'), alt: 'Orange and red gradient', title: 'Sunset' }
];

const open = ref(false);
const index = ref(0);

function show(position: number) {
  index.value = position;
  open.value = true;
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <button v-for="(item, position) in items" :key="item.src" type="button" @click="show(position)">
      <img :src="item.src" :alt="item.alt" class="h-20 w-36 rounded-lg object-cover" />
    </button>
  </div>
  <NLightbox v-model:open="open" v-model:index="index" :items="items" />
</template>
