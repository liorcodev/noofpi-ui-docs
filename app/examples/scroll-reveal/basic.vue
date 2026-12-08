<template>
  <div class="space-y-24 py-24">
    <NScrollReveal>
      <NCard>
        <template #header>
          <h3 class="font-semibold">Slides up</h3>
        </template>
        The default effect, as the card comes into view.
      </NCard>
    </NScrollReveal>
    <NScrollReveal effect="fade" :delay="150">
      <NCard>
        <template #header>
          <h3 class="font-semibold">Fades in</h3>
        </template>
        With a delay of 150 ms.
      </NCard>
    </NScrollReveal>
  </div>
</template>
