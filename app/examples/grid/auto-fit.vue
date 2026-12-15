<template>
  <NGrid min-item-width="10rem" :gap="3">
    <div
      v-for="n in 7"
      :key="n"
      class="rounded-md bg-neutral-100 px-3 py-6 text-center text-sm dark:bg-neutral-800"
    >
      {{ n }}
    </div>
  </NGrid>
</template>
