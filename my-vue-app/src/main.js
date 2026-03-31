import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router.js'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')

import PhotoWall from './views/PhotoWall.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/photowall', component: PhotoWall }, // <-- 加这个
]
