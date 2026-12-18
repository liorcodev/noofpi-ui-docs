<template>
  <NGrid :columns="2" :gap="3" justify="center">
    <div
      v-for="n in 2"
      :key="n"
      class="rounded-md bg-neutral-100 px-3 py-6 text-sm dark:bg-neutral-800"
    >
      Centered in its cell
    </div>
  </NGrid>
</template>
