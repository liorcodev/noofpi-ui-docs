<template>
  <div class="space-y-24 py-24">
    <NScrollReveal v-for="effect in effects" :key="effect" :effect="effect" :duration="1200">
      <NCard>
        <template #header>
          <h3 class="font-semibold">{{ effect }}</h3>
        </template>
        Scroll up and down to see it again.
      </NCard>
    </NScrollReveal>
  </div>
</template>

<script setup lang="ts">
const effects = [
  'fade',
  'slide-up',
  'slide-down',
  'slide-left',
  'slide-right',
  'scale',
  'blur'
] as const;
</script>
