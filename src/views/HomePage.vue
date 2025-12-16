<template>
  <div class="home-page">
    <!-- Main Content -->
    <div class="main-content">
      <!-- Header -->
      <div class="header">
        <div class="greeting">
          <p class="greeting-text">{{ getGreeting() }},主人</p>
          <h1 class="title">家里共收纳{{ items.length }}件</h1>
          <h1 class="title">收纳物品</h1>
        </div>
        <div class="avatar" @click="showSettings">
          <img
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
            alt="用户头像"
          />
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8" stroke-width="2" />
          <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round" />
        </svg>
        <input
          type="text"
          class="search-input"
          placeholder="搜索物品名称或位置..."
          readonly
          @focus="goToSearch"
        />
        <div class="barcode-btn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M2 6h2v12H2V6zm3 0h1v12H5V6zm2 0h2v12H7V6zm3 0h1v12h-1V6zm2 0h3v12h-3V6zm4 0h1v12h-1V6zm2 0h2v12h-2V6zm3 0h1v12h-1V6z"
            />
          </svg>
        </div>
      </div>

      <!-- Categories -->
      <div class="section">
        <div class="section-header">
          <h2 class="section-title">按位置浏览</h2>
          <span class="view-all" @click="goToSearch">查看全部</span>
        </div>
        <div class="categories">
          <div
            v-for="category in categories"
            :key="category.id"
            class="category-item"
            @click="goToSearchWithLocation(category.name)"
          >
            <div class="category-icon"></div>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>

      <!-- Recent Items -->
      <div class="section">
        <div class="section-header">
          <h2 class="section-title">最近录入</h2>
        </div>
        <div v-if="recentItems.length > 0" class="items-grid">
          <div
            v-for="item in recentItems"
            :key="item.id"
            class="item-card"
            @click="goToDetail(item.id)"
          >
            <div class="item-image">
              <img v-if="item.thumb" :src="item.thumb" :alt="item.name" />
              <div v-else class="item-image-placeholder">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"
                  />
                </svg>
              </div>
            </div>
            <h3 class="item-name">{{ item.name }}</h3>
            <div class="item-location">
              <svg class="location-icon" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                />
              </svg>
              <span>{{ item.location }}</span>
            </div>
          </div>
        </div>
        <div v-else class="empty-state"></div>
      </div>
    </div>

    <!-- Bottom Nav -->
    <div class="bottom-nav">
      <div class="nav-item active" @click="goToHome">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="19" r="1" />
          <circle cx="5" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="7.5" cy="7.5" r="1" />
          <circle cx="16.5" cy="7.5" r="1" />
          <circle cx="7.5" cy="16.5" r="1" />
          <circle cx="16.5" cy="16.5" r="1" />
        </svg>
        <span>发现</span>
      </div>

      <!-- Floating Add Button -->
      <div class="floating-add-btn" @click="goToAdd">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="12" y1="5" x2="12" y2="19" stroke-width="2.5" stroke-linecap="round" />
          <line x1="5" y1="12" x2="19" y2="12" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      </div>

      <div class="nav-item" @click="goToProfile">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
          />
        </svg>
        <span>我的</span>
      </div>
    </div>

    <!-- Data Management Actions (hidden by default, accessible through settings) -->
    <div v-if="showDataActions" class="data-modal">
      <div class="modal-content">
        <h3>数据管理</h3>
        <button @click="handleExport">导出数据</button>
        <label>
          导入数据
          <input
            ref="fileInput"
            type="file"
            accept=".json"
            style="display: none"
            @change="handleImport"
          />
        </label>
        <button @click="showDataActions = false">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, fetchItems, exportData, importData, ensureStorageReady } from '../utils/storage'
import { useToast } from '../composables/useToast'
import { ROOM_OPTIONS } from '@/utils/locationData'

const router = useRouter()
const { success, error } = useToast()
const fileInput = ref(null)
const showDataActions = ref(false)
const items = ref([])

// 分类数据
const categories = ROOM_OPTIONS.slice(0, 4).map(({ label, key }) => ({ name: label, id: key }))

// 获取最近录入的物品（最多4个）
const recentItems = computed(() => {
  return items.value.slice(0, 4)
})

// 获取问候语
const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 6) return '凌晨好'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  if (hour < 22) return '晚上好'
  return '夜深了'
}

// 加载物品数据
const loadItems = async () => {
  await fetchItems()
  items.value = getItems()
}

// 显示设置
const showSettings = () => {
  showDataActions.value = true
}

// 跳转首页（当前页，预留给底部导航统一处理）
const goToHome = () => {
  router.push('/')
}

// 跳转到我的页面
const goToProfile = () => {
  router.push('/profile')
}

// 跳转到搜索页面
const goToSearch = () => {
  router.push('/search')
}

// 跳转到搜索页面并带位置参数
const goToSearchWithLocation = location => {
  router.push({
    path: '/search',
    query: { keyword: location }
  })
}

// 跳转到新增页面
const goToAdd = () => {
  router.push('/add')
}

// 跳转到详情页面
const goToDetail = id => {
  router.push(`/item/${id}`)
}

// 导出数据
const handleExport = async () => {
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
    loadItems()
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  } catch (err) {
    error('导入失败：' + err.message)
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}

onMounted(async () => {
  await ensureStorageReady()
  await loadItems()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;
  position: relative;
  padding-bottom: 80px;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.5rem;
}

/* 隐藏滚动条 */
.main-content::-webkit-scrollbar {
  display: none;
}

.main-content {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.greeting-text {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.25rem 0;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Search Bar */
.search-bar {
  position: relative;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  background: white;
  border-radius: 1rem;
  padding: 0.75rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.search-icon {
  width: 20px;
  height: 20px;
  color: #9ca3af;
  margin-right: 0.75rem;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.9375rem;
  color: #1f2937;
  background: transparent;
}

.search-input::placeholder {
  color: #9ca3af;
}

.barcode-btn {
  width: 32px;
  height: 32px;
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

/* Section */
.section {
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.view-all {
  font-size: 0.875rem;
  font-weight: 500;
  color: #10b981;
  cursor: pointer;
}

/* Categories */
.categories {
  display: flex;
  justify-content: space-between;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.categories::-webkit-scrollbar {
  display: none;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  flex-shrink: 0;
}

.category-icon {
  width: 64px;
  height: 64px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.category-icon::after {
  font-family: 'Font Awesome 6 Free';
  font-weight: 900;
  font-size: 1.25rem;
}

.category-item:nth-child(1) .category-icon {
  background-color: #fed7aa;
}

.category-item:nth-child(1) .category-icon::after {
  content: '\f4b8';
  color: #f97316;
}

.category-item:nth-child(2) .category-icon {
  background-color: #bfdbfe;
}

.category-item:nth-child(2) .category-icon::after {
  content: '\f236';
  color: #3b82f6;
}

.category-item:nth-child(3) .category-icon {
  background-color: #e9d5ff;
}

.category-item:nth-child(3) .category-icon::after {
  content: '\f109';
  color: #a855f7;
}

.category-item:nth-child(4) .category-icon {
  background-color: #a7f3d0;
}

.category-item:nth-child(4) .category-icon::after {
  content: '\f49e';
  color: #10b981;
}

.category-name {
  font-size: 0.75rem;
  font-weight: 500;
  color: #4b5563;
}

/* Items Grid */
.items-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
.empty-state {
  background: url('../assets/empty.png') no-repeat center center;
  background-size: contain;
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-card {
  background: white;
  border-radius: 1rem;
  padding: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.item-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.item-image {
  height: 128px;
  border-radius: 0.75rem;
  background: #f3f4f6;
  margin-bottom: 0.75rem;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-image-placeholder {
  color: #d1d5db;
}

.item-image-placeholder svg {
  width: 48px;
  height: 48px;
}

.item-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.25rem 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-location {
  display: flex;
  align-items: flex-start;
  font-size: 0.75rem;
  color: #6b7280;
  gap: 0.25rem;
  line-height: 1.4;
  min-height: 0;
}

.item-location span {
  flex: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  word-break: break-all;
  line-height: 1.4;
}

.location-icon {
  width: 14px;
  height: 14px;
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* Bottom Nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: white;
  border-top: 1px solid #f3f4f6;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0.75rem 1.5rem calc(0.75rem + env(safe-area-inset-bottom));
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  color: #9ca3af;
  transition: color 0.2s;
}

.nav-item.active {
  color: #10b981;
}

.nav-item svg {
  width: 24px;
  height: 24px;
}

.nav-item span {
  font-size: 0.625rem;
  font-weight: 500;
}

.floating-add-btn {
  width: 56px;
  height: 56px;
  background: #10b981;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 8px 16px rgba(16, 185, 129, 0.3);
  cursor: pointer;
  margin-top: -2rem;
  transition: transform 0.2s;
}

.floating-add-btn:active {
  transform: scale(0.95);
}

.floating-add-btn svg {
  width: 28px;
  height: 28px;
}

/* Data Modal */
.data-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  max-width: 320px;
  width: 90%;
}

.modal-content h3 {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
}

.modal-content button,
.modal-content label {
  display: block;
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 0.75rem;
  background: #f3f4f6;
  border: none;
  border-radius: 0.5rem;
  color: #1f2937;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
}

.modal-content button:hover,
.modal-content label:hover {
  background: #e5e7eb;
}

/* Responsive */
@media (max-width: 480px) {
  .title {
    font-size: 1.25rem;
  }

  .category-icon {
    width: 56px;
    height: 56px;
  }
}
</style>
