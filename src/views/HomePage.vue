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
      <p class="storage-info">
        数据占用 <strong>{{ storageSize }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, exportData, importData } from '../utils/storage'
import { useToast } from '../composables/useToast'

const router = useRouter()
const { success, error } = useToast()
const itemCount = ref(0)
const fileInput = ref(null)
const storageSize = ref('0 KB')

// 计算localStorage占用大小
const calculateStorageSize = () => {
  try {
    // 计算所有localStorage数据的大小
    let totalSize = 0
    for (const key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        const value = localStorage.getItem(key)
        if (value) {
          // 每个字符在UTF-16中占用2字节
          totalSize += key.length + value.length
        }
      }
    }

    // 转换为合适的单位
    const sizeInKB = (totalSize * 2) / 1024
    const sizeInMB = sizeInKB / 1024

    if (sizeInMB >= 1) {
      return `${sizeInMB.toFixed(2)} MB`
    } else {
      return `${sizeInKB.toFixed(2)} KB`
    }
  } catch (error) {
    console.error('计算存储大小失败:', error)
    return '0 KB'
  }
}

// 加载物品数量和存储大小
const loadItemCount = () => {
  const items = getItems()
  itemCount.value = items.length
  storageSize.value = calculateStorageSize()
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
  if (!confirm('确定要导出数据吗？')) {
    return
  }

  try {
    exportData()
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

onMounted(() => {
  loadItemCount()
})
</script>

<style scoped>
.home-page {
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
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  position: relative;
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
  backdrop-filter: blur(10px);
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

.stats p {
  margin: 0.5rem 0;
}

.stats strong {
  font-size: 1.3rem;
  font-weight: 700;
}

.storage-info {
  font-size: 0.9rem;
  opacity: 0.8;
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
