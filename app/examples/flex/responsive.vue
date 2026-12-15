<template>
  <NFlex
    :direction="{ base: 'column', md: 'row' }"
    :gap="{ base: 2, md: 6 }"
    :align="{ md: 'center' }"
  >
    <div class="rounded-md bg-neutral-100 px-3 py-2 text-sm dark:bg-neutral-800">
      A column on a phone
    </div>
    <div class="rounded-md bg-neutral-100 px-3 py-2 text-sm dark:bg-neutral-800">
      a row from md up
    </div>
    <div class="rounded-md bg-neutral-100 px-3 py-2 text-sm dark:bg-neutral-800">
      with a wider gap
    </div>
  </NFlex>
</template>
