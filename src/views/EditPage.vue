<template>
  <div class="edit-page">
    <PageHeader
      :title="isEditMode ? '编辑物品' : '添加物品'"
      :back-path="isEditMode ? `/item/${route.params.id}` : '/'"
    />

    <div class="edit-content">
      <form class="edit-form" @submit.prevent="handleSubmit">
        <!-- 物品图片预览 -->
        <div class="image-preview" @click="triggerFileInput">
          <img
            v-if="formData.thumb || formData.imageUrl"
            :src="formData.thumb || formData.imageUrl"
            alt="物品图片"
            class="preview-image"
          />
          <div v-else class="placeholder-content">
            <span class="placeholder-icon">📦</span>
            <p class="image-hint">点击上传图片</p>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            style="display: none"
            @change="handleImageUpload"
          />
          <button
            v-if="formData.thumb || formData.imageUrl"
            type="button"
            class="remove-image-btn"
            @click.stop="removeImage"
          >
            删除图片
          </button>
        </div>
        <!-- 表单字段 -->
        <div class="form-section">
          <div class="form-group">
            <label class="form-label required">物品名称</label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="请输入物品名称"
              maxlength="10"
              class="form-input"
              :class="{ error: errors.name }"
              @input="clearError('name')"
            />
            <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            <span class="char-count">{{ formData.name.length }}/10</span>
          </div>

          <div class="form-group">
            <label class="form-label required">存放位置</label>
            <input
              v-model="formData.location"
              type="text"
              placeholder="例如：书房书柜第二层"
              maxlength="20"
              class="form-input"
              :class="{ error: errors.location }"
              @input="clearError('location')"
            />
            <span v-if="errors.location" class="error-message">{{ errors.location }}</span>
            <span class="char-count">{{ formData.location.length }}/20</span>
          </div>

          <div class="form-group">
            <label class="form-label">备注说明</label>
            <textarea
              v-model="formData.note"
              placeholder="可以添加一些补充说明..."
              maxlength="50"
              rows="4"
              class="form-textarea"
              @input="clearError('note')"
            ></textarea>
            <span class="char-count">{{ formData.note.length }}/50</span>
          </div>
        </div>

        <!-- 提交按钮 -->
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">
            <span class="btn-icon">💾</span>
            {{ isEditMode ? '保存修改' : '添加物品' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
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
import PageHeader from '../components/PageHeader.vue'

const router = useRouter()
const route = useRoute()
const { success, error } = useToast()
const fileInput = ref(null)

const isEditMode = computed(() => !!route.params.id)

const formData = reactive({
  name: '',
  location: '',
  note: '',
  imageUrl: '',
  thumb: ''
})

const errors = reactive({
  name: '',
  location: '',
  note: ''
})

// 加载物品数据（编辑模式）
const loadItem = async () => {
  if (isEditMode.value) {
    await fetchItems()
    const item = getItemById(route.params.id)
    if (item) {
      formData.name = item.name || ''
      formData.location = item.location || ''
      formData.note = item.note || ''
      formData.thumb = item.thumb || item.image || ''
      formData.imageUrl = item.imageUrl || ''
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

// 删除图片
const removeImage = () => {
  if (confirm('确定要删除这张图片吗？')) {
    formData.thumb = ''
    formData.imageUrl = ''
  }
}

// 验证表单
const validateForm = () => {
  let isValid = true

  // 清空之前的错误
  errors.name = ''
  errors.location = ''
  errors.note = ''

  // 验证物品名称
  if (!formData.name.trim()) {
    errors.name = '请输入物品名称'
    isValid = false
  } else if (formData.name.trim().length < 2) {
    errors.name = '物品名称至少需要2个字符'
    isValid = false
  } else if (formData.name.length > 10) {
    errors.name = '物品名称不能超过10个字符'
    isValid = false
  }

  // 验证存放位置
  if (!formData.location.trim()) {
    errors.location = '请输入存放位置'
    isValid = false
  } else if (formData.location.trim().length < 2) {
    errors.location = '存放位置至少需要2个字符'
    isValid = false
  } else if (formData.location.length > 20) {
    errors.location = '存放位置不能超过20个字符'
    isValid = false
  }

  // 验证备注（可选）
  if (formData.note.length > 50) {
    errors.note = '备注说明不能超过50个字符'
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
    // 滚动到第一个错误字段
    const firstError = document.querySelector('.error')
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }

  // 获取设备信息
  const deviceInfo = getDeviceInfo()
  const data = {
    name: formData.name.trim(),
    location: formData.location.trim(),
    note: formData.note.trim(),
    image: '', // 移除旧字段
    imageUrl: formData.imageUrl || '',
    thumb: formData.thumb || '',
    device: deviceInfo?.device // 添加设备信息
  }

  if (isEditMode.value) {
    // 更新物品
    const updated = await updateItem(route.params.id, data)
    if (updated) {
      success('更新成功！')
      router.push(`/item/${route.params.id}`)
    } else {
      error('更新失败')
    }
  } else {
    // 添加物品
    const newItem = await addItem(data)
    if (newItem) {
      success('添加成功！')
      router.push('/search')
    } else {
      error('添加失败')
    }
  }
}

// 返回
const goBack = () => {
  if (isEditMode.value) {
    router.push(`/item/${route.params.id}`)
  } else {
    router.push('/')
  }
}

onMounted(async () => {
  await ensureStorageReady()
  loadItem()
})
</script>

<style scoped>
.edit-content {
  padding: 1.5rem;
  flex: 1;
  overflow: auto;
}

.image-preview {
  position: relative;
  width: 100%;
  min-height: 150px;
  max-height: 300px;
  padding-bottom: 1rem;
  border-radius: 16px 16px 0 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  overflow: hidden;
  z-index: 0;
}

.placeholder-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.placeholder-icon {
  font-size: 4rem;
}

.image-hint {
  color: white;
  font-size: 0.85rem;
  margin: 0.5rem 0 0;
  opacity: 0.9;
}

.preview-image {
  width: 100%;
  height: 100%;
  max-height: 280px;
  object-fit: contain;
  cursor: pointer;
}

.remove-image-btn {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.5rem;
  font-size: 0.85rem;
  opacity: 0.9;
}

.form-section {
  position: relative;
  z-index: 1;
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin: -1rem 0 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1rem;
  position: relative;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-size: 0.95rem;
  color: #333;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-label.required::after {
  content: '*';
  color: #f44336;
  margin-left: 0.25rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  color: #333;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-input.error,
.form-textarea.error {
  border-color: #f44336;
}

.form-input.error:focus,
.form-textarea.error:focus {
  box-shadow: 0 0 0 3px rgba(244, 67, 54, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
}

.error-message {
  display: block;
  color: #f44336;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.char-count {
  position: absolute;
  right: 0.5rem;
  bottom: 0.5rem;
  font-size: 0.8rem;
  line-height: 1rem;
  color: #999;
}

.form-actions {
  display: flex;
  gap: 1rem;
}

.btn {
  flex: 1;
  padding: 0.6rem;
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

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

@media (max-width: 768px) {
  .edit-content {
    padding: 1rem;
  }

  .placeholder-icon {
    font-size: 3rem;
  }
}
</style>
