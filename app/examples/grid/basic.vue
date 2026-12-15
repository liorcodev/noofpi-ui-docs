<template>
  <NGrid :columns="3" :gap="4">
    <NCard v-for="n in 6" :key="n">
      <div class="p-4 text-sm">Card {{ n }}</div>
    </NCard>
  </NGrid>
</template>
