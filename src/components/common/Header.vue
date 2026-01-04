<template>
  <header class="w-full bg-[#0f1119] px-6 py-4 z-50">
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      <div class="text-lg font-extrabold text-green-400 tracking-widest">BagMan</div>

      <nav class="flex flex-wrap items-center gap-4 text-sm md:text-base">

        <router-link
          to="/launch"
          class="transition hover:text-yellow-400"
          active-class="text-yellow-400 font-bold"
        >
          Home
        </router-link>

        <router-link
          to="/whitepaper"
          class="transition hover:text-yellow-400"
          active-class="text-yellow-400 font-bold"
        >
          Whitepaper
        </router-link>


        <router-link
          to="/bagnomics"
          class="transition hover:text-yellow-400"
          active-class="text-yellow-400 font-bold"
        >
          BagNomics
        </router-link>

        <router-link
          to="/roadmap"
          class="transition hover:text-yellow-400"
          active-class="text-yellow-400 font-bold"
        >
          Roadmap
        </router-link>

        <router-link
          to="/howtobuy"
          class="transition px-4 py-1 rounded font-semibold text-white bg-green-500 hover:bg-green-400 hover:text-white hover:brightness-110"
          active-class="bg-yellow-400 text-black shadow-md"
        >
          How to Buy
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
// Nenhuma lógica por enquanto
</script>