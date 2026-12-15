<template>
  <NGrid :columns="{ base: 1, sm: 2, lg: 4 }" :gap="{ base: 2, md: 4 }">
    <div
      v-for="n in 8"
      :key="n"
      class="rounded-md bg-neutral-100 px-3 py-6 text-center text-sm dark:bg-neutral-800"
    >
      {{ n }}
    </div>
  </NGrid>
</template>
