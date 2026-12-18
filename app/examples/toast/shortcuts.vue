<script setup lang="ts">
import { toast } from 'noofpi-ui';

function fail() {
  try {
    throw new Error('The file is larger than 5 MB.');
  } catch (error) {
    toast.error('Upload failed', error);
  }
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NButton
      label="Success"
      color="success"
      variant="soft"
      @click="toast.success('Profile updated')"
    />
    <NButton
      label="Info"
      color="info"
      variant="soft"
      @click="toast.info('New version available')"
    />
    <NButton
      label="Warning"
      color="warning"
      variant="soft"
      @click="toast.warning('Storage almost full', 'Delete some files to free up space.')"
    />
    <NButton label="Error from a caught Error" color="error" variant="soft" @click="fail" />
    <NToaster />
  </div>
</template>
