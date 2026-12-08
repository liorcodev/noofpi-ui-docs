<template>
  <div class="flex flex-wrap items-center justify-center gap-12 p-10">
    <NGlow :effects="['sparkles']" :sparkle-count="10">
      <NAvatar alt="Plus" text="+" size="xl" />
    </NGlow>
    <NGlow :effects="['sparkles']" sparkle-shape="star" :seed="7" :size="2">
      <NAvatar alt="Stars" text="★" size="xl" />
    </NGlow>
    <NGlow :effects="['particles']" color="warning" :particle-count="16">
      <NAvatar alt="Particles" text="P" size="xl" />
    </NGlow>
  </div>
</template>
