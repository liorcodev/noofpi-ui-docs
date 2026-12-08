<template>
  <div class="space-y-6 overflow-hidden py-24">
    <NParallax axis="x" :speed="0.5">
      <div
        class="grid h-20 place-items-center rounded-2xl bg-amber-500 text-lg font-semibold text-white"
      >
        speed 0.5: slides to the right as you scroll down
      </div>
    </NParallax>
    <NParallax axis="x" :speed="-0.5">
      <div
        class="grid h-20 place-items-center rounded-2xl bg-(--ui-primary-500) text-lg font-semibold text-white"
      >
        speed -0.5: slides to the left as you scroll down
      </div>
    </NParallax>
  </div>
</template>
