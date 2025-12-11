<template>
  <div class="app-container">
    <header class="app-header">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
      <h1>Vue + Vite 轻量级应用</h1>
      <p class="subtitle">企业级编码规范模板</p>
    </header>

    <main class="app-main">
      <HelloWorld msg="欢迎使用 Vue 3 + Vite" />
      
      <div class="features">
        <div class="feature-card">
          <h3>⚡️ 快速开发</h3>
          <p>基于 Vite 的极速热更新</p>
        </div>
        <div class="feature-card">
          <h3>📦 轻量级</h3>
          <p>最小化的依赖和打包体积</p>
        </div>
        <div class="feature-card">
          <h3>✨ 规范化</h3>
          <p>ESLint + Prettier 代码规范</p>
        </div>
      </div>
    </main>

    <footer class="app-footer">
      <p>Built with ❤️ using Vue 3 & Vite</p>
    </footer>
  </div>
</template>

<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  text-align: center;
  padding: 3rem 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

h1 {
  font-size: 2.5rem;
  margin: 1rem 0 0.5rem;
}

.subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}

.app-main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
}

.feature-card {
  padding: 2rem;
  border-radius: 12px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  margin: 0 0 0.5rem;
  color: #667eea;
  font-size: 1.3rem;
}

.feature-card p {
  margin: 0;
  color: #666;
}

.app-footer {
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  color: #666;
  border-top: 1px solid #e9ecef;
}

@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }

  .features {
    grid-template-columns: 1fr;
  }
}
</style>


