<template>
  <div class="flex flex-wrap items-center justify-center gap-12 p-10">
    <NGlow :effects="['ring']">
      <NAvatar alt="Pulse" text="P" size="xl" />
    </NGlow>
    <NGlow :effects="['ring']" ring-style="conic" :ring-gap="6" :ring-width="4">
      <NAvatar alt="Conic" text="C" size="xl" />
    </NGlow>
    <NGlow :effects="['orbit']" :orbit-gap="12">
      <NAvatar alt="Orbit" text="O" size="xl" />
    </NGlow>
  </div>
</template>
