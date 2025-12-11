<template>
  <div class="home-page">
    <!-- 主要操作区域 -->
    <div class="main-actions">
      <h1 class="app-title">物品查找助手</h1>
      <p class="app-subtitle">轻松记录，快速查找</p>

      <div class="action-buttons">
        <button class="action-btn find-btn" @click="goToSearch">
          <span class="icon">🔍</span>
          <span class="label">找</span>
        </button>

        <button class="action-btn add-btn" @click="goToAdd">
          <span class="icon">📦</span>
          <span class="label">放</span>
        </button>
      </div>
    </div>

    <!-- 数据管理区域 -->
    <div class="data-management">
      <button class="data-btn" @click="handleExport">
        <span class="icon">📤</span>
        导出数据
      </button>

      <label class="data-btn import-btn">
        <span class="icon">📥</span>
        导入数据
        <input
          ref="fileInput"
          type="file"
          accept=".json"
          style="display: none"
          @change="handleImport"
        />
      </label>
    </div>

    <!-- 统计信息 -->
    <div class="stats">
      <p>
        已记录 <strong>{{ itemCount }}</strong> 件物品
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, exportData, importData } from '../utils/storage'

const router = useRouter()
const itemCount = ref(0)
const fileInput = ref(null)

// 加载物品数量
const loadItemCount = () => {
  const items = getItems()
  itemCount.value = items.length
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
const handleExport = () => {
  try {
    exportData()
  } catch (error) {
    alert('导出失败：' + error.message)
  }
}

// 导入数据
const handleImport = async event => {
  const file = event.target.files[0]
  if (!file) return

  try {
    await importData(file)
    alert('导入成功！')
    loadItemCount()
    // 清空文件选择
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  } catch (error) {
    alert('导入失败：' + error.message)
  }
}

onMounted(() => {
  loadItemCount()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.main-actions {
  text-align: center;
  margin-bottom: 3rem;
}

.app-title {
  font-size: 2.5rem;
  color: white;
  margin: 0 0 0.5rem;
  font-weight: 600;
}

.app-subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 3rem;
}

.action-buttons {
  display: flex;
  gap: 2rem;
  justify-content: center;
}

.action-btn {
  width: 140px;
  height: 140px;
  border: none;
  border-radius: 20px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  position: relative;
}

.action-btn:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
}

.action-btn:active {
  transform: translateY(-2px);
}

.action-btn .icon {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  font-size: 6rem;
  margin-bottom: 0.5rem;
  opacity: 0.3;
  z-index: 0;
}

.action-btn .label {
  font-size: 4rem;
  font-weight: 600;
  color: #333;
  z-index: 1;
}

.find-btn:hover .label {
  color: #667eea;
}

.add-btn:hover .label {
  color: #764ba2;
}

.data-management {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.data-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid white;
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.data-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.data-btn .icon {
  font-size: 1.2rem;
}

.import-btn {
  border: 2px solid white;
}

.stats {
  text-align: center;
  color: white;
  font-size: 1rem;
  opacity: 0.9;
}

.stats strong {
  font-size: 1.3rem;
  font-weight: 700;
}

@media (max-width: 768px) {
  .app-title {
    font-size: 2rem;
  }

  .action-buttons {
    gap: 1.5rem;
  }

  .action-btn {
    width: 120px;
    height: 120px;
  }

  .action-btn .icon {
    font-size: 6rem;
  }

  .action-btn .label {
    font-size: 4rem;
  }

  .data-management {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
  }

  .data-btn {
    justify-content: center;
  }
}
</style>
