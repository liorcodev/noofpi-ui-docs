<script setup lang="ts">
const date = new Date('2026-12-21T15:30:00Z');
</script>

<template>
  <div class="flex flex-col gap-2 text-sm">
    <div>
      <NDateTime :value="date" time-zone="UTC" /> <span class="text-neutral-500">datetime</span>
    </div>
    <div>
      <NDateTime :value="date" format="date" time-zone="UTC" />
      <span class="text-neutral-500">date</span>
    </div>
    <div>
      <NDateTime :value="date" format="time" time-zone="UTC" />
      <span class="text-neutral-500">time</span>
    </div>
    <div>
      <NDateTime :value="date" date-style="full" time-style="medium" time-zone="UTC" />
      <span class="text-neutral-500">dateStyle full, timeStyle medium</span>
    </div>
    <div>
      <NDateTime :value="date" locale="he" time-zone="UTC" />
      <span class="text-neutral-500">locale he</span>
    </div>
    <div><NDateTime :value="null" /> <span class="text-neutral-500">no value</span></div>
  </div>
</template>
