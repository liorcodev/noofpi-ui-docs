<script setup lang="ts">
const log = `bun add noofpi-ui
bun add -d @iconify-json/lucide --exact
# a very long comment that is wrapped instead of scrolled when wrap is on, so nothing is cut off
bun run dev --port 3000`;
</script>

<template>
  <div class="flex flex-col gap-4">
    <NCodeBlock :code="log" language="bash" line-numbers wrap />
    <NCodeBlock :code="log" language="bash" :copyable="false" max-height="4.5rem" />
  </div>
</template>
