<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-xl shadow-2xl max-w-md w-full animate-in">
      <!-- Header -->
      <div class="bg-gradient-to-r from-primary to-primary-dark p-6 sm:p-8">
        <h2 class="text-xl sm:text-2xl font-bold text-white">{{ title }}</h2>
      </div>

      <!-- Content -->
      <div class="p-6 sm:p-8">
        <p class="text-gray-700 text-sm sm:text-base leading-relaxed">{{ message }}</p>
      </div>

      <!-- Actions -->
      <div class="bg-gray-50 px-6 sm:px-8 py-4 flex flex-col sm:flex-row gap-3 sm:gap-4 rounded-b-xl">
        <button
          @click="cancel"
          class="px-4 py-2.5 sm:py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition-colors flex-1"
        >
          Cancel
        </button>
        <button
          @click="confirm"
          :disabled="isLoading"
          class="px-4 py-2.5 sm:py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold transition-colors flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span v-if="isLoading" class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

/**
 * ConfirmDialog - Reusable confirmation modal
 */
defineProps({
  title: {
    type: String,
    default: 'Confirm',
  },
  message: {
    type: String,
    default: 'Are you sure?',
  },
  confirmLabel: {
    type: String,
    default: 'Confirm',
  },
  isLoading: Boolean,
})

const emit = defineEmits(['confirm', 'cancel'])

const isOpen = ref(false)

/**
 * Open dialog
 */
const open = () => {
  isOpen.value = true
}

/**
 * Close dialog
 */
const close = () => {
  isOpen.value = false
}

/**
 * Handle confirm
 */
const confirm = () => {
  emit('confirm')
}

/**
 * Handle cancel
 */
const cancel = () => {
  close()
  emit('cancel')
}

defineExpose({
  open,
  close,
})
</script>
