<template>
  <div class="hello-world">
    <h2>{{ msg }}</h2>
    
    <div class="counter-section">
      <button type="button" @click="decrement">-</button>
      <span class="count">{{ count }}</span>
      <button type="button" @click="increment">+</button>
    </div>

    <p class="tip">
      编辑 <code>src/components/HelloWorld.vue</code> 来测试热更新
    </p>

    <div class="links">
      <a href="https://cn.vuejs.org/" target="_blank" rel="noopener">Vue 文档</a>
      <a href="https://cn.vitejs.dev/" target="_blank" rel="noopener">Vite 文档</a>
      <a href="https://eslint.org/" target="_blank" rel="noopener">ESLint</a>
      <a href="https://prettier.io/" target="_blank" rel="noopener">Prettier</a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  msg: {
    type: String,
    required: true
  }
})

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}
</script>

<style scoped>
.hello-world {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h2 {
  margin: 0 0 1.5rem;
  color: #2c3e50;
  font-size: 1.8rem;
}

.counter-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin: 2rem 0;
}

button {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: #667eea;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: bold;
}

button:hover {
  background: #764ba2;
  transform: scale(1.1);
}

button:active {
  transform: scale(0.95);
}

.count {
  font-size: 3rem;
  font-weight: bold;
  color: #667eea;
  min-width: 80px;
  display: inline-block;
}

.tip {
  margin: 2rem 0;
  padding: 1rem;
  background: #f0f4ff;
  border-radius: 8px;
  color: #5a67d8;
}

code {
  background: #e0e7ff;
  padding: 0.2em 0.5em;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
}

.links {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.links a {
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  background: #667eea;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  font-weight: 500;
}

.links a:hover {
  background: #764ba2;
  transform: translateY(-2px);
}
</style>


