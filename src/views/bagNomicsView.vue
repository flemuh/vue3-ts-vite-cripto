<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0f1119] to-[#1d2030] text-white">
    <div class="max-w-4xl mx-auto px-4 py-12">
      <h1 class="text-3xl font-bold mb-8 text-green-400">📦 BagNomics</h1>

      <ul class="space-y-3 text-sm mb-10">
        <li>Total supply: <strong>30 Trillion</strong></li>
        <li>🔸 Liquidity: 35%</li>
        <li>🔸 Marketing & Ecossistema: 25%</li>
        <li>🔸 Presale: 10%</li>
        <li>🔸 Burn: 10%</li>
        <li>🔸 Charity: 10%</li>
        <li>🔸 Team / Devs: 5%</li>
        <li>🔸 Airdrops: 5%</li>
      </ul>

      <div class="bg-[#1f2235] rounded p-6 shadow-md">
        <PieChart :chart-data="chartData" :chart-options="chartOptions" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PieChart from '@/components/charts/PieChart.vue'; // Verifique o caminho
import { ref } from 'vue';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, ArcElement);

const chartData = ref({
  labels: ['Liquidity', 'Marketing', 'Presale', 'Burn', 'Charity', 'Team/Devs', 'Airdrops'],
  datasets: [
    {
      // ✅ AJUSTADO: Dados correspondem a 100%
      data: [35, 25, 10, 10, 10, 5, 5],
      backgroundColor: ['#34d399', '#f97316', '#facc15', '#ef4444', '#a855f7', '#60a5fa', '#3b82f6'],
      borderColor: '#1f2937',
      borderWidth: 1
    }
  ]
});

const chartOptions = ref({ /* ... seu objeto de opções ... */ });
</script>