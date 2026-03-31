<template>
  <div 
    class="app-container" 
    @mousemove="onMouseMove" 
    @mouseup="onMouseUp" 
    @mouseleave="onMouseUp"
  >
    <button class="back-btn" @click="goBack">← 返回主页</button>

    <div class="photo-board">
      <div 
        v-for="photo in photos" 
        :key="photo.id"
        class="photo-card"
        :class="{ 'is-loaded': photo.loaded, 'is-dragging': photo.dragging }"

        :style="{
          transform: `translate(${photo.x}px, ${photo.y}px) 
          rotate(${photo.rotate}deg) scale(${photo.loaded ? 1 : 1.3})`,
          zIndex: photo.zIndex
        }"

        @mousedown="onMouseDown(photo, $event)"
      >
        <!-- 宝丽来风格相片 -->
        <img :src="photo.src" draggable="false" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => router.push('/')

const photos = ref([])
let maxZIndex = 1

onMounted(() => {
  const ww = window.innerWidth
  const wh = window.innerHeight
  
  // 以屏幕中心为基准散落
  const centerX = ww / 2 - 160
  const centerY = wh / 2 - 150

  // 初始化照片数据，生成随机位置和随机角度
  const initialPhotos = [1, 2, 3, 4, 5, 6].map(id => {
    const x = centerX + (Math.random() - 0.5) * (ww * 0.6) // 在宽度60%的区域内随机
    const y = Math.max(80, centerY + (Math.random() - 0.5) * (wh * 0.6)) // 防止遮挡返回按钮
    const rotate = (Math.random() - 0.5) * 50 // 随机旋转 -25° 到 25°

    return {
      id,
      src: `/picture/photowall${id}.jpg`,
      x,
      y,
      rotate,
      zIndex: id,
      loaded: false,
      dragging: false
    }
  })

  photos.value = initialPhotos
  maxZIndex = initialPhotos.length + 1

  // 缓慢出现：用依次延迟加载制造像一张张照片扔在桌上的效果
  photos.value.forEach((p, index) => {
    setTimeout(() => {
      p.loaded = true
    }, index * 600 ) 
  })
})


// === 拖动逻辑 ===
let activePhoto = null
let startMouseX = 0
let startMouseY = 0
let startPhotoX = 0
let startPhotoY = 0

const onMouseDown = (photo, event) => {
  activePhoto = photo
  photo.dragging = true
  
  // 每次点击把层级提升到最高
  maxZIndex++
  photo.zIndex = maxZIndex
  
  startMouseX = event.clientX
  startMouseY = event.clientY
  startPhotoX = photo.x
  startPhotoY = photo.y
}

const onMouseMove = (event) => {
  if (!activePhoto) return
  const dx = event.clientX - startMouseX
  const dy = event.clientY - startMouseY
  activePhoto.x = startPhotoX + dx
  activePhoto.y = startPhotoY + dy
}

const onMouseUp = () => {
  if (activePhoto) {
    activePhoto.dragging = false
    activePhoto = null
  }
}
</script>


<style scoped>
@import '../assets/Background.css';
.photo-container {
  width: 100vw;
  height: 100vh;
  background: #fcfcfc;
  /* 加一点淡淡的点阵背景，更有照片墙的感觉 */
  background-image: radial-gradient(#d5d5d5 1px, transparent 1px);
  background-size: 25px 25px;
  overflow: hidden;
  position: relative;
  user-select: none; /* 拖拽时防止误选文字 */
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

.photo-board {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.photo-card {
  position: absolute;
  top: 0;
  left: 0;
  padding: 12px 12px 40px 12px;
  background: white;
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  border: 1px solid #eee;
  cursor: grab;
  transform-origin: center;
  
  /* 照片入场前的初始状态 */
  opacity: 0;
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.photo-card.is-loaded {
  /* 出现 */
  opacity: 1;
}

.photo-card.is-dragging {
  cursor: grabbing;
  /* 拖动时必须去掉 transition，否则会有延迟带来的卡顿感 */
  transition: none !important; 
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
}

.photo-card img {
  width: 210px;
  height: 140px;
  object-fit: cover;
  pointer-events: none; /* 阻止浏览器原生拖拽图片的动作 */
  border-radius: 4px;
}
</style>