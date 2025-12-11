<template>
  <router-view />
  <Toast
    :show="toastState.show"
    :message="toastState.message"
    :type="toastState.type"
    :duration="toastState.duration"
    @close="close"
  />
</template>

<script setup>
import Toast from './components/Toast.vue'
import { useToast } from './composables/useToast'

const { toastState, close } = useToast()
</script>
