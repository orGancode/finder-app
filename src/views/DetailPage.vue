<template>
  <div class="detail-page">
    <div v-if="item" class="detail-content">
      <!-- Full Screen Image Header -->
      <div class="image-header">
        <img
          v-if="item.imageUrl || item.thumb"
          :src="item.imageUrl || item.thumb"
          alt="物品图片"
          class="header-image"
        />
        <div v-else class="header-image-placeholder">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"
            />
          </svg>
        </div>
        <div class="image-gradient"></div>

        <!-- Overlay Actions -->
        <div class="header-actions">
          <div class="action-left">
            <button class="action-btn" @click="goBack">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M19 12H5M12 19l-7-7 7-7"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
          <div class="action-right">
            <button class="action-btn" @click="goToEdit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <button class="action-btn" @click="showImagePreview">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Header Info -->
        <div class="header-info">
          <div class="item-category">生活用品</div>
          <h1 class="item-title">{{ item.name }}</h1>
          <p class="item-date">录入于 {{ formatDate(item.createdAt) }}</p>
        </div>
      </div>

      <!-- Content Body -->
      <div class="content-body">
        <!-- Location Card -->
        <div class="location-card">
          <div class="location-icon-wrapper">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
              />
            </svg>
          </div>
          <div class="location-info">
            <h2 class="location-label">当前位置</h2>
            <p class="location-main">{{ item.location || '未设置位置' }}</p>
            <p v-if="item.note" class="location-detail">{{ item.note }}</p>
          </div>
        </div>

        <!-- Info Grid -->
        <h3 class="section-title">详细信息</h3>
        <div class="info-grid">
          <div class="info-card">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"
                />
              </svg>
            </div>
            <div class="info-label">类别</div>
            <div class="info-value">{{ item.category || '未分类' }}</div>
          </div>
          <div class="info-card">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"
                />
              </svg>
            </div>
            <div class="info-label">数量</div>
            <div class="info-value">{{ item.quantity || '1' }} 件</div>
          </div>
        </div>

        <!-- Notes -->
        <div v-if="item.note" class="notes-section">
          <h3 class="section-title">备注</h3>
          <p class="notes-text">{{ item.note }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <button class="btn btn-secondary" @click="showHistory">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            取用记录
          </button>
          <button class="btn btn-primary" @click="confirmDelete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            标记取出
          </button>
        </div>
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

const router = useRouter()
const route = useRoute()
const { success: showSuccess, info: showInfo } = useToast()
const item = ref(null)
const showPreview = ref(false)

// 加载物品详情
const loadItem = async () => {
  await fetchItems()
  const id = route.params.id
  item.value = getItemById(id)
}

// 返回
const goBack = () => {
  router.back()
}

// 跳转到编辑页
const goToEdit = () => {
  router.push(`/edit/${item.value.id}`)
}

// 显示历史记录
const showHistory = () => {
  showInfo('取用记录功能开发中...')
}

// 确认删除
const confirmDelete = () => {
  showInfo('标记取出功能开发中...')
}

// 删除物品
const handleDelete = async () => {
  const result = await deleteItem(item.value.id)
  if (result) {
    showSuccess('删除成功！')
    await fetchItems()
    router.push('/search')
  }
}

// 格式化日期
const formatDate = dateString => {
  if (!dateString) return '未知时间'
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}年${month}月${day}日`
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
.detail-page {
  min-height: 100vh;
  background-color: #f9fafb;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.detail-page::-webkit-scrollbar {
  display: none;
}

.detail-content {
  position: relative;
  background: white;
}

/* Image Header */
.image-header {
  position: relative;
  width: 100%;
  height: 380px;
  overflow: hidden;
}

.header-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
}

.header-image-placeholder svg {
  width: 120px;
  height: 120px;
}

.image-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.4) 0%,
    transparent 40%,
    rgba(0, 0, 0, 0.6) 100%
  );
}

/* Header Actions */
.header-actions {
  position: absolute;
  top: 3rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 1.5rem;
  z-index: 10;
}

.action-left,
.action-right {
  display: flex;
  gap: 0.75rem;
}

.action-btn {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: none;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:active {
  transform: scale(0.95);
}

.action-btn svg {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}

/* Header Info */
.header-info {
  position: absolute;
  bottom: 1.5rem;
  left: 1.5rem;
  right: 1.5rem;
  color: white;
  z-index: 10;
}

.item-category {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.item-title {
  font-size: 1.875rem;
  font-weight: 700;
  margin: 0 0 0.25rem 0;
}

.item-date {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

/* Content Body */
.content-body {
  margin-top: -1.5rem;
  position: relative;
  background: white;
  border-radius: 1.5rem 1.5rem 0 0;
  padding: 1.5rem;
}

/* Location Card */
.location-card {
  background: #d1fae5;
  border: 1px solid #a7f3d0;
  border-radius: 1rem;
  padding: 1.25rem;
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.location-icon-wrapper {
  width: 48px;
  height: 48px;
  background: #a7f3d0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #10b981;
  flex-shrink: 0;
}

.location-icon-wrapper svg {
  width: 24px;
  height: 24px;
}

.location-info {
  flex: 1;
}

.location-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #047857;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 0.25rem 0;
}

.location-main {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.25rem 0;
  line-height: 1.4;
  word-break: break-word;
}

.location-detail {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}

/* Section Title */
.section-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

/* Info Grid */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.info-card {
  padding: 1rem;
  background: #f9fafb;
  border: 1px solid #f3f4f6;
  border-radius: 0.75rem;
}

.info-icon {
  color: #9ca3af;
  margin-bottom: 0.5rem;
}

.info-icon svg {
  width: 20px;
  height: 20px;
}

.info-label {
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.info-value {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1f2937;
}

/* Notes Section */
.notes-section {
  margin-bottom: 2rem;
}

.notes-text {
  font-size: 0.875rem;
  color: #4b5563;
  line-height: 1.6;
  margin: 0;
  white-space: pre-wrap;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
}

.btn {
  flex: 1;
  padding: 0.875rem 1rem;
  border: none;
  border-radius: 0.75rem;
  font-size: 0.9375rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
}

.btn:active {
  transform: scale(0.98);
}

.btn svg {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}

.btn-secondary {
  background: white;
  border: 1px solid #e5e7eb;
  color: #4b5563;
}

.btn-secondary:hover {
  background: #f9fafb;
}

.btn-primary {
  background: #1f2937;
  color: white;
}

.btn-primary:hover {
  background: #111827;
}

/* Not Found */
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
  background: #10b981;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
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

/* Responsive */
@media (max-width: 480px) {
  .image-header {
    height: 320px;
  }

  .item-title {
    font-size: 1.5rem;
  }

  .header-actions {
    top: 2rem;
  }

  .action-buttons {
    flex-direction: row;
  }
}
</style>
