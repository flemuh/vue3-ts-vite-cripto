import { defineStore } from 'pinia'
import { ref } from 'vue'
import { formatUnits } from 'ethers'
import type { Contract } from 'ethers'

export const usePhaseStore = defineStore('phase', () => {
  const tokensSold = ref<bigint>(0n)
  const phaseLimit = ref<bigint>(1n)
  const phaseIndex = ref<number>(0)
  const progressPercent = ref<number>(0)
  const contractTokenBalance = ref<bigint>(0n)

  // Novos estados para arrecadação
  const maxCap = ref<string>('0')
  const softCap = ref<string>('0')
  const soldUsd = ref<string>('0')
  const capUsd = ref<string>('0')
  const percentRaised = ref<number>(0)

  const allPhaseLimits = ref<string[]>([])
  const allPhaseLimitsRaw = ref<bigint[]>([])

  // Função para buscar os limites de todas as fases
  async function fetchAllPhaseLimits(contract: Contract) {
    console.log('📊 fetchAllPhaseLimits [STORE] chamado')
    try {
      const limitsBigIntArray = await contract.getAllPhaseTokenLimits();

      // Preenche as duas arrays de estado
      allPhaseLimitsRaw.value = limitsBigIntArray;
      allPhaseLimits.value = limitsBigIntArray.map((limit: bigint) =>
        formatUnits(limit, 18)
      );

    } catch (err) {
      console.error('❌ Erro em fetchAllPhaseLimits [STORE]:', err)
    }
  }

  // Função interna para buscar arrecadação
  async function fetchArrecadaca(contract: Contract) {
    try {
      const totalRaw = await contract.totalUsdRaised()
      const maxRaw = await contract.HARDCAP_USD()
      const softRaw = await contract.SOFTCAP_USD()

      const total = formatUnits(totalRaw, 18)
      const max = formatUnits(maxRaw, 18)
      const soft = formatUnits(softRaw, 18)

      return {
        max,
        soft,
        sold: total,
        cap: max,
        percent: Math.min(100, (parseFloat(total) / parseFloat(max)) * 100)
      }
    } catch (err) {
      console.error('Erro ao buscar arrecadação:', err)
      return {
        max: '0',
        soft: '0',
        sold: '--',
        cap: '--',
        percent: 0
      }
    }
  }

  async function fetchPhaseProgress(contract: Contract, signerOrProvider: any) {
    console.log('🔁 fetchPhaseProgress [STORE] chamado')
    try {
      if (!contract || !signerOrProvider) return

      const connected = contract.runner ? contract : contract.connect(signerOrProvider)

      // Dados da fase
      const [index, limit, sold] = await connected.getPhaseProgress()

      phaseIndex.value = Number(index)
      phaseLimit.value = BigInt(limit)
      tokensSold.value = BigInt(sold)

      progressPercent.value = Number((tokensSold.value * 10000n) / phaseLimit.value) / 100

      const tokenBal = await connected.getTokenBalance()

      contractTokenBalance.value = BigInt(tokenBal) - BigInt(sold)

      if (allPhaseLimits.value.length === 0) {
        await fetchAllPhaseLimits(connected);
      }

      // Dados de arrecadação integrados
      const arrecadado = await fetchArrecadaca(connected)
      maxCap.value = arrecadado.max
      softCap.value = arrecadado.soft
      soldUsd.value = arrecadado.sold
      capUsd.value = arrecadado.cap
      percentRaised.value = arrecadado.percent

    } catch (err) {
      console.error('❌ Erro em fetchPhaseProgress [STORE]:', err)
    }
  }

  return {
    tokensSold,
    phaseLimit,
    phaseIndex,
    progressPercent,
    contractTokenBalance,

    // Novos estados para arrecadação
    maxCap,
    softCap,
    soldUsd,
    capUsd,
    percentRaised,
    allPhaseLimits,
    allPhaseLimitsRaw,
    fetchAllPhaseLimits,
    fetchPhaseProgress
  }
})
