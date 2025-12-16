<template>
  <div class="profile-page">
    <div class="page-main">
      <!-- 顶部设置按钮 -->
      <div class="top-actions">
        <button class="icon-button" @click="openSettings">
          <i class="fas fa-cog"></i>
        </button>
      </div>

      <!-- 个人信息 -->
      <div class="profile-info">
        <div class="avatar-wrapper">
          <img
            class="avatar"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
            alt="用户头像"
          />
          <div class="avatar-status">
            <i class="fas fa-check"></i>
          </div>
        </div>
        <div class="profile-text">
          <h1 class="profile-name">Alex Chen</h1>
          <p class="profile-subtitle">家庭管理员 · 已加入 {{ joinedDays }} 天</p>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-bg stat-bg-left"></div>
          <i class="fas fa-cubes stat-icon indigo"></i>
          <div class="stat-content">
            <span class="stat-number">{{ itemsCount }}</span>
            <span class="stat-label">物品总量</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-bg stat-bg-right"></div>
          <i class="fas fa-chart-pie stat-icon green"></i>
          <div class="stat-content">
            <span class="stat-number">{{ storageSize }}</span>
            <span class="stat-label">数据占用</span>
          </div>
        </div>
      </div>

      <!-- 管理与数据 -->
      <div class="section">
        <p class="section-title">管理与数据</p>

        <div class="card-group">
          <div class="menu-item" @click="openFamilyManagement">
            <div class="menu-left">
              <div class="menu-icon orange">
                <i class="fas fa-users"></i>
              </div>
              <span class="menu-text">家庭成员管理</span>
            </div>
            <i class="fas fa-chevron-right menu-arrow"></i>
          </div>

          <div class="menu-item" @click="handleExportExcel">
            <div class="menu-left">
              <div class="menu-icon blue">
                <i class="fas fa-file-export"></i>
              </div>
              <span class="menu-text">导出物品数据 (Excel)</span>
            </div>
            <i class="fas fa-chevron-right menu-arrow"></i>
          </div>

          <div class="menu-item" @click="openTagSettings">
            <div class="menu-left">
              <div class="menu-icon purple">
                <i class="fas fa-tags"></i>
              </div>
              <span class="menu-text">分类标签设置</span>
            </div>
            <i class="fas fa-chevron-right menu-arrow"></i>
          </div>
        </div>

        <div class="card-group">
          <div class="menu-item" @click="openHelp">
            <div class="menu-left">
              <div class="menu-icon gray">
                <i class="fas fa-question-circle"></i>
              </div>
              <span class="menu-text">帮助与反馈</span>
            </div>
          </div>
        </div>

        <p class="version-text">Version 2.0.1 (Build 108)</p>
      </div>
    </div>

    <!-- 底部导航 -->
    <div class="bottom-nav">
      <div class="nav-item" @click="goHome">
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

      <div class="floating-add-btn" @click="goAdd">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="12" y1="5" x2="12" y2="19" stroke-width="2.5" stroke-linecap="round" />
          <line x1="5" y1="12" x2="19" y2="12" stroke-width="2.5" stroke-linecap="round" />
        </svg>
      </div>

      <div class="nav-item active" @click="goProfile">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
          />
        </svg>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getItems, fetchItems, ensureStorageReady, exportData } from '../utils/storage'
import { useToast } from '../composables/useToast'

const router = useRouter()
const { success, error, info } = useToast()

const items = ref([])

const itemsCount = computed(() => items.value.length)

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

// 先写死 365 天，后续可以根据首次使用时间来计算
const joinedDays = 365

const loadItems = async () => {
  await fetchItems()
  items.value = getItems()
  storageSize.value = calculateStorageSize()
}

const goHome = () => {
  router.push('/')
}

const goAdd = () => {
  router.push('/add')
}

const goProfile = () => {
  // 当前页，无需跳转
}

const handleExportExcel = async () => {
  try {
    await exportData()
    success('数据导出成功！')
  } catch (err) {
    error('导出失败：' + (err.message || err))
  }
}

const openFamilyManagement = () => {
  info('家庭成员管理功能即将上线～')
}

const openTagSettings = () => {
  info('标签管理功能即将上线～')
}

const openHelp = () => {
  info('可以通过 GitHub Issues 或邮件反馈问题～')
}

const openSettings = () => {
  info('设置功能即将上线～')
}

onMounted(async () => {
  await ensureStorageReady()
  await loadItems()
})
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: #eef2f6;
  display: flex;
  flex-direction: column;
  position: relative;
  padding-bottom: 80px;
  background: url(/src/assets/bg.png) no-repeat top left / 80%;
}

.page-main {
  flex: 1;
  padding: 1rem 1.5rem 2rem;
  overflow-y: auto;
}

.top-actions {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.5rem;
}

.icon-button {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: #ffffff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
  color: #4b5563;
  cursor: pointer;
}

.icon-button i {
  font-size: 16px;
}

.profile-info {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.75rem;
}

.avatar-wrapper {
  position: relative;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 999px;
  object-fit: cover;
  border: 4px solid #ffffff;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
}

.avatar-status {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: #22c55e;
  border: 2px solid #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 10px;
}

.profile-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.profile-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.profile-subtitle {
  font-size: 0.875rem;
  color: #6b7280;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.75rem;
}

.stat-card {
  position: relative;
  background: #ffffff;
  border-radius: 1.25rem;
  padding: 0.9rem 1rem;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
  border: 1px solid #f3f4f6;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  height: 110px;
}

.stat-bg {
  position: absolute;
  width: 64px;
  height: 64px;
  border-radius: 999px;
  opacity: 0.5;
}

.stat-bg-left {
  right: -16px;
  top: -16px;
  background: #e0e7ff;
}

.stat-bg-right {
  right: -16px;
  top: -16px;
  background: #d1fae5;
}

.stat-icon {
  position: relative;
  z-index: 1;
  font-size: 1.25rem;
  margin-bottom: 0.35rem;
}

.stat-icon.indigo {
  color: #4f46e5;
}

.stat-icon.green {
  color: #10b981;
}

.stat-content {
  position: relative;
  z-index: 1;
}

.stat-number {
  display: block;
  font-size: 1.6rem;
  font-weight: 800;
  color: #111827;
}

.stat-label {
  font-size: 0.75rem;
  color: #6b7280;
}

.section {
  margin-bottom: 1rem;
}

.section-title {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #9ca3af;
  margin-bottom: 0.5rem;
  padding-left: 0.25rem;
}

.card-group {
  background: #ffffff;
  border-radius: 1.5rem;
  border: 1px solid #f3f4f6;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
  padding: 0.25rem 0.35rem;
  margin-bottom: 0.75rem;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.9rem;
  border-radius: 1.1rem;
  cursor: pointer;
  transition: background 0.15s ease;
}

.menu-item + .menu-item {
  margin-top: 0.1rem;
}

.menu-item:hover {
  background: #f9fafb;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.menu-icon {
  width: 40px;
  height: 40px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.menu-icon.orange {
  background: #fff7ed;
  color: #f97316;
}

.menu-icon.blue {
  background: #eff6ff;
  color: #3b82f6;
}

.menu-icon.purple {
  background: #f5f3ff;
  color: #8b5cf6;
}

.menu-icon.gray {
  background: #f3f4f6;
  color: #6b7280;
}

.menu-text {
  font-size: 0.95rem;
  color: #374151;
  font-weight: 500;
}

.menu-arrow {
  font-size: 0.75rem;
  color: #d1d5db;
}

.version-text {
  text-align: center;
  font-size: 0.7rem;
  color: #9ca3af;
  margin-top: 1.25rem;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: #ffffff;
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

@media (max-width: 480px) {
  .profile-name {
    font-size: 1.35rem;
  }

  .avatar {
    width: 72px;
    height: 72px;
  }
}
</style>
