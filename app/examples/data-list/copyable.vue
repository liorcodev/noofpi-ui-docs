<template>
  <NCard class="w-full max-w-md">
    <NDataList
      title="Contact"
      icon="i-lucide-mail"
      copy-color="neutral"
      copy-label="Copy value"
      :items="[
        { label: 'Email', value: 'jane@example.com', copyable: true },
        { label: 'Phone', value: '+1 555 0100', copyable: true },
        { label: 'City', value: 'Springfield' }
      ]"
    />
  </NCard>
</template>
