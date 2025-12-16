<template>
  <div class="page-header">
    <button v-if="showBack" class="back-btn" @click="handleBack">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path
          d="M19 12H5M12 19l-7-7 7-7"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <div class="header-content">
      <slot>
        <h2 class="header-title">{{ title }}</h2>
      </slot>
    </div>

    <div v-if="showRight" class="header-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: true
  },
  showRight: {
    type: Boolean,
    default: false
  },
  backPath: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['back'])

const router = useRouter()

const handleBack = () => {
  if (props.backPath) {
    router.push(props.backPath)
  } else {
    emit('back')
    router.back()
  }
}
</script>

<style scoped>
.page-header {
  background: white;
  padding: 0.5rem 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.back-btn {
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

.header-content {
  flex: 1;
  min-width: 0;
}

.header-title {
  font-size: 1.2rem;
  margin: 0;
  color: #333;
  font-weight: 600;
  text-align: center;
}

.header-right {
  flex-shrink: 0;
  min-width: 48px;
}
</style>
