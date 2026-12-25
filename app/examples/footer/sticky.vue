<template>
  <div class="h-64 overflow-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
    <p v-for="line in 12" :key="line" class="px-6 py-2 text-sm">Line {{ line }}</p>
    <NFooter sticky copyright="© 2026 Acme" />
  </div>
</template>
