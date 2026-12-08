<template>
  <div class="py-24">
    <NScrollReveal effect="blur" :once="false" :duration="800">
      <NCard>
        <template #header>
          <h3 class="font-semibold">Comes and goes</h3>
        </template>
        It hides again when it leaves the view.
      </NCard>
    </NScrollReveal>
  </div>
</template>
