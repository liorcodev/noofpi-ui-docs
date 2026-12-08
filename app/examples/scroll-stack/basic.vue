<template>
  <NScrollStack :top="88">
    <div
      v-for="card in cards"
      :key="card.title"
      class="flex h-60 flex-col justify-end rounded-2xl p-6 text-white shadow-lg"
      :style="{ background: card.color }"
    >
      <h3 class="text-2xl font-bold">{{ card.title }}</h3>
      <p>{{ card.text }}</p>
    </div>
  </NScrollStack>
</template>

<script setup lang="ts">
const cards = [
  { title: 'Plan', text: 'Sketch the idea.', color: '#6366f1' },
  { title: 'Build', text: 'Make the smallest version.', color: '#0ea5e9' },
  { title: 'Ship', text: 'Put it in front of people.', color: '#10b981' },
  { title: 'Learn', text: 'Read the feedback.', color: '#f59e0b' }
];
</script>
