<template>
  <div ref="selectRef" class="custom-select" :class="{ open: isOpen, dropup: dropUp }">
    <div ref="triggerRef" class="select-trigger" @click="toggleDropdown">
      <span class="select-value" :class="{ placeholder: !modelValue }">
        {{ displayValue }}
      </span>
      <svg class="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M6 9l6 6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <transition name="dropdown">
      <div v-if="isOpen" ref="dropdownRef" class="select-dropdown">
        <div class="dropdown-content">
          <div
            v-for="option in options"
            :key="option.value"
            class="dropdown-item"
            :class="{ active: option.value === modelValue }"
            @click="selectOption(option.value)"
          >
            <span>{{ option.label }}</span>
            <svg
              v-if="option.value === modelValue"
              class="check-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    required: true,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '请选择'
  }
})

const emit = defineEmits(['update:modelValue'])

// 生成唯一ID
const instanceId = `select-${Math.random().toString(36).substr(2, 9)}`

const isOpen = ref(false)
const dropUp = ref(false) // 是否向上展开
const selectRef = ref(null)
const triggerRef = ref(null)
const dropdownRef = ref(null)

const displayValue = computed(() => {
  if (!props.modelValue) return props.placeholder
  const option = props.options.find(opt => opt.value === props.modelValue)
  return option ? option.label : props.placeholder
})

// 检查下拉框位置，决定是否向上展开
const checkDropdownPosition = async () => {
  await nextTick()

  if (!triggerRef.value || !isOpen.value) return

  const triggerRect = triggerRef.value.getBoundingClientRect()
  const viewportHeight = window.innerHeight
  const dropdownHeight = 240 + 16 // 最大高度 + 间距

  // 计算下方剩余空间
  const spaceBelow = viewportHeight - triggerRect.bottom
  // 计算上方剩余空间
  const spaceAbove = triggerRect.top

  // 如果下方空间不足且上方空间更大，则向上展开
  if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
    dropUp.value = true
  } else {
    dropUp.value = false
  }
}

// 广播关闭事件，让其他下拉框关闭
const broadcastClose = () => {
  const event = new CustomEvent('custom-select-open', {
    detail: { instanceId }
  })
  window.dispatchEvent(event)
}

// 监听其他下拉框打开事件
const handleOtherSelectOpen = event => {
  if (event.detail.instanceId !== instanceId && isOpen.value) {
    isOpen.value = false
    dropUp.value = false
  }
}

const toggleDropdown = () => {
  if (!isOpen.value) {
    // 打开前，广播事件让其他下拉框关闭
    broadcastClose()
  }
  isOpen.value = !isOpen.value
}

const selectOption = value => {
  emit('update:modelValue', value)
  isOpen.value = false
  dropUp.value = false
}

const closeDropdown = event => {
  if (!event.target.closest('.custom-select')) {
    isOpen.value = false
    dropUp.value = false
  }
}

// 监听 isOpen 变化，检查位置
watch(isOpen, newValue => {
  if (newValue) {
    checkDropdownPosition()
  } else {
    dropUp.value = false
  }
})

// 监听窗口滚动和调整大小
const handleScroll = () => {
  if (isOpen.value) {
    checkDropdownPosition()
  }
}

const handleResize = () => {
  if (isOpen.value) {
    checkDropdownPosition()
  }
}

onMounted(() => {
  document.addEventListener('click', closeDropdown)
  window.addEventListener('custom-select-open', handleOtherSelectOpen)
  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', closeDropdown)
  window.removeEventListener('custom-select-open', handleOtherSelectOpen)
  window.removeEventListener('scroll', handleScroll, true)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.custom-select {
  position: relative;
  width: 100%;
}

.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1rem;
  background: #f9fafb;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.custom-select.open .select-trigger {
  background: white;
  border-color: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.1);
}

.select-value {
  font-size: 0.9375rem;
  line-height: 1rem;
  color: #1f2937;
  font-weight: 500;
}

.select-value.placeholder {
  color: #9ca3af;
  font-weight: 400;
}

.select-arrow {
  width: 1rem;
  height: 1rem;
  color: #6b7280;
  transition: transform 0.2s;
  flex-shrink: 0;
  stroke-width: 2;
}

.custom-select.open .select-arrow {
  transform: rotate(180deg);
  color: #10b981;
}

/* Dropdown */
.select-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  background: white;
  border-radius: 0.75rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  z-index: 100;
  overflow: hidden;
}

/* 向上展开的样式 */
.custom-select.dropup .select-dropdown {
  top: auto;
  bottom: calc(100% + 0.5rem);
}

.dropdown-content {
  max-height: 240px;
  overflow-y: auto;
  padding: 0.5rem;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.dropdown-content::-webkit-scrollbar {
  display: none;
}

.dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.15s;
  font-size: 0.9375rem;
  color: #4b5563;
}

.dropdown-item:hover {
  background: #f3f4f6;
  color: #1f2937;
}

.dropdown-item.active {
  background: #d1fae5;
  color: #047857;
  font-weight: 500;
}

.check-icon {
  width: 18px;
  height: 18px;
  color: #10b981;
  flex-shrink: 0;
}

/* Dropdown Animation */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

/* 向下展开的动画 */
.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* 向上展开的动画 */
.custom-select.dropup .dropdown-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.custom-select.dropup .dropdown-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
