<template>
  <NSection title="Custom slots">
    <template #icon>
      <NAvatar alt="Jane Doe" text="JD" />
    </template>
    <template #eyebrow>
      <NBadge label="New" variant="soft" />
    </template>
    <template #description>
      Slots replace the <strong>icon</strong>, the <strong>eyebrow</strong> and the
      <strong>description</strong>.
    </template>
  </NSection>
</template>
