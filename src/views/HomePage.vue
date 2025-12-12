<template>
  <div class="home-page">
    <!-- 顶部设置按钮 -->
    <button class="settings-btn" @click="showSettings">
      <span class="settings-text">设置</span>
      <svg class="settings-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path
          d="M12 15a3 3 0 100-6 3 3 0 000 6z"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <!-- 标题区域 -->
    <div class="header-section">
      <h1 class="app-title">物品查找助手</h1>
      <p class="app-subtitle">轻松记录，快速查找</p>
    </div>

    <!-- 主要操作按钮 -->
    <div class="action-buttons">
      <button class="action-btn find-btn" @click="goToSearch">
        <svg
          id="Layer_1"
          fill="#FFFFFF"
          viewBox="0 -8 72 72"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          stroke="#FFFFFF"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
          <g id="SVGRepo_iconCarrier">
            <title>search</title>
            <path
              d="M58.73,44.35l-11-11a21.26,21.26,0,0,1-6.37,6.37l11,11a4.51,4.51,0,0,0,6.38-6.38Z"
            ></path>
            <path
              d="M48,22A18,18,0,1,0,30,40,18,18,0,0,0,48,22ZM30,35.52A13.53,13.53,0,1,1,43.52,22,13.55,13.55,0,0,1,30,35.52Z"
            ></path>
            <path d="M19.47,22h3A7.52,7.52,0,0,1,30,14.47v-3A10.53,10.53,0,0,0,19.47,22Z"></path>
          </g>
        </svg>
        <span class="btn-label">找</span>
      </button>

      <button class="action-btn place-btn" @click="goToAdd">
        <svg class="btn-icon" viewBox="0 0 100 100" fill="none">
          <!-- 外层大盒子 -->
          <rect x="20" y="30" width="60" height="50" rx="4" fill="white" opacity="0.3" />
          <!-- 中层盒子 -->
          <rect x="25" y="40" width="50" height="40" rx="3" fill="white" opacity="0.5" />
          <!-- 内层盒子 -->
          <rect x="30" y="50" width="40" height="30" rx="2" fill="white" opacity="0.8" />
          <!-- 向上箭头 -->
          <path
            d="M50 35 L50 60 M42 42 L50 35 L58 42"
            stroke="white"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="btn-label">放</span>
      </button>
    </div>

    <!-- 统计信息卡片 -->
    <div class="stats-card">
      <p class="stats-count">
        已记录 <strong>{{ itemCount }}</strong> 件物品
      </p>
      <p class="stats-storage">
        数据占用 <strong>{{ storageSize }}</strong>
      </p>
    </div>

    <!-- 数据管理按钮 -->
    <div class="data-actions">
      <button class="export-btn" @click="handleExport">
        <svg class="export-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" stroke-width="2" />
          <polyline points="7 10 12 15 17 10" stroke-width="2" />
          <line x1="12" y1="15" x2="12" y2="3" stroke-width="2" />
        </svg>
        <span>导出数据</span>
      </button>

      <label class="import-btn">
        <span>导入数据</span>
        <input
          ref="fileInput"
          type="file"
          accept=".json"
          style="display: none"
          @change="handleImport"
        />
      </label>
    </div>

    <!-- 背景装饰几何图形 -->
    <div class="bg-shape shape-1"></div>
    <div class="bg-shape shape-2"></div>
    <div class="bg-shape shape-3"></div>
    <div class="bg-shape shape-4"></div>
    <div class="bg-shape shape-5"></div>

    <!-- 装饰星星 -->
    <svg class="star star-1" viewBox="0 0 24 24" fill="white">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
    <svg class="star star-2" viewBox="0 0 24 24" fill="white">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, fetchItems, exportData, importData, ensureStorageReady } from '../utils/storage'
import { useToast } from '../composables/useToast'

const router = useRouter()
const { success, error } = useToast()
const itemCount = ref(0)
const fileInput = ref(null)
const storageSize = ref('0 KB')

// 更精确计算占用大小：基于当前 items 的 JSON 字节数
const calculateStorageSize = () => {
  try {
    const items = getItems() || []
    const jsonStr = JSON.stringify(items)
    const bytes = new TextEncoder().encode(jsonStr).length

    const kb = bytes / 1024
    const mb = kb / 1024

    if (mb >= 1) {
      return `${mb.toFixed(2)} MB`
    }
    return `${kb.toFixed(2)} KB`
  } catch (error) {
    console.error('计算存储大小失败:', error)
    return '0 KB'
  }
}

// 加载物品数量和存储大小
const loadItemCount = async () => {
  // 优先拉取服务端，失败则使用本地缓存
  await fetchItems()
  const items = getItems()
  itemCount.value = items.length
  storageSize.value = calculateStorageSize()
}

// 显示设置
const showSettings = () => {
  // TODO: 实现设置功能
  success('设置功能开发中...')
}

// 跳转到查找页面
const goToSearch = () => {
  router.push('/search')
}

// 跳转到新增页面
const goToAdd = () => {
  router.push('/add')
}

// 导出数据
const handleExport = async () => {
  if (!confirm('确定要导出数据吗？')) {
    return
  }

  try {
    await exportData()
    success('数据导出成功！')
  } catch (err) {
    error('导出失败：' + err.message)
  }
}

// 导入数据
const handleImport = async event => {
  const file = event.target.files[0]
  if (!file) return

  try {
    await importData(file)
    success('导入成功！')
    loadItemCount()
    // 清空文件选择
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  } catch (err) {
    error('导入失败：' + err.message)
    // 清空文件选择
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}

onMounted(async () => {
  await ensureStorageReady()
  await loadItemCount()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  z-index: 0;
  overflow: hidden;
}

/* 设置按钮 */
.settings-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: transparent;
  border: none;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  z-index: 10;
}

.settings-text {
  font-weight: 500;
}

.settings-icon {
  width: 24px;
  height: 24px;
}

/* 标题区域 */
.header-section {
  text-align: center;
  margin-bottom: 3rem;
}

.app-title {
  font-size: 2.2rem;
  color: white;
  margin: 0 0 0.5rem;
  font-weight: 600;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.app-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

/* 主要操作按钮 */
.action-buttons {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.action-btn {
  width: 150px;
  height: 150px;
  border: none;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  cursor: pointer;
}

.action-btn:active {
  transform: translateY(2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.find-btn {
  background: #368ef4;
}

.place-btn {
  background: #f6b671;
}

.btn-icon {
  width: 80px;
  height: 80px;
}

.btn-label {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 统计信息卡片 */
.stats-card {
  background: white;
  border-radius: 20px;
  padding: 1.5rem 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  min-width: 320px;
  text-align: center;
}

.stats-count {
  font-size: 1.1rem;
  color: rgba(51, 51, 51, 0.7);
  margin: 0 0 0.75rem 0;
}

.stats-count strong {
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
}

.stats-storage {
  font-size: 0.95rem;
  color: #666;
  margin: 0;
}

.stats-storage strong {
  font-weight: 600;
  color: #764ba2;
}

/* 数据管理按钮 */
.data-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.export-btn,
.import-btn {
  background: transparent;
  border: none;
  color: white;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: background 0.2s;
}

.export-icon {
  width: 20px;
  height: 20px;
}

/* 背景装饰几何图形 */
.bg-shape {
  position: absolute;
  opacity: 0.1;
  z-index: -1;
  pointer-events: none;
}

.shape-1 {
  width: 200px;
  height: 200px;
  background: white;
  top: -80px;
  left: -50px;
  transform: rotate(43deg);
}

.shape-2 {
  width: 150px;
  height: 150px;
  background: white;
  bottom: 10%;
  right: -30px;
  transform: rotate(45deg);
}

.shape-3 {
  width: 200px;
  height: 300px;
  background: white;
  top: 42%;
  right: 60%;
  transform: rotate(53deg);
}
.shape-4 {
  width: 100px;
  height: 200px;
  background: white;
  top: -11%;
  right: -13%;
  transform: rotate(18deg);
}
.shape-5 {
  width: 150px;
  height: 100px;
  background: white;
  top: 24%;
  right: 5%;
  transform: rotate(130deg);
}

/* 装饰星星 */
.star {
  position: absolute;
  width: 24px;
  height: 24px;
  opacity: 0.7;
  animation: twinkle 3s infinite;
}

.star-1 {
  bottom: 15%;
  right: 20%;
  width: 20px;
  height: 20px;
  animation-delay: 0s;
}

.star-2 {
  bottom: 8%;
  right: 15%;
  width: 28px;
  height: 28px;
  animation-delay: 1.5s;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1) rotate(0deg);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.1) rotate(180deg);
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .app-title {
    font-size: 1.8rem;
  }

  .action-buttons {
    gap: 1rem;
  }

  .action-btn {
    width: 130px;
    height: 130px;
  }

  .btn-icon {
    width: 70px;
    height: 70px;
  }

  .btn-label {
    font-size: 1.8rem;
  }

  .stats-card {
    min-width: auto;
    width: 100%;
    max-width: 340px;
  }
}
</style>
