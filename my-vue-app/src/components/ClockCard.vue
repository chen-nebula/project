<template>
  <section class="glass-card clock-card" @click="goToTimer" style="cursor: pointer;">
    <div class="clock-screen">
      <div class="digital-clock">
        <!-- 【核心修复】将每个字符单独分离对齐，防止数字“1”挤压后续长度 -->
        <div v-for="(char, index) in currentTime" :key="index" class="digit-box">
          <!-- 底图占位：动态判断，冒号处就是冒号，其余用 '8' 撑满宽度 -->
          <span class="bg">{{ char === ':' || char === ' ' ? ':' : '8' }}</span>
          <!-- 实际点亮的字符 -->
          <span class="fg" :class="{ 'digit-one': char === '1' }">{{ char }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goToTimer = () => {
  router.push('/timer')
}

const currentTime = ref('00:00')
let timer = null

const updateTime = () => {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  // 如果你需要秒钟，就把下面这行加上
  const s = String(now.getSeconds()).padStart(2, '0')
  
  // 每秒闪烁一次冒号的特效
  const showColon = now.getSeconds() % 2 === 0
  
  // 闪烁时的空白位保留空格字符，方便占位识别
  currentTime.value = `${h}${showColon ? ':' : ' '}${m}${showColon ? ':' : ' '}${s}`
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
/* 引入外部字体或本地字体 */
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

@font-face {
  font-family: 'Digital7';
  src: url('../assets/DS-DIGII.TTF') format('truetype');
}

.clock-card {
  display: flex !important;
  align-items: center;
  justify-content: center;
  left: 610px;
  top: 530px;
  width: 410px;
  height: 150px;
  align-items: center;
  justify-content: center;
  /* 实物闹钟外壳边缘 */
  background: #fbfdfc !important; /* 外壳是微暖的白色 */
  border-radius: 36px !important; /* 更明显的圆角 */
  padding: 12px !important;       /* 外壳的边缘厚度 */
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05) !important; /* 增加外部浮空感 */
  border: none !important;        /* 去掉原生毛玻璃细边框 */
  
  /* 确保由于内边距不影响外部宽高设置的计算 */
  box-sizing: border-box;
}

/* 屏幕凹陷质感 */
.clock-screen {
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dfe6e2; /* 屏幕底色，偏灰绿 */
  border-radius: 20px;
  /* 灵魂内阴影：上方阴影更深，塑造明显凹陷感，外部配合一条极细的白色高光模拟反光边界 */
  box-shadow: 
    inset 0 4px 10px rgba(0, 0, 0, 0.08), 
    inset 0 1px 4px rgba(0, 0, 0, 0.05),
    0 1px 0 rgba(255, 255, 255, 1); 
}

.digital-clock {
  display: flex; 
  font-family: 'Digital7', monospace;  
  font-size: 5rem; /* 字号可以适当微调大一点点撑起屏幕 */
  gap: 6px; /* 字距 */
}

.digit-box {
  position: relative;
  display: inline-flex;
}

/* 占位背景（未亮的数码段），负责撑开完整的数字 8 的宽度 */
.bg {
  color: rgba(47, 79, 79, 0.1); 
}


/* 亮起的当前时间 */
.fg {
  color: #2f4f4f;
  position: absolute;
  top: 0;
  /* 灵魂微调：真实数码管中，窄字符(如 1) 是点亮右侧管脚。靠右对齐恰好吻合 */
  right: 0; 
  white-space: pre; 
}

.fg.digit-one {
  right: -0.04em;
}
</style>