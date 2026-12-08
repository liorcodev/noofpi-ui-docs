<template>
  <div class="grid items-center gap-6 py-24 sm:grid-cols-3">
    <NParallax :speed="0.3">
      <div class="grid h-48 place-items-center rounded-2xl bg-(--ui-primary-500) text-white">
        speed 0.3
      </div>
    </NParallax>
    <NParallax :speed="0">
      <div class="grid h-48 place-items-center rounded-2xl bg-neutral-500 text-white">speed 0</div>
    </NParallax>
    <NParallax :speed="-0.3">
      <div class="grid h-48 place-items-center rounded-2xl bg-(--ui-secondary-500) text-white">
        speed -0.3
      </div>
    </NParallax>
  </div>
</template>
