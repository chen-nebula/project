import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import PhotoWall from './views/PhotoWall.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/photowall', component: PhotoWall },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 始终返回顶部
    return { top: 0, left: 0 }
  },
})

export default router
