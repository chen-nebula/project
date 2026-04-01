<template>
  <section class="glass-card profile-card calendar-outer">
    <div class="avatar-wrapper">
      <img class="avatar-large" src="/picture/head.png" alt="avatar" />
    </div>
    <h2 class="greeting">{{ currentGreeting }}</h2>

    <p class="intro">
      I'm <span class="highlight">Chen</span> , Nice to<br>meet you!
    </p>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'


const currentGreeting = ref('Good Day')

const getGreeting = () => {
  const hour = new Date().getHours()
  
  if (hour >= 5 && hour < 12) {
    return 'Good Morning'  // 早上 5:00 - 11:59
  } else if (hour >= 12 && hour < 14) {
    return 'Good Noon'     // 中午 12:00 - 13:59
  } else if (hour >= 14 && hour < 18) {
    return 'Good Afternoon'// 下午 14:00 - 17:59
  } else if (hour >= 18 && hour < 23) {
    return 'Good Evening'  // 晚上 18:00 - 22:59
  } else {
    return 'Good Night'    // 凌晨/深夜 23:00 - 04:59
  }
}

onMounted(() => {
  currentGreeting.value = getGreeting()
  
  // 每分钟检查一次时间，以防跨越时间段
  setInterval(() => {
    currentGreeting.value = getGreeting()
  }, 1000)
})
</script>

<style scoped>
.profile-card {
  display: grid;
  place-content: center;
  place-items: center;
  text-align: center;
  gap: 12px;
  padding: 30px;
  left: 340px;
  top: 170px;
  width: 250px;
  height: 270px;
  align-items: center;
  justify-content: center;
}

.avatar-wrapper {
  padding: 6px;
  /* 头像背后的柔和光晕 */
  background: radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.2) 60%, transparent 100%);
  border-radius: 50%;
  margin-bottom: 8px;
}

.avatar-large {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
}

.greeting {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #444;
  letter-spacing: 0.5px;
}

.intro {
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #666;
  font-weight: 400;
}

.highlight {
  color: #3eb595;
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 4px;
}
</style>
