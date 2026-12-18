<script setup lang="ts">
import { ref } from 'vue';
import type { FileUploadError } from 'noofpi-ui';

const last = ref('');

function onError(error: FileUploadError) {
  last.value = `error: ${error.type}`;
}
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <NAvatarUpload
      alt="Jane Doe"
      size="xl"
      accept="image/png,image/jpeg"
      :max-size="1024 * 1024"
      @select="last = 'select'"
      @error="onError"
    />
    <p class="text-sm">PNG or JPEG up to 1 MB. Last event: {{ last || 'none' }}</p>
  </div>
</template>
