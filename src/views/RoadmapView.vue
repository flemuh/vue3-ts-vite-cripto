<template>
  <div class="min-h-screen bg-gradient-to-b from-[#0f1119] to-[#1d2030] text-white px-6 py-12">

    <div class="max-w-5xl mx-auto">
      <h1 class="text-3xl font-bold text-green-400 mb-16 text-center">Roadmap</h1>

      <div class="relative flex flex-col items-center">
        <!-- Vertical line -->
        <div class="absolute w-1 bg-green-500 h-full left-1/2 transform -translate-x-1/2 z-0"></div>

        <!-- Phases -->
        <div
          v-for="(fase, i) in fases"
          :key="i"
          class="w-full flex flex-col items-center z-10 relative mb-16"
        >
          <!-- Circle with Quarter label -->
          <div class="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg z-10">
            {{ fase.etapa }}
          </div>

          <!-- Phase Card -->
          <div
            class="mt-4 w-full md:w-2/3 bg-[#1f2235] border border-green-700 rounded-lg p-6 shadow-xl text-left"
          >
            <h3 class="text-xl font-bold text-yellow-300 mb-2">{{ fase.titulo }}</h3>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li
                v-for="(item, idx) in fase.itens"
                :key="idx"
                v-html="item"
              ></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const fases = [
  {
    etapa: 'Q0',
    titulo: 'Creation & Infrastructure',
    itens: [
      '✔️ Social accounts (X, Telegram, Discord)',
      '✔️ Deployment of <strong>BagManToken</strong> (30T supply)',
      '✔️ Presale launch with <strong>10 phases</strong>, cliff and vesting',
      '✔️ Website with MetaMask integration and purchase panel',
      '✔️ Allocation of <strong>10%</strong> of the supply to the Presale',
      '✔️ Allocation of <strong>5%</strong> to the team (vested)',
      '✔️ Allocation of <strong>35%</strong> to the Liquidity pancakeswap',
      '✔️ Allocation of <strong>25%</strong> to the Marketing & Ecossistema',
      '✔️ Allocation of <strong>10%</strong> burn',
      '✔️ Allocation of <strong>5%</strong> airdrop',
      '✔️ Allocation of <strong>10%</strong> future charity',
      '✔️ Verified contracts on BscScan',
    ]
  },
  {
    etapa: 'Q1',
    titulo: 'Presale',
    itens: [
      '✔️ Launch of presale with 10 phases',
      '📣 Initial marketing campaign',
      '✔️ Dashboard with real-time phase tracking',
      '📦 Continuous marketing push',
      '✅ Ownership renouncement after presale ends'
    ]
  },
  {
    etapa: 'Q2',
    titulo: 'Marketing & Promotion',
    itens: [
      '📣 Crypto influencers & partnerships',
      '🌍 Ads in DApps and CoinMarketCap',
      '👥 Airdrop and community engagement'
    ]
  },
  {
    etapa: 'Q3',
    titulo: 'Presale Close',
    itens: [
      '⛔ Presale ends',
      '📦 Vesting unlocks individually',
    ]
  },
  {
    etapa: 'Q4',
    titulo: 'DEX Launch',
    itens: [
      '🟢 Listing on DEX - <strong>50% of presale funds used for liquidity</strong>',
      '🔐 Liquidity locked',
      '📈 Price above presale average',
      '📢 Post-listing marketing'
    ]
  },
  {
    etapa: 'Q5',
    titulo: 'Visibility & Community',
    itens: [
      '📌 CoinMarketCap and CoinGecko listings',
      '🏱 Holder reward campaigns',
    ]
  },
  {
    etapa: 'Q6',
    titulo: 'CEX Listings',
    itens: [
      '📬 Apply to Gate.io, MEXC, KuCoin, Binance',
      '🏛️ 41% of supply allocated to CEX',
      '🎯 Launchpads and strategic partners'
    ]
  },
  {
    etapa: 'Q7',
    titulo: 'Sustainability & Future',
    itens: [
      '🔥 Monthly burns',
      '🗭️ Community governance',
      '🚀 New use cases for BagMan'
    ]
  }
];
</script>
