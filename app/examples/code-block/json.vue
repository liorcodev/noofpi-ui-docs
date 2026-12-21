<script setup lang="ts">
const response = {
  id: 42,
  name: 'Ada Lovelace',
  admin: true,
  manager: null,
  tags: ['math', 'engines']
};
</script>

<template>
  <NCodeBlock :json="response" title="Response" />
</template>
