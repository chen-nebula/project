import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMusicStore = defineStore('music', () => {
  const isPlaying = ref(false)
  const currentProgress = ref(0)
  const duration = ref(0)
  
  // 核心：保存全局的 Audio 对象
  const audio = new Audio()
  
  // 初始化音乐来源
  const initAudio = (src) => {
    if (!audio.src || !audio.src.includes(src)) {
      audio.src = src
    }
  }

  const togglePlay = () => {
    if (isPlaying.value) {
      audio.pause()
    } else {
      audio.play()
    }
    isPlaying.value = !isPlaying.value
  }

  // 同步时间和进度
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      duration.value = audio.duration
      currentProgress.value = (audio.currentTime / audio.duration) * 100
    }
  })

  // 播放结束
  audio.addEventListener('ended', () => {
    isPlaying.value = false
    currentProgress.value = 0
  })

  // 进度条跳转
  const seek = (percent) => {
    if (audio.duration) {
      audio.currentTime = percent * audio.duration
    }
  }

  return {
    isPlaying,
    currentProgress,
    duration,
    initAudio,
    togglePlay,
    seek
  }
})
