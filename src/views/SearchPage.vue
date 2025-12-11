<template>
  <div class="search-page">
    <!-- 吸顶搜索框 -->
    <div class="search-header">
      <button class="back-btn" @click="goBack">
        <span>←</span>
      </button>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索物品名称、位置或备注..."
          class="search-input"
          @input="handleSearch"
        />
        <button v-if="keyword" class="clear-btn" @click="clearSearch">×</button>
      </div>
    </div>

    <!-- 物品列表 -->
    <div class="items-list">
      <div v-if="filteredItems.length === 0" class="empty-state">
        <span class="empty-icon">📭</span>
        <p>{{ keyword ? '未找到相关物品' : '还没有记录物品' }}</p>
        <button v-if="!keyword" class="add-first-btn" @click="goToAdd">添加第一个物品</button>
      </div>

      <div
        v-for="item in filteredItems"
        :key="item.id"
        class="item-wrapper"
        @click="goToDetail(item.id)"
      >
        <!-- 物品图片 -->
        <div v-if="item.image" class="item-image">
          <img :src="item.image" alt="物品图片" class="item-real-image" />
        </div>

        <!-- 物品卡片 -->
        <div class="item-card">
          <!-- 物品信息 -->
          <div
            class="item-info"
            :class="{ swiped: swipedItemId === item.id }"
            :style="{
              transform: swipedItemId === item.id ? 'translateX(-140px)' : 'translateX(0)'
            }"
            @touchstart="handleTouchStart($event, item.id)"
            @touchmove="handleTouchMove"
            @touchend="handleTouchEnd"
          >
            <h3 class="item-name">
              {{ item.name }}
              <p class="item-location">
                <span class="location-icon">📍</span>
                {{ item.location }}
              </p>
            </h3>
            <p v-if="item.note" class="item-note">{{ item.note }}</p>
            <p class="item-time">{{ formatDateTime(item.createdAt) }}</p>
          </div>

          <!-- 左滑操作按钮 -->
          <div class="item-actions">
            <button class="action-update" @click.stop="goToEdit(item.id)">编辑</button>
            <button class="action-delete" @click.stop="confirmDelete(item.id)">删除</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, deleteItem, searchItems } from '../utils/storage'
import { formatDateTime } from '../utils/dateHelper'

const router = useRouter()
const keyword = ref('')
const items = ref([])
const swipedItemId = ref(null)

// 触摸相关状态
const touchStartX = ref(0)
const touchStartY = ref(0)

// 过滤后的物品列表
const filteredItems = computed(() => {
  return keyword.value ? searchItems(keyword.value) : items.value
})

// 加载物品列表
const loadItems = () => {
  items.value = getItems()
}

// 返回首页
const goBack = () => {
  router.push('/')
}

// 跳转到详情页
const goToDetail = id => {
  if (swipedItemId.value === id) {
    // 如果已经左滑，点击不跳转
    return
  }
  router.push(`/item/${id}`)
}

// 跳转到编辑页
const goToEdit = id => {
  router.push(`/edit/${id}`)
}

// 跳转到新增页
const goToAdd = () => {
  router.push('/add')
}

// 搜索处理
const handleSearch = () => {
  // 实时搜索，computed会自动更新
}

// 清除搜索
const clearSearch = () => {
  keyword.value = ''
}

// 确认删除
const confirmDelete = id => {
  if (confirm('确定要删除这个物品吗？')) {
    handleDelete(id)
  }
}

// 删除物品
const handleDelete = id => {
  deleteItem(id)
  loadItems()
  swipedItemId.value = null
}

// 触摸开始
const handleTouchStart = (event, id) => {
  touchStartX.value = event.touches[0].clientX
  touchStartY.value = event.touches[0].clientY
  // 记录当前触摸的item id
  event.currentTarget.dataset.itemId = id
}

// 触摸移动
const handleTouchMove = event => {
  // 如果已经有其他项被滑动，先重置
  if (swipedItemId.value) {
    const deltaX = touchStartX.value - event.touches[0].clientX
    if (deltaX < 30) {
      swipedItemId.value = null
    }
  }
}

// 触摸结束
const handleTouchEnd = event => {
  const touchEndX = event.changedTouches[0].clientX
  const touchEndY = event.changedTouches[0].clientY
  const deltaX = touchStartX.value - touchEndX
  const deltaY = Math.abs(touchStartY.value - touchEndY)

  // 水平滑动距离大于50且垂直滑动距离小于30
  if (deltaX > 50 && deltaY < 30) {
    // 从dataset中获取item id
    const itemId = event.currentTarget.dataset.itemId
    if (itemId) {
      swipedItemId.value = itemId
    }
  } else if (deltaX < -30) {
    // 向右滑动，关闭
    swipedItemId.value = null
  }
}

onMounted(() => {
  loadItems()
})
</script>

<style scoped>
.search-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.search-header {
  position: sticky;
  top: 0;
  background: white;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.back-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #667eea;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-box {
  flex: 1;
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 25px;
  padding: 0.75rem 1rem;
  gap: 0.5rem;
}

.search-icon {
  font-size: 1.2rem;
}

.search-input {
  flex: 1;
  border: none;
  background: none;
  outline: none;
  font-size: 1rem;
  color: #333;
}

.search-input::placeholder {
  color: #999;
}

.clear-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #999;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.items-list {
  padding: 1rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #999;
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.empty-state p {
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
}

.add-first-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
}

.item-wrapper {
  position: relative;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.item-card {
  position: relative;
  background: white;
  overflow: hidden;
}

.item-actions {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  display: flex;
  z-index: 1;
}

.item-actions button {
  width: 70px;
  border: none;
  display: flex;
  border-radius: 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: 500;
  color: white;
}

.action-update {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.action-delete {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  opacity: 0.85;
}

.item-image {
  height: 80px;
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.2s;
  overflow: hidden;
}

.item-real-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-icon {
  font-size: 4rem;
}

.item-info {
  padding: 0.75rem;
  position: relative;
  z-index: 2;
  background: white;
  transition: transform 0.3s ease;
}

.item-info.swiped {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.item-name {
  margin: 0 0 0.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.item-location {
  font-size: 0.95rem;
  color: #667eea;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.location-icon {
  font-size: 1rem;
}

.item-note {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
  color: #666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-time {
  font-size: 0.85rem;
  color: #8330cc;
  text-align: right;
}

/* 图片预览弹窗 */
.preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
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

.preview-content {
  background: white;
  border-radius: 16px;
  max-width: 90%;
  max-height: 90%;
  overflow-y: auto;
  position: relative;
  animation: slideUp 0.3s;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.preview-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.1);
  border: none;
  font-size: 2rem;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

.preview-image {
  width: 300px;
  height: 300px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  overflow: hidden;
}

.preview-placeholder-icon {
  font-size: 8rem;
}

.preview-real-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-info {
  text-align: center;
}

.preview-info h3 {
  font-size: 1.5rem;
  color: #333;
  margin: 0 0 1rem;
}

.preview-location {
  font-size: 1.1rem;
  color: #667eea;
  margin: 0 0 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.preview-note {
  font-size: 1rem;
  color: #666;
  line-height: 1.6;
  margin: 0;
  white-space: pre-wrap;
}

@media (max-width: 768px) {
  .search-header {
    padding: 0.75rem;
  }

  .placeholder-icon {
    font-size: 3.5rem;
  }

  .preview-content {
    max-width: 95%;
  }

  .preview-image {
    width: 250px;
    height: 250px;
  }

  .preview-placeholder-icon {
    font-size: 6rem;
  }

  .preview-info h3 {
    font-size: 1.3rem;
  }

  .preview-close {
    width: 36px;
    height: 36px;
    font-size: 1.8rem;
  }
}
</style>
