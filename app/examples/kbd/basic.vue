<template>
  <div class="flex flex-wrap items-center gap-6 text-sm">
    <span class="flex items-center gap-2">Search <NKbd keys="mod+k" /></span>
    <span class="flex items-center gap-2">Save <NKbd :keys="['mod', 's']" /></span>
    <span class="flex items-center gap-2">Redo <NKbd keys="mod+shift+z" /></span>
    <span class="flex items-center gap-2">Close <NKbd keys="esc" /></span>
    <span class="flex items-center gap-2">Single key <NKbd>?</NKbd></span>
  </div>
</template>
