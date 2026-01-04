<template>
  <div class="min-h-screen flex flex-col bg-gradient-to-b from-[#0f1119] to-[#1d2030] text-white">
    <Header />

    <main class="flex-1">
      <router-view />
    </main>

  </div>
</template>

<script setup lang="ts">
import Header from '@/components/common/Header.vue';
</script>