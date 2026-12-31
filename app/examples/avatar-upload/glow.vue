<script setup lang="ts">
import { toast, type GlowProps } from 'noofpi-ui';

const glow: GlowProps = {
  effects: ['ring', 'gradient'],
  ringStyle: 'conic',
  size: 1.15,
  colors: ['primary', 'secondary']
};
</script>

<template>
  <div class="flex flex-wrap items-start justify-center gap-12 py-4">
    <NAvatarUpload alt="Jane Doe" size="xxl" :glow="glow" :max-size="1024 * 1024" />
    <NAvatarUpload
      alt="Jane Doe"
      size="xxl"
      :glow="glow"
      :max-size="1024 * 1024"
      hide-error
      @error="error => toast.error('Upload picture', error.message)"
    />
    <NToaster />
  </div>
</template>
