<template>
  <div class="px-4 pt-8">
    <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

      <PresaleStatus
        :phase="phase"
        :formatted-percent-sold="formattedPercentSold"
        :formatted-phase-limit="formattedPhaseLimit"
        :formatted-tokens-sold="formattedTokensSold"
      />

      <PresaleInteraction
        :user-address="userAddress"
        :is-owner="isOwner"
        :token-preview="tokenPreview"
        :status-message="statusMessage"
        :status="status"
        :show-claim-button="showClaimButton"
        :total-bought="totalBought"
        :total-claimed="totalClaimed"
        :claimable-now="claimableNow"
        :vestings="vestings"
        v-model:bnbAmount="bnbAmount"
        v-model:debugAddress="debugAddress"
        @connect-wallet="initWallet"
        @calculate-preview="calcularTokensPreviewHandler"
        @buy="buy"
        @claim="claim"
        @debug-contract="debugContrato"
        @enable-claim="enableClaim"
        @disable-claim="disableClaim"
        @open-presale="openPresale"
        @close-presale="closePresale"
        @advance-phase="advancePhase"
        @withdraw-remaining-tokens="withdrawRemainingTokens"
        @withdraw-b-n-b="withdrawBNB"
        @clear-raffle-participants="clearRaffleParticipants"
      />

    </div>
  </div>
</template>

<script setup lang="ts">
// O script permanece exatamente o mesmo, não precisa de alterações.
// --- IMPORTS ---
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { ethers, BrowserProvider, Contract, WebSocketProvider, formatUnits } from 'ethers';
import PresaleStatus from '@/components/presale/PresaleStatus.vue';
import PresaleInteraction from '@/components/presale/PresaleInteraction.vue';
import { usePhaseStore } from '@/functions/phaseStore';
import { presaleAddress } from '@/constants/addresses';
import { testnetProvider, BSC_TESTNET_WSS } from '@/constants/providers';
import { loadPresaleAbi } from '@/functions/loadAbi';
import { startListening } from '@/functions/useContractEvents';
import { connectWallet } from '@/functions/connectWallet';
import { calcularTokensPreview, buyTokens, calcularValidacaoCompra } from '@/functions/tokenPurchase';
import { claimTokens } from '@/functions/tokenClaim';
import {
  enableClaim as runEnableClaim, disableClaim as runDisableClaim, openPresale as runOpenPresale,
  closePresale as runClosePresale, advancePhase as runAdvancePhase, withdrawRemainingTokens as runWithdrawRemainingTokens,
  withdrawBNB as runWithdrawBNB, clearRaffleParticipants as runClearRaffleParticipants
} from '@/functions/ownerControls';
import { debugContrato as runDebugContrato } from '@/functions/debugContrato';
import { atualizarStatus } from '@/functions/tokenStatus';

// --- STORE E ESTADO ---
const phase = usePhaseStore();
const contract = ref<Contract | null>(null);
const contractRead = ref<Contract | null>(null);
const signer = ref<any>(null);
const userAddress = ref('');
const isOwner = ref(false);
const bnbAmount = ref('');
const debugAddress = ref('');
const status = ref('');
const statusMessage = ref('');
const tokenPreview = ref('--');
const totalBought = ref<any>('--');
const totalClaimed = ref<any>('--');
const claimableNow = ref<any>('--');
const vestings = ref<any[]>([]);
const showClaimButton = ref(false);
let stopListening: (() => void) | null = null;
let statusInterval: ReturnType<typeof setInterval> | null = null;


// ✅ AJUSTADO: Esta propriedade agora busca o limite da fase anterior na store
const phaseStart = computed(() => {
  const index = phase.phaseIndex;

  // A primeira fase (índice 0) sempre começa do zero.
  if (index <= 0) {
    return 0n;
  }

  // O início da fase atual é o limite final da fase anterior.
  // Usamos a nova array 'allPhaseLimitsRaw' para cálculos precisos.
  const previousPhaseLimit = phase.allPhaseLimitsRaw[index - 1];

  return BigInt(previousPhaseLimit || 0n);
});

// ✅ AJUSTADO: Esta propriedade agora usa o novo 'phaseStart' dinâmico
const formattedPercentSold = computed(() => {
  const sold = BigInt(phase.tokensSold || 0n);
  const limit = BigInt(phase.phaseLimit || 0n);
  const start = phaseStart.value; // Usa a propriedade computada acima

  const soldInPhase = sold - start;
  const totalInPhase = limit - start;

  if (totalInPhase <= 0n || soldInPhase < 0n) {
    return 0.0;
  }

  // Cálculo de porcentagem
  const percent = (Number(soldInPhase * 10000n) / Number(totalInPhase)) / 100;

  if (percent >= 100) return 100.0;
  // Mostra 1.0% se a venda tiver começado mas for menor que 1%
  if (percent > 0 && percent < 1) return 1.0;

  return percent;
});

const formattedPhaseLimit = computed(() => formatShortHelper(phase.phaseLimit));
const formattedTokensSold = computed(() => formatShortHelper(phase.tokensSold));

// --- HELPERS ---
function formatShortHelper(n: any, decimals = 18, precision = 2) {
  if (n === '--' || n === null || n === undefined) return '--';
  try {
    const parsed = (typeof n === 'string' && n.includes('.')) ? parseFloat(n) : parseFloat(formatUnits(n, decimals));
    return parsed.toLocaleString('en-US', { minimumFractionDigits: precision, maximumFractionDigits: precision });
  } catch { return '--'; }
}

// --- LÓGICA DE ATUALIZAÇÃO E AÇÕES ---
async function atualizarStatusHandler() {
  await atualizarStatus({
    contract: contractRead.value, userAddress: userAddress.value, rpcProvider: testnetProvider,
    fetchPhaseProgress: () => phase.fetchPhaseProgress(contractRead.value!, testnetProvider),
    setVestings: (v) => (vestings.value = v),
    setTotals: (data) => {
      totalBought.value = data.totalBought;
      totalClaimed.value = data.totalClaimed;
      claimableNow.value = data.claimableNow;
    },
    setShowClaimButton: (enabled) => (showClaimButton.value = enabled),
  });
}

const handleBlockchainUpdate = () => {
  if (contractRead.value) {
    console.log('🔄 Evento da blockchain recebido! Atualizando dados...');
    phase.fetchPhaseProgress(contractRead.value, testnetProvider);
    if (userAddress.value) {
      console.log('... atualizando também os dados do usuário conectado.');
      atualizarStatusHandler();
    }
  }
};

async function initWallet() {
  const result = await connectWallet('testnet');
  if (!result) return;
  signer.value = result.signer;
  userAddress.value = result.address;
  contract.value = result.contract;
  contractRead.value = result.contractRead;
  isOwner.value = result.isOwner;
  await atualizarStatusHandler();
}

async function calcularTokensPreviewHandler() {
  tokenPreview.value = await calcularTokensPreview({ contract: contractRead.value, bnbAmount: bnbAmount.value });
}

async function buy() {
  const isValid = await calcularValidacaoCompra({ contract: contractRead.value, userAddress: userAddress.value, signer: signer.value, bnbAmount: bnbAmount.value, setStatusMessage: (msg) => (statusMessage.value = msg) });
  if (!isValid) return;
  await buyTokens({ contract: contract.value, signer: signer.value, userAddress: userAddress.value, bnbAmount: bnbAmount.value, onStatusChange: (msg) => (statusMessage.value = msg) });
  await atualizarStatusHandler();
}

async function claim() {
  await claimTokens({ contract: contract.value, onStatusChange: (msg) => (status.value = msg), atualizarStatus: atualizarStatusHandler });
}

function debugContrato() {
  if (!isOwner.value || !contractRead.value || !debugAddress.value) return;
  runDebugContrato(contractRead.value, debugAddress.value);
}

const enableClaim = () => runEnableClaim(contract.value, (msg) => (status.value = msg));
const disableClaim = () => runDisableClaim(contract.value, (msg) => (status.value = msg));
const openPresale = () => runOpenPresale(contract.value, (msg) => (status.value = msg));
const closePresale = () => runClosePresale(contract.value, (msg) => (status.value = msg));
const advancePhase = async () => runAdvancePhase(contract.value, (msg) => (status.value = msg));
const withdrawRemainingTokens = () => runWithdrawRemainingTokens(contract.value, (msg) => (status.value = msg));
const withdrawBNB = () => runWithdrawBNB(contract.value, (msg) => (status.value = msg));
const clearRaffleParticipants = () => runClearRaffleParticipants(contract.value, (msg) => (status.value = msg));

// --- LIFECYCLE HOOKS ---
onMounted(async () => {
  const result = await loadPresaleAbi(presaleAddress);
  if (result) {
    contractRead.value = new ethers.Contract(presaleAddress, result.abi, testnetProvider);
    await phase.fetchPhaseProgress(contractRead.value, testnetProvider);
    const wsProvider = new WebSocketProvider(BSC_TESTNET_WSS);
    const eventContract = new ethers.Contract(presaleAddress, result.abi, wsProvider);
    stopListening = startListening(eventContract, handleBlockchainUpdate, handleBlockchainUpdate);
  }
  statusInterval = setInterval(() => {
    if (userAddress.value && contractRead.value) {
      atualizarStatusHandler();
    }
  }, 15000);
});

// Em HomeView.vue

onUnmounted(() => {
  // Verificação mais segura: só executa se stopListening for do tipo 'function'
  if (typeof stopListening === 'function') {
    console.log('⏹️ Parando de ouvir eventos da blockchain.');
    stopListening();
  }
  // Limpa o intervalo também
  if (statusInterval) {
    clearInterval(statusInterval);
    stopListening();
  }
});

</script>