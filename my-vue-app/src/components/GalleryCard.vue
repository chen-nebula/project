<template>
	<section 
  class="glass-card gallery-card calendar-outer"
  @click="goToPhotoWall"
  style="cursor: pointer;"
>

	<img class="placeholder-img" src="/picture/gallery.jpg" >
</section>
<!-- https://lvyovo-wiki.tech/images/art/3y9.png -->
</template>
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// 跳转到照片墙页面
const goToPhotoWall = () => {
  router.push('/photowall')
}
</script>
<style scoped>
.gallery-card {
  display: grid;
  place-items: center; /* 让作为子元素的 img 在卡片内水平和垂直居中 */
  overflow: hidden;    /* 防止图片外溢 */
  align-items: start; /* 让图片靠上对齐，留出下方空间 */
  left: 265px; /* 留出 20px 间距 */
  top: 530px;
  width: 300px;
  height: 150px;
  justify-content: center;
}

.placeholder-img {
	width: 90%;       /* 如果你想让它填满大部分空间，可以适当调整，比如 90% */
	height: 90%;
	object-fit: cover; /* 保证图片比例正常不变形 */
	border-radius: 16px;
	
}
</style>
