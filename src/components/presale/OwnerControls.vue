<template>
  <div v-if="isOwner">
    <div class="mt-4">
      <h4 class="text-sm font-semibold text-yellow-300 mb-2">🔐 Debug Address</h4>
      <input
        :value="debugAddress"
        @input="$emit('update:debugAddress', ($event.target as HTMLInputElement).value)"
        type="text" placeholder="Enter Address" class="w-full p-2 bg-[#1f2235] border border-gray-600 rounded text-white" />
      <button @click="$emit('debugContract')" class="bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded mt-2">🧪 Debug Address</button>
    </div>

    <div class="mt-6 border-t border-gray-600 pt-4">
      <h4 class="text-sm font-semibold text-yellow-300 mb-2">🔐 Controles do Owner</h4>
      <div class="space-x-2">
        <button @click="$emit('enableClaim')" class="px-3 py-1 bg-blue-500 rounded">✅ Liberar Claim</button>
        <button @click="$emit('disableClaim')" class="px-3 py-1 bg-red-600 rounded">❌ Bloquear Claim</button>
      </div>
      <div class="space-x-2 mt-2">
        <button @click="$emit('openPresale')" class="px-3 py-1 bg-green-600 rounded">🟢 Abrir Pré-venda</button>
        <button @click="$emit('closePresale')" class="px-3 py-1 bg-yellow-600 rounded">🔒 Fechar Pré-venda</button>
      </div>
      <div class="space-x-2 mt-4">
        <button @click="$emit('advancePhase')" class="px-3 py-1 bg-teal-500 rounded">➡️ Avançar Fase</button>
        <button @click="$emit('withdrawRemainingTokens')" class="px-3 py-1 bg-purple-600 rounded">💰 Retirar Tokens</button>
      </div>
      <div class="space-x-2 mt-4">
        <button @click="$emit('withdrawBNB')" class="px-3 py-1 bg-orange-600 rounded">💵 Retirar BNB</button>
        <button @click="$emit('clearRaffleParticipants')" class="px-3 py-1 bg-gray-600 rounded">🧹 Limpar Sorteio</button>
      </div>
    </div>
    <p class="mt-4 text-xs text-gray-400 text-center">{{ status }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  isOwner: Boolean,
  status: String,
  debugAddress: String,
});

defineEmits([
  'update:debugAddress', 'debugContract',
  'enableClaim', 'disableClaim', 'openPresale', 'closePresale',
  'advancePhase', 'withdrawRemainingTokens', 'withdrawBNB', 'clearRaffleParticipants'
]);
</script>