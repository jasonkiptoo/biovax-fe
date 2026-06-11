<template>
  <div v-if="isVisible" class="flex flex-col items-center justify-center gap-4">
    <div class="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-4 border-gray-200" :style="{ borderTopColor: '#FF5F00', borderRightColor: '#FF5F00' }" />
    <p class="text-gray-600 text-sm sm:text-base font-medium">Loading...</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

/**
 * LoadingSpinner Component
 * Animated loading indicator with mobile responsiveness
 */
const props = defineProps({
  isLoading: {
    type: Boolean,
    default: true,
  },
})

const isVisible = computed(() => props.isLoading)
</script>

<style scoped>
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
