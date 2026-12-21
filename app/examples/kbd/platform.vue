<template>
  <div class="flex flex-wrap items-center gap-6 text-sm">
    <span class="flex items-center gap-2">Mac <NKbd keys="mod+alt+enter" :mac="true" /></span>
    <span class="flex items-center gap-2">Other <NKbd keys="mod+alt+enter" :mac="false" /></span>
    <span class="flex items-center gap-2"
      >Sizes <NKbd keys="mod+k" size="sm" /> <NKbd keys="mod+k" size="lg"
    /></span>
  </div>
</template>
