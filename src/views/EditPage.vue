<template>
  <div class="edit-page">
    <!-- Custom Header -->
    <div class="page-header">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            d="M15 18l-6-6 6-6"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <h1 class="header-title">{{ isEditMode ? '编辑物品' : '录入新物品' }}</h1>
      <div class="header-spacer"></div>
    </div>

    <div class="edit-content">
      <form class="edit-form" @submit.prevent="handleSubmit">
        <!-- Photo Upload Area -->
        <div class="photo-upload-area" @click="triggerFileInput">
          <img
            v-if="formData.thumb || formData.imageUrl"
            :src="formData.thumb || formData.imageUrl"
            alt="物品图片"
            class="uploaded-image"
          />
          <div v-else class="upload-placeholder">
            <div class="camera-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <p class="upload-hint">拍张照片或上传图片</p>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            style="display: none"
            @change="handleImageUpload"
          />
        </div>

        <!-- Form Fields -->
        <div class="form-section">
          <!-- Item Name & Category -->
          <div class="form-group">
            <label class="form-label">物品名称</label>
            <div class="location-selectors">
              <input
                v-model="formData.name"
                type="text"
                placeholder="例如：蓝色旅行箱"
                maxlength="20"
                class="form-input"
                :class="{ error: errors.name }"
                @input="clearError('name')"
              />
              <CustomSelect
                v-model="formData.category"
                :options="categoryOptions"
                placeholder="分类"
                class="category-select"
              />
            </div>
            <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
          </div>

          <!-- Location -->
          <div class="form-group">
            <label class="form-label">存放位置</label>
            <div class="location-selectors">
              <CustomSelect v-model="formData.room" :options="roomOptions" placeholder="选择房间" />
              <input
                v-model="formData.furniture"
                type="text"
                placeholder="例如：玄关柜"
                maxlength="10"
                class="form-input"
                :class="{ error: errors.furniture }"
                @input="clearError('furniture')"
              />
            </div>
            <div class="location-detail">
              <svg class="location-icon" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                />
              </svg>
              <input
                v-model="formData.locationDetail"
                type="text"
                placeholder="详细位置描述（选填）"
                maxlength="30"
                class="location-input"
              />
            </div>
            <span v-if="errors.location" class="error-message">{{ errors.location }}</span>
          </div>

          <!-- Tags -->
          <div class="form-group">
            <label class="form-label">标签</label>
            <div class="tags-container">
              <div v-for="(tag, index) in formData.tags" :key="index" class="tag-item">
                {{ tag }}
                <button type="button" class="tag-remove" @click="removeTag(index)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M18 6L6 18M6 6l12 12"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <button type="button" class="tag-add" @click="showAddTagDialog">+ 添加标签</button>
            </div>
          </div>

          <!-- Notes (Optional) -->
          <div v-if="isEditMode" class="form-group">
            <label class="form-label">备注说明</label>
            <textarea
              v-model="formData.note"
              placeholder="可以添加一些补充说明..."
              maxlength="100"
              rows="4"
              class="form-textarea"
            ></textarea>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="submit-area">
          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            <svg v-if="!isSubmitting" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M5 13l4 4L19 7"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <span v-if="isSubmitting" class="loading-spinner"></span>
            {{ isSubmitting ? '保存中...' : '确认保存' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Add Tag Dialog -->
    <div v-if="showTagDialog" class="dialog-overlay" @click="closeTagDialog">
      <div class="dialog-content" @click.stop>
        <h3 class="dialog-title">添加标签</h3>
        <input
          v-model="newTag"
          type="text"
          placeholder="输入标签名称"
          maxlength="10"
          class="dialog-input"
          @keyup.enter="addTag"
        />
        <div class="dialog-actions">
          <button type="button" class="dialog-btn dialog-btn-cancel" @click="closeTagDialog">
            取消
          </button>
          <button type="button" class="dialog-btn dialog-btn-confirm" @click="addTag">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  getItemById,
  addItem,
  updateItem,
  ensureStorageReady,
  fetchItems,
  uploadImage
} from '../utils/storage'
import { compressImage } from '../utils/imageHelper'
import { useToast } from '../composables/useToast'
import { getDeviceInfo } from '../utils/deviceHelper'
import CustomSelect from '../components/CustomSelect.vue'
import { ROOM_OPTIONS, CATEGORY_OPTIONS, parseLocation, buildLocation } from '../utils/locationData'

const router = useRouter()
const route = useRoute()
const { success, error } = useToast()
const fileInput = ref(null)
const isSubmitting = ref(false)
const showTagDialog = ref(false)
const newTag = ref('')

const isEditMode = computed(() => !!route.params.id)

// 统一使用公共的房间 / 分类选项
const roomOptions = ROOM_OPTIONS
const categoryOptions = CATEGORY_OPTIONS

const formData = reactive({
  name: '',
  category: '',
  room: '',
  furniture: '',
  locationDetail: '',
  note: '',
  imageUrl: '',
  thumb: '',
  tags: []
})

const errors = reactive({
  name: '',
  location: ''
})

// 监听房间和家具变化，自动组合位置
watch(
  () => [formData.room, formData.furniture, formData.locationDetail],
  () => {
    updateLocation()
  }
)

// 更新位置字符串
const updateLocation = () => {
  const parts = []
  if (formData.room) parts.push(formData.room)
  if (formData.furniture) parts.push(formData.furniture)
  if (formData.locationDetail) parts.push(formData.locationDetail)
  // 内部使用，不直接显示给用户
}

// 加载物品数据（编辑模式）
const loadItem = async () => {
  if (isEditMode.value) {
    await fetchItems()
    const item = getItemById(route.params.id)
    if (item) {
      formData.name = item.name || ''
      formData.category = item.category || ''
      formData.note = item.note || ''
      formData.thumb = item.thumb || item.image || ''
      formData.imageUrl = item.imageUrl || ''
      formData.tags = item.tags || []

      // 解析位置信息（使用公共工具函数）
      if (item.location) {
        const { room, furniture, detail } = parseLocation(item.location)
        formData.room = room
        formData.furniture = furniture
        formData.locationDetail = detail
      }
    } else {
      error('物品不存在')
      goBack()
    }
  }
}

// 触发文件选择
const triggerFileInput = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

// 处理图片上传
const handleImageUpload = async event => {
  const file = event.target.files[0]
  if (!file) return

  try {
    // 生成缩略图（小图，用于列表快速展示）
    const thumbBase64 = await compressImage(file, {
      maxWidth: 400,
      maxHeight: 400,
      quality: 0.75
    })

    // 上传原图（压缩版），获取 URL
    let imageUrl = ''
    try {
      imageUrl = await uploadImage(file)
    } catch (err) {
      // 允许降级：如果上传失败，仍然保留缩略图，本地存储使用
      console.error('上传失败，使用本地缩略图：', err)
      imageUrl = ''
    }

    formData.thumb = thumbBase64
    formData.imageUrl = imageUrl
    success('图片处理完成！')
  } catch (error) {
    error(error.message || '图片上传失败')
  }

  // 清空文件输入
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// 显示添加标签对话框
const showAddTagDialog = () => {
  if (formData.tags.length >= 5) {
    error('最多只能添加5个标签')
    return
  }
  showTagDialog.value = true
  newTag.value = ''
}

// 关闭标签对话框
const closeTagDialog = () => {
  showTagDialog.value = false
  newTag.value = ''
}

// 添加标签
const addTag = () => {
  const tag = newTag.value.trim()
  if (!tag) {
    error('请输入标签名称')
    return
  }
  if (formData.tags.includes(tag)) {
    error('该标签已存在')
    return
  }
  if (formData.tags.length >= 5) {
    error('最多只能添加5个标签')
    return
  }
  formData.tags.push(tag)
  closeTagDialog()
}

// 删除标签
const removeTag = index => {
  formData.tags.splice(index, 1)
}

// 验证表单
const validateForm = () => {
  let isValid = true

  // 清空之前的错误
  errors.name = ''
  errors.location = ''

  // 验证物品名称
  if (!formData.name.trim()) {
    errors.name = '请输入物品名称'
    isValid = false
  } else if (formData.name.trim().length < 2) {
    errors.name = '物品名称至少需要2个字符'
    isValid = false
  }

  // 验证存放位置（至少选择房间或家具之一）
  if (!formData.room && !formData.furniture) {
    errors.location = '请至少选择房间或家具'
    isValid = false
  }

  return isValid
}

// 清除单个字段的错误
const clearError = field => {
  errors[field] = ''
}

// 提交表单
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  if (isSubmitting.value) return
  isSubmitting.value = true

  try {
    // 组合位置信息（使用公共工具函数）
    const location = buildLocation(formData.room, formData.furniture, formData.locationDetail)

    // 获取设备信息
    const deviceInfo = getDeviceInfo()
    const data = {
      name: formData.name.trim(),
      category: formData.category || '',
      location: location,
      note: formData.note.trim(),
      imageUrl: formData.imageUrl || '',
      thumb: formData.thumb || '',
      tags: formData.tags || [],
      device: deviceInfo?.device
    }

    if (isEditMode.value) {
      // 更新物品
      const updated = await updateItem(route.params.id, data)
      if (updated) {
        success('更新成功！')
        router.back()
      } else {
        error('更新失败')
      }
    } else {
      // 添加物品
      const newItem = await addItem(data)
      if (newItem) {
        success('添加成功！')
        router.push('/')
      } else {
        error('添加失败')
      }
    }
  } catch (err) {
    error(err.message || '保存失败')
  } finally {
    isSubmitting.value = false
  }
}

// 返回
const goBack = () => {
  router.back()
}

onMounted(async () => {
  await ensureStorageReady()
  loadItem()
})
</script>

<style scoped>
.edit-page {
  min-height: 100vh;
  background: white;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.edit-page::-webkit-scrollbar {
  display: none;
}

/* Custom Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: white;
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid #f3f4f6;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4b5563;
  cursor: pointer;
}

.back-btn svg {
  width: 20px;
  height: 20px;
  stroke-width: 2;
}

.header-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.header-spacer {
  width: 40px;
}

/* Content */
.edit-content {
  flex: 1;
  padding: 1.5rem;
  padding-bottom: 120px;
}

/* Photo Upload Area */
.photo-upload-area {
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: 1.5rem;
  border: 2px dashed #d1d5db;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-bottom: 2rem;
  overflow: hidden;
  position: relative;
}

.uploaded-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: #9ca3af;
}

.camera-icon {
  color: #10b981;
}

.camera-icon svg {
  width: 48px;
  height: 48px;
}

.upload-hint {
  font-size: 0.875rem;
  font-weight: 500;
  margin: 0;
}

/* Form Section */
.form-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 8rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-input {
  width: 100%;
  padding: 0.875rem 1rem;
  background: #f9fafb;
  border: none;
  border-radius: 0.75rem;
  font-size: 0.9375rem;
  color: #1f2937;
  font-weight: 500;
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  ring: 2px;
  ring-color: #10b981;
  background: white;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

.form-input.error {
  border: 1px solid #ef4444;
}

.form-input::placeholder {
  color: #9ca3af;
  font-weight: 400;
}

/* Location Selectors */
.location-selectors {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.location-detail {
  position: relative;
  display: flex;
  align-items: center;
}

.location-icon {
  position: absolute;
  left: 1rem;
  width: 20px;
  height: 20px;
  color: #10b981;
}

.location-input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 2.75rem;
  background: #f9fafb;
  border: none;
  border-radius: 0.75rem;
  font-size: 0.875rem;
  color: #1f2937;
}

.location-input:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

/* Tags */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.75rem;
  background: #d1fae5;
  color: #047857;
  border: 1px solid #a7f3d0;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
}

.tag-remove {
  background: none;
  border: none;
  padding: 0;
  width: 16px;
  height: 16px;
  color: #047857;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tag-remove svg {
  width: 12px;
  height: 12px;
  stroke-width: 2;
}

.tag-add {
  padding: 0.375rem 0.75rem;
  background: #f3f4f6;
  color: #6b7280;
  border: 1px dashed #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

/* Textarea */
.form-textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  background: #f9fafb;
  border: none;
  border-radius: 0.75rem;
  font-size: 0.9375rem;
  color: #1f2937;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
}

.form-textarea:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

/* Error Message */
.error-message {
  font-size: 0.875rem;
  color: #ef4444;
  margin-top: -0.25rem;
}

/* Submit Area */
.submit-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.75rem 1.5rem;
  padding-bottom: calc(0.75rem + env(safe-area-inset-bottom));
  background: white;
  border-top: 1px solid #f3f4f6;
  z-index: 100;
}

.submit-btn {
  width: 100%;
  padding: 1rem;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 1rem;
  font-size: 1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 8px 16px rgba(16, 185, 129, 0.2);
  cursor: pointer;
  transition: all 0.2s;
}

.submit-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.submit-btn svg {
  width: 20px;
  height: 20px;
  stroke-width: 2.5;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Dialog */
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-content {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  width: 90%;
  max-width: 320px;
}

.dialog-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.dialog-input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  color: #1f2937;
  margin-bottom: 1rem;
}

.dialog-input:focus {
  outline: none;
  border-color: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

.dialog-actions {
  display: flex;
  gap: 0.75rem;
}

.dialog-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}

.dialog-btn-cancel {
  background: #f3f4f6;
  color: #4b5563;
}

.dialog-btn-confirm {
  background: #10b981;
  color: white;
}

/* Responsive */
@media (max-width: 480px) {
  .edit-content {
    padding: 1rem;
  }

  .location-selectors {
    flex-direction: row;
  }
}
</style>
