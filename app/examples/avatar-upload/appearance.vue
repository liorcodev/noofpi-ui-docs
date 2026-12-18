<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(false);

function onSelect() {
  loading.value = true;
  setTimeout(() => (loading.value = false), 2000);
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-8">
    <NAvatarUpload alt="Jane Doe" size="xl" :loading="loading" @select="onSelect" />
    <NAvatarUpload alt="Jane Doe" size="xl" shape="rounded" color="info" :badge="false" />
    <NAvatarUpload
      alt="Jane Doe"
      size="xl"
      shape="square"
      badge-icon="i-lucide-pencil"
      badge-color="success"
      overlay-icon="i-lucide-upload"
    />
    <NAvatarUpload alt="Jane Doe" size="xl" disabled />
  </div>
</template>
