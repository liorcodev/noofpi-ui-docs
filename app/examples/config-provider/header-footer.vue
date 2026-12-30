<template>
  <NConfigProvider
    :header="{ navAlign: 'center', shadow: 'sm' }"
    :footer="{ copyrightAlign: 'center' }"
  >
    <div class="w-full">
      <NHeader
        title="Acme"
        to="#"
        :items="[
          { label: 'Home', to: '#home' },
          { label: 'Pricing', to: '#pricing' }
        ]"
      />
      <NFooter copyright="© 2026 Acme" />
    </div>
  </NConfigProvider>
</template>
