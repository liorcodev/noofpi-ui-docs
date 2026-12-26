<script setup lang="ts">
import { toast } from 'noofpi-ui';
import type { ToastVariant } from 'noofpi-ui';

const variants: ToastVariant[] = ['accent', 'outline', 'soft', 'subtle', 'solid'];

function show(variant: ToastVariant) {
  toast.add({
    title: variant,
    description: 'Your changes were saved.',
    color: 'success',
    variant,
    actions: [{ label: 'Undo' }]
  });
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <NButton
      v-for="item in variants"
      :key="item"
      :label="item"
      size="sm"
      variant="outline"
      color="neutral"
      @click="show(item)"
    />
    <NToaster />
  </div>
</template>
