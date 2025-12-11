<template>
  <div class="detail-page">
    <div class="detail-header">
      <button class="back-btn" @click="goBack">
        <span>←</span>
      </button>
      <h2 class="header-title">物品详情</h2>
      <div class="header-spacer"></div>
    </div>

    <div v-if="item" class="detail-content">
      <!-- 物品图片 -->
      <div class="item-image-large">
        <span class="placeholder-icon">📦</span>
      </div>

      <!-- 物品信息 -->
      <div class="info-section">
        <div class="info-item">
          <label class="info-label">物品名称</label>
          <div class="info-value">{{ item.name }}</div>
        </div>

        <div class="info-item">
          <label class="info-label">存放位置</label>
          <div class="info-value location">
            <span class="location-icon">📍</span>
            {{ item.location }}
          </div>
        </div>

        <div class="info-item" v-if="item.note">
          <label class="info-label">备注说明</label>
          <div class="info-value note">{{ item.note }}</div>
        </div>

        <div class="info-item">
          <label class="info-label">创建时间</label>
          <div class="info-value time">{{ formatDate(item.createdAt) }}</div>
        </div>

        <div class="info-item" v-if="item.updatedAt">
          <label class="info-label">更新时间</label>
          <div class="info-value time">{{ formatDate(item.updatedAt) }}</div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <button class="btn btn-update" @click="goToEdit">
          <span class="btn-icon">✏️</span>
          编辑物品
        </button>
        <button class="btn btn-delete" @click="confirmDelete">
          <span class="btn-icon">🗑️</span>
          删除物品
        </button>
      </div>
    </div>

    <div v-else class="not-found">
      <span class="not-found-icon">😕</span>
      <p>物品不存在</p>
      <button class="btn-back" @click="goBack">返回列表</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getItemById, deleteItem } from '../utils/storage'

const router = useRouter()
const route = useRoute()
const item = ref(null)

// 加载物品详情
const loadItem = () => {
  const id = route.params.id
  item.value = getItemById(id)
}

// 返回
const goBack = () => {
  router.push('/search')
}

// 跳转到编辑页
const goToEdit = () => {
  router.push(`/edit/${item.value.id}`)
}

// 确认删除
const confirmDelete = () => {
  if (confirm('确定要删除这个物品吗？删除后无法恢复。')) {
    handleDelete()
  }
}

// 删除物品
const handleDelete = () => {
  const success = deleteItem(item.value.id)
  if (success) {
    alert('删除成功')
    router.push('/search')
  } else {
    alert('删除失败')
  }
}

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(() => {
  loadItem()
})
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.detail-header {
  background: white;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #667eea;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.back-btn:active {
  transform: scale(0.9);
}

.header-title {
  font-size: 1.2rem;
  margin: 0;
  color: #333;
  font-weight: 600;
}

.header-spacer {
  width: 48px;
}

.detail-content {
  padding: 1.5rem;
}

.item-image-large {
  width: 100%;
  max-width: 300px;
  height: 300px;
  margin: 0 auto 2rem;
  border-radius: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.placeholder-icon {
  font-size: 6rem;
}

.info-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-item {
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.info-item:first-child {
  padding-top: 0;
}

.info-label {
  display: block;
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 0.5rem;
}

.info-value {
  font-size: 1.1rem;
  color: #333;
  word-break: break-word;
}

.info-value.location {
  color: #667eea;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.location-icon {
  font-size: 1.2rem;
}

.info-value.note {
  line-height: 1.6;
  white-space: pre-wrap;
}

.info-value.time {
  color: #666;
  font-size: 1rem;
}

.action-buttons {
  display: flex;
  gap: 1rem;
}

.btn {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s;
}

.btn-icon {
  font-size: 1.2rem;
}

.btn-update {
  background: #4CAF50;
  color: white;
}

.btn-update:hover {
  background: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.btn-delete {
  background: #f44336;
  color: white;
}

.btn-delete:hover {
  background: #da190b;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(244, 67, 54, 0.3);
}

.btn:active {
  transform: translateY(0);
}

.not-found {
  text-align: center;
  padding: 4rem 2rem;
  color: #999;
}

.not-found-icon {
  font-size: 5rem;
  display: block;
  margin-bottom: 1rem;
}

.not-found p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.btn-back {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-back:hover {
  background: #5568d3;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .item-image-large {
    height: 250px;
    max-width: 250px;
  }

  .placeholder-icon {
    font-size: 5rem;
  }

  .action-buttons {
    flex-direction: column;
  }
}
</style>

