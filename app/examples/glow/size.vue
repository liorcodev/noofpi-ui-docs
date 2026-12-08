<template>
  <div class="flex flex-wrap items-center justify-center gap-12 p-10">
    <NGlow :effects="['glow']" :size="1.3">
      <NAvatar alt="Small reach" text="1.3" size="xl" />
    </NGlow>
    <NGlow :effects="['glow']" :size="2">
      <NAvatar alt="Larger reach" text="2" size="xl" />
    </NGlow>
    <NGlow :effects="['glow']" :size="2" :blur="40" color="success">
      <NAvatar alt="Softer" text="40" size="xl" />
    </NGlow>
  </div>
</template>
