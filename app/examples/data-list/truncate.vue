<template>
  <div class="w-80 rounded-xl border border-neutral-300 p-4 dark:border-neutral-700">
    <NDataList
      title="Account"
      icon="i-lucide-user"
      truncate
      :items="[
        { label: 'Name', value: 'Jane Doe' },
        { label: 'Email', value: 'jane.doe.with.a.very.long.address@example-company-domain.com' },
        { label: 'Address', value: '1234 Extremely Long Street Name, Apartment 56B, Springfield' }
      ]"
    />
  </div>
</template>
