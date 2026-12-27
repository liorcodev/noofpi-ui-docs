<template>
  <div class="flex flex-col gap-4">
    <NBrand text="ACME" :chars="{ from: 1, to: 3 }" />
    <NBrand text="noofpi UI" :chars="{ match: 'UI', color: 'info' }" />
    <NBrand
      text="BRandBRoker"
      :chars="[
        { match: 'BR', color: 'error' },
        { from: -3, class: 'text-pink-500' }
      ]"
    />
  </div>
</template>
