<template>
  <section class="glass-card music-card calendar-outer">
    <div class="music-info">
      <img class="cover" src="/picture/music.jpg" alt="cover" />
      <div class="details">
        <h4>唯一</h4>
        <p>G.E.M.邓紫棋</p>
      </div>
    </div>
    
    <div class="controls">
      <button class="btn">⏮</button>
      <button class="btn play-btn" @click="musicStore.togglePlay">
        {{ musicStore.isPlaying ? '⏸' : '▶' }}
      </button>
      <button class="btn">⏭</button>
    </div>
    
    <div class="progress-bar" @click="seek">
      <div class="progress" :style="{ width: musicStore.currentProgress + '%' }"></div>
    </div>
  </section>
</template>


<script setup>
import { onMounted } from 'vue'
import { useMusicStore } from '../store/musicStore'
import audioAssetUrl from '../assets/M500001ziKgJ3o5Ipp.mp3'

// 引入全剧状态管理的 store
const musicStore = useMusicStore()

// 当组件挂载时，初始化音频（无论切换页面多少次，如果 src 没变就不会重新加载）
onMounted(() => {
  musicStore.initAudio(audioAssetUrl)
})

// 控制进度条跳转
const seek = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()
  const clickX = event.clientX - rect.left
  const percent = clickX / rect.width
  musicStore.seek(percent)
}
</script>


<style scoped>
.music-card {
  display: grid;
  grid-template-rows: auto auto auto;
  align-content: space-between;
}

.music-info {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 12px;
}

.cover {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.details {
  display: flex;
  align-items: baseline; /* 让文字底部对齐 */
  gap: 10px; /* 两个文本之间的间距 */
}

.details h4 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
}

.details p {
  margin: 0;
  font-size: 0.75rem;
  color: #777;
}

.controls {
  display: grid;
  grid-auto-flow: column;
  place-content: center;
  gap: 20px;
}

.btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer; 
  color: #555;
  transition: transform 0.2s, color 0.2s;
  padding: 0;
}

.btn:hover {
  transform: scale(1.1);
  color: #3eb595;
}

.play-btn {
  font-size: 1.7rem;
  color: #3eb595;
}

.progress-bar {
  height: 6px;
  background: rgba(0, 0, 0, 0.08);
  border-radius: 3px;
  overflow: hidden;
  margin-top: 4px;
  cursor: pointer;
}

.progress {
  height: 100%;
  background: #3eb595;
  border-radius: 3px;
  transition: width 0.3s ease;
}
.music-card {
  left: 340px;
  top: 10px;
  width: 490px;
  height: 105px;
}
</style>