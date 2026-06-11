<template>
  <div class="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 max-w-sm space-y-2">
    <div
      v-for="(toast, index) in toasts"
      :key="index"
      :class="['p-4 rounded-lg text-white text-sm sm:text-base animate-fade-in shadow-lg', toastClasses(toast.type)]"
    >
      <div class="flex items-center justify-between gap-4">
        <span class="flex-grow">{{ toast.message }}</span>
        <button @click="removeToast(toast.id)" class="ml-4 font-bold hover:opacity-70 flex-shrink-0">✕</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

/**
 * Toast Component
 * Display toast notifications - mobile responsive
 */
const props = defineProps({
  toasts: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['remove-toast'])

const toastClasses = (type) => {
  const classes = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  }
  return classes[type] || 'bg-gray-500'
}

const removeToast = (id) => {
  emit('remove-toast', id)
}
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}
</style>
