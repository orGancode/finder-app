<template>
  <div class="search-page">
    <!-- 页头 -->
    <div class="top-header">
      <button class="back-btn" @click="router.back()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            d="M19 12H5M12 19l-7-7 7-7"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <div class="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8" stroke-width="2" />
          <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round" />
        </svg>
        <input
          ref="searchInputRef"
          v-model="keyword"
          type="text"
          class="search-input"
          placeholder="搜索物品名称或位置..."
          @focus="handleFocus"
          @blur="handleBlur"
          @keyup.enter="handleEnterSearch"
        />
        <button v-if="isFocused" class="cancel-btn" @click="handleCancel">取消</button>
        <div v-else class="barcode-btn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M2 6h2v12H2V6zm3 0h1v12H5V6zm2 0h2v12H7V6zm3 0h1v12h-1V6zm2 0h3v12h-3V6zm4 0h1v12h-1V6zm2 0h2v12h-2V6zm3 0h1v12h-1V6z"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- 位置标签 -->
    <div v-if="isFocused && !hasSearched" class="location-tags">
      <div
        v-for="room in locationOptions"
        :key="room.key"
        class="location-tag"
        @click="handleLocationClick(room.value)"
      >
        {{ room.label }}
      </div>
    </div>

    <div ref="contentRef" class="search-content" @scroll="handleScroll">
      <!-- 物品列表 -->
      <div v-if="!isFocused || hasSearched" class="items-list">
        <div v-if="filteredItems.length === 0" class="empty-state">
          <span class="empty-icon"></span>
          <p>{{ hasSearched ? '未找到相关物品' : '还没有记录物品' }}</p>
          <button v-if="!hasSearched" class="add-first-btn" @click="goToAdd">添加第一个物品</button>
        </div>

        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="item-wrapper"
          @click="goToDetail(item.id)"
        >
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
            </div>

            <!-- 左滑操作按钮 -->
            <div class="item-actions">
              <button class="action-update" @click.stop="goToEdit(item.id)">编辑</button>
              <button class="action-delete" @click.stop="confirmDelete(item.id)">删除</button>
            </div>
          </div>
          <!-- 物品图片 -->
          <div v-if="item.imageUrl || item.thumb" class="item-image">
            <img :src="item.imageUrl || item.thumb" alt="物品图片" class="item-real-image" />
          </div>
          <p class="item-time">{{ formatDateTime(item.createdAt) }}</p>
        </div>

        <!-- 加载提示 -->
        <div v-if="isLoading" class="loading-more">
          <span class="loading-spinner"></span>
          <span>加载中...</span>
        </div>

        <!-- 没有更多数据提示 -->
        <div v-if="!hasMore && filteredItems.length > 0" class="no-more">
          已加载全部 {{ allFilteredItems.length }} 条数据
        </div>
      </div>

      <!-- 回到顶部按钮 -->
      <button v-if="showBackToTop" class="back-to-top" @click="scrollToTop">
        <span>↑</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getItems, fetchItems, deleteItem, searchItems, ensureStorageReady } from '../utils/storage'
import { formatDateTime } from '../utils/dateHelper'
import { useToast } from '../composables/useToast'
import { ROOM_OPTIONS } from '../utils/locationData'

const router = useRouter()
const route = useRoute()
const { success } = useToast()
const keyword = ref('')
const items = ref([])
const swipedItemId = ref(null)

// 搜索相关状态
const isFocused = ref(false)
const hasSearched = ref(false)
const searchInputRef = ref(null)

// 位置选项
const locationOptions = ROOM_OPTIONS

// 分页相关状态
const pageSize = 10 // 每页显示数量
const currentPage = ref(1)
const isLoading = ref(false)
const showBackToTop = ref(false)
const contentRef = ref(null)

// 触摸相关状态
const touchStartX = ref(0)
const touchStartY = ref(0)

// 所有物品列表（按时间倒序排列）
const allFilteredItems = computed(() => {
  const list = hasSearched.value && keyword.value ? searchItems(keyword.value) : items.value
  // 按创建时间倒序排列（最新的在前面）
  return [...list].sort((a, b) => {
    const timeA = new Date(a.createdAt).getTime()
    const timeB = new Date(b.createdAt).getTime()
    return timeB - timeA
  })
})

// 当前显示的物品列表（分页后）
const filteredItems = computed(() => {
  return allFilteredItems.value.slice(0, currentPage.value * pageSize)
})

// 是否还有更多数据
const hasMore = computed(() => {
  return filteredItems.value.length < allFilteredItems.value.length
})

// 加载物品列表
const loadItems = async () => {
  await fetchItems()
  items.value = getItems()
  currentPage.value = 1 // 重置页码
}

// 加载下一页
const loadMore = () => {
  if (isLoading.value || !hasMore.value) return

  isLoading.value = true
  // 模拟加载延迟，实际项目中可以去掉
  setTimeout(() => {
    currentPage.value++
    isLoading.value = false
  }, 300)
}

// 滚动到顶部
const scrollToTop = () => {
  if (contentRef.value) {
    contentRef.value.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }
}

// 处理滚动事件
const handleScroll = () => {
  if (!contentRef.value) return

  const { scrollTop, scrollHeight, clientHeight } = contentRef.value

  // 显示/隐藏回到顶部按钮
  showBackToTop.value = scrollTop > 300

  // 距离底部200px时开始加载
  if (scrollHeight - scrollTop - clientHeight < 200) {
    loadMore()
  }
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

// 搜索框聚焦
const handleFocus = () => {
  isFocused.value = true
}

// 搜索框失焦
const handleBlur = () => {
  // 延迟执行，确保点击事件能够先触发
  setTimeout(() => {
    isFocused.value = false
  }, 200)
}

// 点击位置标签
const handleLocationClick = locationName => {
  keyword.value = locationName
  hasSearched.value = true
  isFocused.value = false
  currentPage.value = 1
}

// 回车搜索
const handleEnterSearch = () => {
  if (keyword.value.trim()) {
    hasSearched.value = true
    isFocused.value = false
    currentPage.value = 1
  }
}

// 取消搜索
const handleCancel = () => {
  keyword.value = ''
  hasSearched.value = false
  isFocused.value = false
  currentPage.value = 1
  if (searchInputRef.value) {
    searchInputRef.value.blur()
  }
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
  success('删除成功！')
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

onMounted(async () => {
  await ensureStorageReady()
  await loadItems()

  // 检查路由参数，如果有 keyword 参数，自动填充并触发搜索
  if (route.query.keyword) {
    keyword.value = route.query.keyword
    hasSearched.value = true
    currentPage.value = 1
  }
})
</script>

<style scoped>
.search-page {
  background-color: #f9fafb;
  .top-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
  }
  .back-btn {
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(10px);
    border: none;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
  }
  .back-btn svg {
    width: 20px;
    height: 20px;
    stroke-width: 2;
  }
}

.search-content {
  background: transparent;
}

/* 与首页保持一致的搜索条样式 */
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 1rem;
  padding: 0.75rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  gap: 0.75rem;
}

.search-icon {
  width: 20px;
  height: 20px;
  color: #9ca3af;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.9375rem;
  color: #1f2937;
}

.search-input::placeholder {
  color: #9ca3af;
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

.barcode-btn {
  width: 24px;
  height: 24px;
  background: #d1fae5;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #10b981;
  cursor: pointer;
  flex-shrink: 0;
}

.barcode-btn svg {
  width: 18px;
  height: 18px;
}

.cancel-btn {
  background: none;
  border: none;
  color: #10b981;
  font-size: 0.9375rem;
  padding: 0 0.5rem;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  font-weight: 500;
}

/* 位置标签 */
.location-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 1rem;
  background: #f9fafb;
}

.location-tag {
  padding: 0.3rem 0.6rem;
  background: white;
  border-radius: 8px;
  color: #42bb99;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  user-select: none;
}

.location-tag:active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transform: scale(0.95);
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
  display: block;
  margin-bottom: 1rem;
  background-image: url(../assets/nodata.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center center;
  width: 100%;
  height: 8rem;
}

.empty-state p {
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
}

.add-first-btn {
  background: #10b981;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
}

.item-wrapper {
  position: relative;
  margin-bottom: 0.8rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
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
  position: relative;
  z-index: 3;
  margin-top: -0.75rem;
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
  position: absolute;
  bottom: 0;
  right: 0;
  z-index: 4;
  background: linear-gradient(-90deg, rgba(255, 255, 255, 0.8) 46%, transparent);
  padding-right: 0.75rem;
  padding-left: 5rem;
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

/* 加载提示 */
.loading-more {
  padding: 2rem;
  text-align: center;
  color: #999;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #f3f3f3;
  border-top: 2px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.no-more {
  padding: 1rem;
  text-align: center;
  color: #999;
  font-size: 0.85rem;
}

/* 回到顶部按钮 */
.back-to-top {
  position: fixed;
  right: 1rem;
  bottom: 5rem;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  padding: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  z-index: 999;
  animation: fadeInUp 0.3s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .back-to-top {
    right: 1rem;
    bottom: 4rem;
    width: 44px;
    height: 44px;
  }
}
</style>
