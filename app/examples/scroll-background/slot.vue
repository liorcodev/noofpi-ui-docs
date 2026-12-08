<template>
  <NScrollBackground :overlay="0" class="text-white">
    <template #background>
      <div class="size-full bg-linear-to-br from-fuchsia-600 via-indigo-600 to-cyan-500" />
    </template>
    <div class="space-y-[60svh] px-6 py-[40svh]">
      <h3 class="text-3xl font-bold">Any background</h3>
      <p>The <code>background</code> slot takes any element: a gradient, a video, a canvas.</p>
    </div>
  </NScrollBackground>
</template>
