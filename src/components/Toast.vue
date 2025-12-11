<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="visible" class="toast-container">
        <div class="toast" :class="[`toast-${type}`]">
          <span class="toast-icon">{{ icon }}</span>
          <span class="toast-message">{{ message }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'info',
    validator: value => ['success', 'error', 'warning', 'info'].includes(value)
  },
  duration: {
    type: Number,
    default: 2000
  },
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const visible = ref(false)
let timer = null

const icon = computed(() => {
  const iconMap = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }
  return iconMap[props.type] || iconMap.info
})

watch(
  () => props.show,
  newVal => {
    if (newVal) {
      visible.value = true
      clearTimeout(timer)
      timer = setTimeout(() => {
        visible.value = false
        emit('close')
      }, props.duration)
    }
  }
)
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  font-size: 0.95rem;
  max-width: 80vw;
  min-width: 200px;
}

.toast-icon {
  font-size: 1.25rem;
  font-weight: bold;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.toast-message {
  color: #333;
  line-height: 1.5;
}

/* 成功提示 */
.toast-success .toast-icon {
  background: #10b981;
  color: white;
}

/* 错误提示 */
.toast-error .toast-icon {
  background: #ef4444;
  color: white;
}

/* 警告提示 */
.toast-warning .toast-icon {
  background: #f59e0b;
  color: white;
}

/* 信息提示 */
.toast-info .toast-icon {
  background: #667eea;
  color: white;
}

/* 动画效果 */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

@media (max-width: 768px) {
  .toast {
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
    max-width: 90vw;
  }

  .toast-icon {
    font-size: 1.1rem;
    width: 22px;
    height: 22px;
  }
}
</style>
