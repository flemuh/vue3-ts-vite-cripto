<template>
  <div class="space-y-6">
    <p class="text-center text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-pink-500 drop-shadow-lg animate-pulse">
      The Meme Coin Foundry
    </p>

    <div class="flex justify-center">
      <img src="@/assets/token-art.png" alt="Token ART" class="w-full max-w-[200px] md:max-w-[250px] lg:max-w-[300px] mx-auto rounded-xl object-contain" />
    </div>

    <h2 class="text-xl font-bold text-center text-green-400 mb-4">STAGE {{ phase.phaseIndex + 1 }}</h2>
    <div class="w-full bg-gray-800 rounded-full h-6 relative overflow-hidden shadow-inner">
      <span class="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow z-10">
        {{ formattedPercentSold.toFixed(1) }}%
      </span>
      <div
        class="h-full rounded-full transition-all duration-1000 ease-in-out relative overflow-hidden animate-pulse"
        :style="{
          width: formattedPercentSold + '%',
          minWidth: formattedPercentSold < 1 ? '4px' : undefined,
          backgroundColor: '#22c55e'
        }"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 animate-pulse z-0"></div>
      </div>
    </div>

    <p>Stage Limit Tokens: {{ formattedPhaseLimit }}</p>
    <p>Tokens Sold: {{ formattedTokensSold }}</p>
    <p class="text-sm">Tokens available in contract : <span class="text-white">{{ formatShort(phase.contractTokenBalance) }}</span></p>
    <div class="mt-1 text-sm leading-tight flex items-center gap-2">
      <p>Total Raised: ${{ Number(phase.soldUsd).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { formatUnits } from 'ethers';

// Helper local ou importado de utils
function formatShort(n: any, decimals = 18, precision = 2) {
  if (n === '--' || n === null || n === undefined) return '--';
  try {
    const parsed = (typeof n === 'string' && n.includes('.')) ? parseFloat(n) : parseFloat(formatUnits(n, decimals));
    return parsed.toLocaleString('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision });
  } catch { return '--'; }
}

defineProps({
  phase: { type: Object as PropType<any>, required: true },
  formattedPercentSold: { type: Number, required: true },
  formattedPhaseLimit: { type: String, required: true },
  formattedTokensSold: { type: String, required: true },
});
</script>