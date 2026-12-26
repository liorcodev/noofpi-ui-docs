<script setup lang="ts">
const open = ref(false);
const timedOut = ref(false);

function show() {
  timedOut.value = false;
  open.value = true;
}
</script>

<template>
  <div class="flex items-center gap-4">
    <NButton label="Save changes" @click="show" />
    <span class="text-sm text-neutral-500">{{ timedOut ? 'Closed by itself' : '' }}</span>
  </div>

  <NNotice
    v-model:open="open"
    title="Changes saved"
    description="This window closes by itself after 3 seconds."
    closing="auto"
    :delay="3"
    @timeout="timedOut = true"
  />
</template>
