<template>
  <div class="edit-page">
    <div class="edit-header">
      <button class="back-btn" @click="goBack">
        <span>←</span>
      </button>
      <h2 class="header-title">{{ isEditMode ? '编辑物品' : '添加物品' }}</h2>
      <div class="header-spacer"></div>
    </div>

    <div class="edit-content">
      <form @submit.prevent="handleSubmit" class="edit-form">
        <!-- 物品图片预览 -->
        <div class="image-preview">
          <span class="placeholder-icon">📦</span>
          <p class="image-hint">暂不支持上传图片</p>
        </div>

        <!-- 表单字段 -->
        <div class="form-section">
          <div class="form-group">
            <label class="form-label required">物品名称</label>
            <input 
              type="text" 
              v-model="formData.name"
              placeholder="请输入物品名称"
              maxlength="50"
              class="form-input"
              :class="{ 'error': errors.name }"
              @input="clearError('name')"
            >
            <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            <span class="char-count">{{ formData.name.length }}/50</span>
          </div>

          <div class="form-group">
            <label class="form-label required">存放位置</label>
            <input 
              type="text" 
              v-model="formData.location"
              placeholder="例如：书房书柜第二层"
              maxlength="100"
              class="form-input"
              :class="{ 'error': errors.location }"
              @input="clearError('location')"
            >
            <span v-if="errors.location" class="error-message">{{ errors.location }}</span>
            <span class="char-count">{{ formData.location.length }}/100</span>
          </div>

          <div class="form-group">
            <label class="form-label">备注说明</label>
            <textarea 
              v-model="formData.note"
              placeholder="可以添加一些补充说明..."
              maxlength="200"
              rows="4"
              class="form-textarea"
              @input="clearError('note')"
            ></textarea>
            <span class="char-count">{{ formData.note.length }}/200</span>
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
import { getItemById, addItem, updateItem } from '../utils/storage'

const router = useRouter()
const route = useRoute()

const isEditMode = computed(() => !!route.params.id)

const formData = reactive({
  name: '',
  location: '',
  note: ''
})

const errors = reactive({
  name: '',
  location: '',
  note: ''
})

// 加载物品数据（编辑模式）
const loadItem = () => {
  if (isEditMode.value) {
    const item = getItemById(route.params.id)
    if (item) {
      formData.name = item.name || ''
      formData.location = item.location || ''
      formData.note = item.note || ''
    } else {
      alert('物品不存在')
      goBack()
    }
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
  } else if (formData.name.length > 50) {
    errors.name = '物品名称不能超过50个字符'
    isValid = false
  }
  
  // 验证存放位置
  if (!formData.location.trim()) {
    errors.location = '请输入存放位置'
    isValid = false
  } else if (formData.location.trim().length < 2) {
    errors.location = '存放位置至少需要2个字符'
    isValid = false
  } else if (formData.location.length > 100) {
    errors.location = '存放位置不能超过100个字符'
    isValid = false
  }
  
  // 验证备注（可选）
  if (formData.note.length > 200) {
    errors.note = '备注说明不能超过200个字符'
    isValid = false
  }
  
  return isValid
}

// 清除单个字段的错误
const clearError = (field) => {
  errors[field] = ''
}

// 提交表单
const handleSubmit = () => {
  if (!validateForm()) {
    // 滚动到第一个错误字段
    const firstError = document.querySelector('.error')
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }
  
  const data = {
    name: formData.name.trim(),
    location: formData.location.trim(),
    note: formData.note.trim()
  }
  
  if (isEditMode.value) {
    // 更新物品
    const updated = updateItem(route.params.id, data)
    if (updated) {
      alert('更新成功')
      router.push(`/item/${route.params.id}`)
    } else {
      alert('更新失败')
    }
  } else {
    // 添加物品
    const newItem = addItem(data)
    if (newItem) {
      alert('添加成功')
      router.push('/search')
    } else {
      alert('添加失败')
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

onMounted(() => {
  loadItem()
})
</script>

<style scoped>
.edit-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.edit-header {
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

.edit-content {
  padding: 1.5rem;
}

.image-preview {
  width: 150px;
  height: 150px;
  margin: 0 auto 2rem;
  border-radius: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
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

.form-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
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
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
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
  right: 0;
  bottom: -1.5rem;
  font-size: 0.85rem;
  color: #999;
}

.form-actions {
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

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .edit-content {
    padding: 1rem;
  }

  .image-preview {
    width: 120px;
    height: 120px;
  }

  .placeholder-icon {
    font-size: 3rem;
  }
}
</style>

