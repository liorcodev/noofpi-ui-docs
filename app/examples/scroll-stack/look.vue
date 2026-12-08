<template>
  <NScrollStack :top="88" :offset="28" :gap="48" :scale="0.08" :dim="0.15" :blur="1.5">
    <div
      v-for="n in 4"
      :key="n"
      class="grid h-60 place-items-center rounded-2xl bg-(--ui-primary-600) text-2xl font-bold text-white shadow-lg"
    >
      Card {{ n }}
    </div>
  </NScrollStack>
</template>
