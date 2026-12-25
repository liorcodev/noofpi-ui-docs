<script setup lang="ts">
const items = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' }
];

const checked = ref(['email']);
const choice = ref('email');
</script>

<template>
  <div class="flex flex-wrap gap-10">
    <NCheckboxGroup v-model="checked" glass :items="items" />
    <NRadioGroup v-model="choice" glass :items="items" />
    <NRadioGroup v-model="choice" glass buttons orientation="horizontal" :items="items" />
  </div>
</template>
