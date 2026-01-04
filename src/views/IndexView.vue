<!-- PresaleLaunchPage.vue -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const targetDate = new Date()
targetDate.setFullYear(2025, 9, 9); // 9 de Outubro de 2025
targetDate.setUTCHours(22, 0, 0, 0); // 18:00 EDT = 22:00 UTC

const countdown = ref({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0
})

function updateCountdown() {
  const now = new Date().getTime()
  const distance = targetDate.getTime() - now

  if (distance > 0) {
    countdown.value.days = Math.floor(distance / (1000 * 60 * 60 * 24))
    countdown.value.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    countdown.value.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
    countdown.value.seconds = Math.floor((distance % (1000 * 60)) / 1000)
  } else {
    countdown.value = { days: 0, hours: 0, minutes: 0, seconds: 0 }
    clearInterval(interval)
    console.log('xd')
    router.push('/launch')
  }
}

let interval: number

onMounted(() => {
  updateCountdown()
  interval = setInterval(updateCountdown, 1000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>
<template>
  <div class="presale-container">
    <h1>🚀 Pre-sale launching soon</h1>
    <p>The official token pre-sale starts on <strong>July 25 at 6:00 PM (UTC-3)</strong>.<br />
       Get ready to join early!</p>

    <div class="countdown">
      <span>{{ countdown.days }}d</span>
      <span>{{ countdown.hours }}h</span>
      <span>{{ countdown.minutes }}m</span>
      <span>{{ countdown.seconds }}s</span>
    </div>
  </div>
</template>

<style scoped>
.presale-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(to bottom, #0f1119, #1d2030);
  color: #ffffff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 2rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #00ffaa;
}

p {
  font-size: 1.2rem;
  color: #ccc;
  margin-bottom: 1.5rem;
}

.countdown {
  font-size: 1.8rem;
  display: flex;
  gap: 1rem;
  color: #00ffaa;
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem 2rem;
  border-radius: 1rem;
  box-shadow: 0 0 10px #00ffaa44;
}
</style>