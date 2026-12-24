<template>
  <div class="mx-auto flex max-w-sm flex-col gap-10 py-6">
    <NGlow block shape="rounded">
      <NButton block size="lg" label="Get started" />
    </NGlow>
    <NGlow block shape="rounded" :effects="['ring']">
      <NButton block size="lg" label="Upgrade" />
    </NGlow>
  </div>
</template>
