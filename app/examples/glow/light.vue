<template>
  <div class="flex flex-wrap items-center justify-center gap-12 p-10">
    <NGlow :effects="['gradient']" :colors="['primary', 'secondary', 'info']">
      <NAvatar alt="Gradient" text="G" size="xl" />
    </NGlow>
    <NGlow :effects="['aurora']" :colors="['success', 'info', 'secondary']" :size="2">
      <NAvatar alt="Aurora" text="A" size="xl" />
    </NGlow>
    <NGlow :effects="['blur', 'glow']" color="warning">
      <NAvatar alt="Blur" text="B" size="xl" />
    </NGlow>
  </div>
</template>
