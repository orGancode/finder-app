<template>
  <div class="detail-page">
    <PageHeader title="物品详情" back-path="/search" />

    <div v-if="item" class="detail-content">
      <!-- 物品图片 -->
      <div class="item-image-large" @click="showImagePreview">
        <img
          v-if="item.imageUrl || item.thumb"
          :src="item.imageUrl || item.thumb"
          alt="物品图片"
          class="item-real-image"
        />
        <span v-else class="placeholder-icon">📦</span>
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

        <div v-if="item.note" class="info-item">
          <label class="info-label">备注说明</label>
          <div class="info-value note">{{ item.note }}</div>
        </div>

        <div class="info-item">
          <label class="info-label">存放时间</label>
          <div class="info-value time">{{ formatDate(item.updatedAt || item.createdAt) }}</div>
        </div>

        <div v-if="item.device" class="info-item">
          <label class="info-label">操作设备</label>
          <div class="info-value device">
            <span class="device-icon">📱</span>
            {{ item.device || '未知设备' }}
          </div>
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

    <!-- 图片预览弹窗 -->
    <div
      v-if="showPreview && (item?.imageUrl || item?.thumb)"
      class="image-preview-modal"
      @click="closeImagePreview"
    >
      <div class="preview-wrapper" @click.stop>
        <button class="preview-close-btn" @click="closeImagePreview">×</button>
        <img
          :src="item.imageUrl || item.thumb || item.image"
          alt="物品图片"
          class="preview-full-image"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getItemById, deleteItem, ensureStorageReady, fetchItems } from '../utils/storage'
import { formatDateTime } from '../utils/dateHelper'
import { useToast } from '../composables/useToast'
import PageHeader from '../components/PageHeader.vue'

const router = useRouter()
const route = useRoute()
const { success: showSuccess } = useToast()
const item = ref(null)
const showPreview = ref(false)

// 加载物品详情
const loadItem = async () => {
  await fetchItems()
  const id = route.params.id
  item.value = getItemById(id)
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
  const result = deleteItem(item.value.id)
  if (result) {
    showSuccess('删除成功！')
    router.push('/search')
  }
}

// 格式化日期
const formatDate = dateString => {
  return formatDateTime(dateString)
}

// 显示图片预览
const showImagePreview = () => {
  if (item.value?.imageUrl || item.value?.thumb) {
    showPreview.value = true
  }
}

// 关闭图片预览
const closeImagePreview = () => {
  showPreview.value = false
}

onMounted(async () => {
  await ensureStorageReady()
  loadItem()
})
</script>

<style scoped>
.detail-content {
  padding: 1rem;
}

.item-image-large {
  position: relative;
  user-select: none;
  z-index: 0;
  width: 100%;
  min-height: 150px;
  max-height: 300px;
  border-radius: 16px 16px 0 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  overflow: hidden;
  img {
    user-select: none;
  }
}

.item-real-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-icon {
  font-size: 6rem;
}

.info-section {
  background: white;
  border-radius: 12px;
  margin: -16px 0 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.info-item {
  padding: 0.5rem 0;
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

.info-value.device {
  color: #666;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.device-icon {
  font-size: 1.2rem;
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
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-icon {
  font-size: 1.2rem;
}

.btn-update {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-delete {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  opacity: 0.85;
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
}

/* 图片预览弹窗 */
.image-preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.preview-wrapper {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.preview-full-image {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
}

.preview-close-btn {
  position: absolute;
  top: -50px;
  right: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  font-size: 2rem;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

@media (max-width: 768px) {
  .item-image-large {
    max-height: 250px;
  }

  .placeholder-icon {
    font-size: 5rem;
  }

  .action-buttons {
    flex-direction: row;
  }

  .preview-close-btn {
    top: -45px;
    width: 36px;
    height: 36px;
    font-size: 1.8rem;
  }
}
</style>
