<script setup lang="ts">
import { ref } from 'vue';

const src = ref<string>();
// A real app uploads the file and then sets `src` to the URL it got back
function onSelect(file: File) {
  src.value = URL.createObjectURL(file);
}
</script>

<template>
  <NAvatarUpload
    :src="src"
    alt="Jane Doe"
    size="xxl"
    @select="onSelect"
    @remove="src = undefined"
  />
</template>
