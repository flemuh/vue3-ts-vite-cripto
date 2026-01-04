<template>
  <div class="w-full bg-[#181b2e] p-6 rounded-xl shadow-lg self-start">
    <h2 class="text-xl font-bold text-center text-green-400 mb-4">BUY BAGMAN PRESALE NOW</h2>

    <button @click="$emit('connectWallet')" class="w-full py-2 mb-4 bg-blue-600 hover:bg-blue-700 rounded">Connect MetaMask</button>
    <p class="text-xs text-center mb-4">Wallet: <span class="text-yellow-300">{{ userAddress || 'Not connected' }}</span></p>

    <div class="space-y-2 mb-4">
      <input
        :value="bnbAmount"
        @input="$emit('update:bnbAmount', ($event.target as HTMLInputElement).value)"
        @blur="$emit('calculatePreview')"
        type="text" placeholder="0.1"
        class="w-full p-2 bg-[#1f2235] border border-gray-600 rounded text-white" />
      <p v-if="tokenPreview !== '--'" class="mt-2 text-sm text-green-400">You will receive: {{ formatShort(tokenPreview) }} BMT</p>
      <button @click="$emit('buy')" class="w-full bg-green-600 hover:bg-green-700 py-2 rounded">Buy</button>
      <p v-if="statusMessage" class="text-yellow-300 text-center">{{ statusMessage }}</p>
    </div>

    <div v-if="showClaimButton" class="mt-4">
      <button @click="$emit('claim')" class="w-full py-2 bg-yellow-500 text-black rounded">🎁 Claim</button>
    </div>

    <div class="text-sm text-gray-300 space-y-1">
      <p>Tokens purchased: <span class="text-white">{{ formatShort(totalBought) }}</span></p>
      <p>Redeemed tokens: <span class="text-white">{{ formatShort(totalClaimed) }}</span></p>
      <p>Available for claim: <span class="text-white">{{ formatShort(claimableNow) }}</span></p>
    </div>

        <div v-if="vestings.length > 0 && isOwner" class="mt-4">
      <h3 class="text-md font-semibold text-gray-200 mb-2">Detalhes do Vesting:</h3>
      <table class="w-full text-sm text-gray-400">
        <thead>
          <tr class="border-b border-gray-700">
            <th class="py-2 text-left">Compra</th>
            <th class="py-2 text-left">Cliff Restante</th>
            <th class="py-2 text-left">Vesting (Tempo / Progresso)</th>
            <th class="py-2 text-right">Claimable</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(v, idx) in vestings" :key="idx" class="border-b border-gray-800 last:border-0">
            <td class="py-2">{{ formatUnits(v.totalBought, 18) }} BagMan</td>
            <td class="py-2">
              <span v-if="v.secondsToCliff === -1">Aguardando encerramento</span>
              <span v-else-if="v.secondsToCliff > 0">{{ formatTempoRestante(v.secondsToCliff) }}</span>
              <span v-else>Terminado</span>
            </td>
            <td class="py-2">
              <span v-if="v.secondsToCliff === 0">
                <span v-if="v.percentUnlocked < 100">
                  {{ formatTempoRestante(v.secondsInVesting) }} / {{ v.percentUnlocked.toFixed(1) }}%
                </span>
                <span v-else>Completo (100%)</span>
              </span>
              <span v-else>Aguardando Cliff</span>
            </td>
            <td class="py-2 text-right">{{ formatUnits(v.claimable, 18) }} BagMan</td>
          </tr>
        </tbody>
      </table>
    </div>

    <OwnerControls
      :is-owner="isOwner"
      :status="status"
      :debug-address="debugAddress"
      @update:debugAddress="val => $emit('update:debugAddress', val)"
      @debug-contract="$emit('debugContract')"
      @enable-claim="$emit('enableClaim')"
      @disable-claim="$emit('disableClaim')"
      @open-presale="$emit('openPresale')"
      @close-presale="$emit('closePresale')"
      @advance-phase="$emit('advancePhase')"
      @withdraw-remaining-tokens="$emit('withdrawRemainingTokens')"
      @withdraw-b-n-b="$emit('withdrawBNB')"
      @clear-raffle-participants="$emit('clearRaffleParticipants')"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { formatUnits } from 'ethers';
import OwnerControls from './OwnerControls.vue';

// Helper
function formatShort(n: any, decimals = 18, precision = 2) {
  if (n === '--' || n === null || n === undefined) return '--';
  try {
    const parsed = (typeof n === 'string' && n.includes('.')) ? parseFloat(n) : parseFloat(formatUnits(n, decimals));
    return parsed.toLocaleString('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision });
  } catch { return '--'; }
}

defineProps({
  userAddress: String, isOwner: Boolean, tokenPreview: String,
  statusMessage: String, status: String, showClaimButton: Boolean,
  totalBought: [String, Object], totalClaimed: [String, Object], claimableNow: [String, Object],
  vestings: { type: Array as PropType<any[]>, default: () => [] },
  bnbAmount: { type: String, required: true },
  debugAddress: { type: String, required: true },
});

// E as funções de formatação
function formatTempoRestante(segundos: number) {
  const min = Math.floor(segundos / 60);
  const sec = segundos % 60;
  return `${min}m ${sec}s`;
}

defineEmits([
  'connectWallet', 'calculatePreview', 'buy', 'claim',
  'update:bnbAmount', 'update:debugAddress',
  'debugContract', 'enableClaim', 'disableClaim', 'openPresale', 'closePresale',
  'advancePhase', 'withdrawRemainingTokens', 'withdrawBNB', 'clearRaffleParticipants'
]);
</script>