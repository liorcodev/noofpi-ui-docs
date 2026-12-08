<template>
  <div class="py-24">
    <NScrollReveal effect="scale" :stagger="120" class="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <NCard v-for="n in 8" :key="n">Item {{ n }}</NCard>
    </NScrollReveal>
  </div>
</template>
