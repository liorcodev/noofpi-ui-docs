<script setup lang="ts">
const code = `import { ref } from 'vue';

// A counter
const count = ref(0);

function increment(step: number = 1) {
  count.value += step;
}`;
</script>

<template>
  <NCodeBlock :code="code" language="ts" title="counter.ts" />
</template>
