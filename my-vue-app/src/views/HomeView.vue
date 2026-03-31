<template>
  <div class="app-container">
    <main class="bento-grid">
      <!-- 列 1-3 -->
      <NavCard />
      
      <!-- 列 4-8 -->
      <GalleryCard />
      <ClockCard />
      <ProfileCard />

      <!-- 列 9-12 -->
      
      <CalendarCard />
      <MusicCard />
      <SocialCard />
    </main>
  </div>
</template>

<script setup>
import NavCard from '../components/NavCard.vue'
import GalleryCard from '../components/GalleryCard.vue'
import ClockCard from '../components/ClockCard.vue'
import ProfileCard from '../components/ProfileCard.vue'
import CalendarCard from '../components/CalendarCard.vue'
import SocialCard from '../components/SocialCard.vue'
import MusicCard from '../components/MusicCard.vue'
</script>

<style>
@import '../assets/Background.css';

/* 2. 自由布局系统 (Free Layout) */
.bento-grid {
  position: relative;
  width: 100%; /* 或者固定宽度例如 1100px */
  height: 800px; /* 需要给定一个高度来容纳绝对定位的内容 */
  max-width: 1100px;
  margin: 0 auto; /* 水平居中 */
}

/* 3. 毛玻璃卡片核心样式 (Glassmorphism) */
.glass-card {
  position: absolute; /* 改为绝对定位 */
  background: rgba(255, 255, 255, 0.45); /* 半透明白色背景 */
  backdrop-filter: blur(16px);           /* 背景模糊效果 */
  -webkit-backdrop-filter: blur(16px);   /* Safari 支持 */
  border: 1px solid rgba(255, 255, 255, 0.6); /* 白色半透明边框 */
  border-radius: 24px;                   /* 大圆角 */
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.05); /* 极淡的阴影 */
  padding: 20px;
  display: flex; /* 改为 flex 方便内容对齐 */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* 悬停微交互：稍微上浮 */
.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.08);
}

/* 4. 具体卡片的位置和大小排版 */
.nav-card {
  left: 0;
  top: 50px;
  width: 250px;
  height: 400px; 
}

.gallery-card {
  left: 265px; /* 留出 20px 间距 */
  top: 530px;
  width: 300px;
  height: 150px;
  align-items: center;
  justify-content: center;
}

.clock-card {
  left: 610px;
  top: 530px;
  width: 410px;
  height: 150px;
  align-items: center;
  justify-content: center;
}

.profile-card {
  left: 340px;
  top: 170px;
  width: 250px;
  height: 270px;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.calendar-card {
  left: 690px;
  top: 170px;
  width: 270px;
  height: 300px;
}

.music-card {
  left: 340px;
  top: 10px;
  width: 490px;
  height: 105px;
}

.social-card {
  left: -30px;
  top: 530px;
  width: 250px;
  height: 150px;
  justify-content: center;
  align-items: center;
}

.calendar-outer {
	background: #ecf1ed; /* 最外层浅绿背景（和你截图底色一致） */
	padding: 12px; /* 这就是“白边”的宽度 */
	border-radius: 23px; /* 外层大圆角 */
    display: inline-block/* 自适应内容宽度 */
}
</style>