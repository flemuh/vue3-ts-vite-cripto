<!-- src/components/PieChart.vue -->
<template>
  <div class="w-full max-w-[500px] mx-auto">
  <Pie :data="chartData" :options="chartOptions" />
</div>

</template>

<script setup lang="ts">
import { Pie } from 'vue-chartjs';
import type { ChartData, ChartOptions } from 'chart.js';

defineProps<{
  chartData: ChartData<'pie'>;
  chartOptions: ChartOptions<'pie'>;
}>();
</script>
