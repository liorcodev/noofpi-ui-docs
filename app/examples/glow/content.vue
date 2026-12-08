<template>
  <div class="flex flex-wrap items-center justify-center gap-12 p-10">
    <NGlow :effects="['shine']" shape="rounded">
      <NButton label="Shine" size="lg" />
    </NGlow>
    <NGlow :effects="['spotlight']" shape="rounded">
      <NButton label="Hover me" size="lg" />
    </NGlow>
    <NGlow :effects="['glow', 'gradient', 'ring', 'sparkles', 'shine']" ring-style="conic">
      <NAvatar alt="Combined" text="All" size="xl" />
    </NGlow>
  </div>
</template>
