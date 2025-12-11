import { ref } from 'vue'

const toastState = ref({
  show: false,
  message: '',
  type: 'info',
  duration: 2000
})

export const useToast = () => {
  const showToast = (message, type = 'info', duration = 2000) => {
    toastState.value = {
      show: true,
      message,
      type,
      duration
    }
  }

  const success = (message, duration = 2000) => {
    showToast(message, 'success', duration)
  }

  const error = (message, duration = 2000) => {
    showToast(message, 'error', duration)
  }

  const warning = (message, duration = 2000) => {
    showToast(message, 'warning', duration)
  }

  const info = (message, duration = 2000) => {
    showToast(message, 'info', duration)
  }

  const close = () => {
    toastState.value.show = false
  }

  return {
    toastState,
    showToast,
    success,
    error,
    warning,
    info,
    close
  }
}
