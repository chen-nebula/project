<template>
  <section class="glass-card social-card calendar-outer">
    <a href="https://github.com/chen-nebula" target="_blank" class="social-btn github">
      <span class="icon">🐙</span>
      <span class="text">Github</span>
    </a>
    <a href="https://space.bilibili.com/441106485?spm_id_from=333.1007.0.0" target="_blank" class="social-btn bilibili">
      <span class="icon">📺</span>
      <span class="text">Bilibili</span>
    </a>
    
    <a href="https://www.xiaohongshu.com/user/profile/5f137eb600000000010013f6" target="_blank" class="social-btn xiaohongshu">
      <span class="icon">📕</span>
      <span class="text">小红书
	  </span>
    </a>
    <button class="social-btn mail" @click="copyEmail">
      <span class="icon">✉️</span>
      <span class="text">Mail</span>
    </button>

    <!-- 弹窗提示，使用 Teleport 传送到 body 上防止被卡片遮挡 -->
    <Teleport to="body">
      <transition name="toast">
        <div v-if="showToast" class="toast-message">
          ✅ 邮箱已复制到剪切板
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// 控制弹窗显示的状态
const showToast = ref(false)

// 你的邮箱地址
const myEmail = 'chen-nebula@qq.com' // ⚠️ 请把这里改成你真实的邮箱地址

const copyEmail = async () => {
  try {
    // 写入剪切板 API
    await navigator.clipboard.writeText(myEmail)
    
    // 显示弹窗
    showToast.value = true
    
    // 2秒后自动隐藏
    setTimeout(() => {
      showToast.value = false
    }, 2000)
  } catch (err) {
    console.error('复制失败', err)
  }
}
</script>

<style scoped>
.social-card {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  
  left: -30px;
  top: 530px;
  width: 250px;
  height: 150px;
  justify-content: center;
  
  /* ====== 消除外部卡片背景和边框 ====== */
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border: none !important;
  box-shadow: none !important;
}

/* 取消外层卡片的悬浮特效，只保留按钮自己本身的动态 */
/* .social-card:hover {
  transform: none ;
  box-shadow: none ;
} */

.social-btn {
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  place-items: center;
  gap: 6px;
  padding: 8px 10px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none; /* 去除 a 标签默认下划线 */
  font-family: inherit;  /* 继承父级字体 */
  box-sizing: border-box; /* 保证 a 标签增加 padding 时宽度依然一致 */
  transition: transform 0.2s, opacity 0.2s;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  width: 100%;
}

.social-btn:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

.github {
  background: #1a1a1a;
  color: white;
}

.bilibili {
  background: #ffecf1;
  color: #fb7299;
}

.xiaohongshu {
  background: #ffe6e6;
  color: #ff2442;
}

.mail {
  padding: 8px 12px;
  background: #e0f2f1;
  color: #3eb595;
}

.icon {
  font-size: 1.1rem;
}

/* ====== 提示弹窗的样式 ====== */
/* 注意：这里没有加 scoped 限制，而是使用全局选择器或者在根部挂载 */
/* 因为用Teleport传到了body下，不属于当前组件DOM树内 */
</style>


<style>
/* 写在一个没加 scoped 的 style 里面，以确保作用到 body 上的 Teleport 元素 */
.toast-message {
  position: fixed;
  bottom: 40px;
  right: 40px;
  background: rgba(255, 255, 255, 0.85); /* 半透明白底 */
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  color: #333;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 500;
  z-index: 9999;
}

/* Vue 的 transition 动画：滑入滑出 + 渐变隐藏 */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55); /* 稍微带点弹性的动画 */
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(30px);
}


</style>
