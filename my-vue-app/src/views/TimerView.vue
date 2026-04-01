<template>
  <div class=" app-container" >
    <button class="back-btn" @click="goBack">← 返回主页</button>
    <div class="panel display-panel">
      <div class="clock-screen">
        <div class="digital-clock">

          <div v-for="(char, index) in formattedTime" :key="index" class="digit-box">
            <span class="bg">{{ char === ':' || char === ' ' ? ':' : '8' }}</span>
            <span class="fg" :class="{ 'digit-one': char === '1' }">{{ char }}</span>

          </div>
        </div>
      </div>
    </div>


    <div class="panel input-panel" :class="{ disabled: isRunning }">
      <div class="input-group">
        <label>时</label>
        <div class="input-box">
          <input type="number" v-model.number="inputHours" min="0" max="23" :disabled="isRunning" />
        </div>
      </div>
      <span class="colon">:</span>
      <div class="input-group">
        <label>分</label>
        <div class="input-box">
          <input type="number" v-model.number="inputMinutes" min="0" max="59" :disabled="isRunning" />
        </div>
      </div>
      <span class="colon">:</span>
      <div class="input-group">
        <label>秒</label>
        <div class="input-box">
          <input type="number" v-model.number="inputSeconds" min="0" max="59" :disabled="isRunning" />
        </div>
      </div>
    </div>

    <div class="controls">

      <button
        class="btn-play"
        :class="{ playing: isRunning }"
        :disabled="!canStart"
        @click="toggleTimer"
      >
        <svg v-if="!isRunning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
      </button>

      <button class="btn-reset" @click="resetTimer">

        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => router.push('/')

const inputHours = ref(0)
const inputMinutes = ref(0)
const inputSeconds = ref(0)

const timeLeft = ref(0)
const isRunning = ref(false)
let timerInterval = null

const clamp = (value, min, max) => Math.min(Math.max(value ?? 0, min), max)

watch([inputHours, inputMinutes, inputSeconds], () => {
  inputHours.value = clamp(inputHours.value, 0, 23)
  inputMinutes.value = clamp(inputMinutes.value, 0, 59)
  inputSeconds.value = clamp(inputSeconds.value, 0, 59)
})

const formattedTime = computed(() => {
  let totalSeconds = timeLeft.value;
  if (!isRunning.value && timeLeft.value === 0) {
     totalSeconds = (inputHours.value || 0) * 3600 + (inputMinutes.value || 0) * 60 + (inputSeconds.value || 0);
  }
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const s = String(totalSeconds % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
})

const canStart = computed(() => {
  const inputTotal = (inputHours.value || 0) * 3600 + (inputMinutes.value || 0) * 60 + (inputSeconds.value || 0)
  return isRunning.value || timeLeft.value > 0 || inputTotal > 0
})

const toggleTimer = () => {
  if (isRunning.value) {
    clearInterval(timerInterval)
    isRunning.value = false
  } else {
    if (timeLeft.value === 0) {
      timeLeft.value = (inputHours.value || 0) * 3600 + (inputMinutes.value || 0) * 60 + (inputSeconds.value || 0)
    }
    
    if (timeLeft.value > 0) {
      isRunning.value = true
      timerInterval = setInterval(() => {
        if (timeLeft.value > 0) {
          timeLeft.value--
        } else {
          clearInterval(timerInterval)
          isRunning.value = false
        }
      }, 1000)
    }
  }
}

const resetTimer = () => {
  clearInterval(timerInterval)
  isRunning.value = false
  timeLeft.value = 0
  inputHours.value = 0
  inputMinutes.value = 0
  inputSeconds.value = 0
}

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
@import '../assets/Background.css';

@font-face {
  font-family: 'Digital7';
  src: url('../assets/DS-DIGII.TTF') format('truetype');
}

.back-btn {
  position: absolute;
  top: 30px;
  left: 30px;
  z-index: 9999;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  color: #333;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.back-btn:hover {
  background: #3eb595;
  color: white;
}

/* .timer-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #e9f5cd 0%, #cfebe2 100%);
  gap: 30px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  margin: -8px;  消除默认 margin 造成的微小滚动条
} 
*/

.panel {
  background-color: #f1f6ea;
  border-radius: 40px;
  box-shadow: inset 0 0 0 4px #ffffff, 0 8px 20px rgba(0,0,0,0.05);
  border: 4px solid #fff;
  width: 600px;
  max-width: 90vw;
  display: flex;
  justify-content: center;
  align-items: center;
}

.display-panel {
  padding: 20px 25px;
}

.clock-screen {
  width: 110%;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dfe6e2;
  border-radius: 20px;
  padding: 20px 0;
  box-shadow: 
    inset 0 6px 10px rgba(0, 0, 0, 0.08), 
    inset 0 1px 4px rgba(0, 0, 0, 0.05),
    0 1px 0 rgba(255, 255, 255, 1);
}

.digital-clock {
  display: flex; 
  font-family: 'Digital7', monospace;  
  font-size: 6.5rem; 
  gap: 8px; 
}

.digit-box {
  position: relative;
  display: inline-flex;
}

.bg {
  color: rgba(47, 79, 79, 0.1); 
}

.fg {
  color: #2f4f4f;
  position: absolute;
  top: 0;
  right: 0; 
  white-space: pre; 
}

.fg.digit-one {
  right: -0.04em;
}

.input-panel {
  padding: 20px 40px;
  gap: 30px;
}

.input-panel.disabled {
  opacity: 0.7;
  pointer-events: none;
}

.input-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.input-group label {
  font-size: 1rem;
  color: #8c9e99;
}

.input-box {
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  width: 90px;
  height: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.input-box input {
  width: 100%;
  height: 100%;
  border: none;
  background: transparent;
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  color: #3b4f4f;
  outline: none;
  appearance: textfield;
  -moz-appearance: textfield;
}

.input-box input::-webkit-outer-spin-button,
.input-box input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.colon {
  font-size: 2.5rem;
  font-weight: bold;
  color: #8c9e99;
  margin-top: 35px;
}

.controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  margin-top: 20px;
}

.btn-play {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background-color: #87d2bc;
  border: none;
  box-shadow: 0 8px 20px rgba(135, 210, 188, 0.4);
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s, background-color 0.2s, box-shadow 0.2s, filter 0.2s;
  animation: playBtnBreath 1.8s ease-in-out infinite;
}

.btn-play:disabled {
  background-color: #b9d6cd;
  box-shadow: 0 4px 10px rgba(135, 210, 188, 0.2);
  cursor: not-allowed;
  opacity: 0.75;
  animation: none;
}

.btn-play:not(:disabled):hover {
  background-color: #45b996;
  box-shadow: 0 10px 24px rgba(135, 210, 188, 0.55);
  filter: brightness(1.08);
}

.btn-play:active {
  transform: scale(0.95);
}

@keyframes playBtnBreath {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.04);
  }
  100% {
    transform: scale(1);
  }
}

.btn-play svg {
  width: 40px;
  height: 40px;
  margin-left: 6px;
}

.btn-play.playing svg {
  margin-left: 0;
}

.btn-reset {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background-color: #f1f6ea;
  border: 4px solid #fff;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  color: #3b4f4f;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
}
.btn-reset:hover {
  transform: scale(1.05);
  color: #45b996;
}

.btn-reset:active {
  transform: scale(0.95);
}

.btn-reset svg {
  width: 28px;
  height: 28px;
}
</style>