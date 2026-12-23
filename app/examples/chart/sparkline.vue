<script setup lang="ts">
const data = [12, 18, 15, 22, 19, 27, 31, 28, 36].map(value => ({
  revenue: value * 420,
  churn: 40 - value
}));
</script>

<template>
  <div class="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
    <NCard>
      <NKeyValue label="Revenue" value="$15,120" />
      <NChart
        type="sparkline"
        :data="data"
        :series="[{ key: 'revenue', label: 'Revenue', color: 'success' }]"
        curve
        label="Revenue trend"
      />
    </NCard>
    <NCard>
      <NKeyValue label="Churn" value="0.4%" />
      <NChart
        type="sparkline"
        :data="data"
        :series="[{ key: 'churn', label: 'Churn', color: 'error' }]"
        label="Churn trend"
      />
    </NCard>
  </div>
</template>
