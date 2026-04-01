<template>
  <section class="glass-card nav-card calendar-outer">
    <div class="user-info">
      <img class="avatar" src="/picture/head.png" alt="avatar" />
      <div class="user-text">
        <span class="name">chen</span>
        <span class="status">(开发中)</span>
      </div>
    </div>
    
    <div class="nav-section">
      <div class="section-title">GENERAL</div>
      <nav class="menu">
        <a href="#" class="menu-item active">
          <span class="icon">📝</span> 近期文章
        </a>
        <a href="#" class="menu-item">
          <span class="icon">🗂️</span> 我的项目
        </a>
        <a href="#" class="menu-item">
          <span class="icon">☺️</span> 关于网站
        </a>
        <a href="#" class="menu-item">
          <span class="icon">⭐</span> 推荐分享
        </a>
        <a href="#" class="menu-item">
          <span class="icon">🌐</span> 优秀博客
        </a>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.nav-card {
  padding: 24px;
  display: grid;
  align-content: start;
  left: 0;
  top: 50px;
  width: 250px;
  height: 400px; 
}

.user-info {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  background: #fff;
  padding: 2px;
}

.user-text {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: start;
  align-items: baseline;
  gap: 6px;
}

.name {
  font-size: 1.1rem;
  font-weight: 500;
  color: #333;
}

.status {
  font-size: 0.75rem;
  color: #3eb595;
  font-weight: 500;
}

.section-title {
  font-size: 0.75rem;
  color: #999;
  margin-bottom: 12px;
  padding-left: 8px;
  letter-spacing: 1px;
}

.menu-item {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 4px;
  border-radius: 12px;
  text-decoration: none;
  color: #666;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.menu-item.active {
  background: white;
  color: #333;
  font-weight: 500;
  box-shadow: 0 4px 10px rgba(0,0,0,0.03);
}

.menu-item:hover:not(.active) {
  background: rgba(255, 255, 255, 0.5);
  transform: translateX(2px);
}

.icon {
  font-size: 1.1rem;
  opacity: 0.8;
}
</style>