<template>
  <div class="flex flex-col items-center justify-center py-12 sm:py-20 px-4">
    <div class="text-6xl sm:text-8xl mb-4 sm:mb-6">{{ icon }}</div>
    <h3 class="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">{{ title }}</h3>
    <p class="text-gray-600 text-center mb-6 max-w-md text-sm sm:text-base">{{ message }}</p>
    <AppButton v-if="showAction" variant="primary" size="lg" :label="actionLabel" @click="$emit('action')" />
  </div>
</template>

<script setup>
import AppButton from './AppButton.vue'

/**
 * EmptyState Component
 * Display when no content is available - mobile responsive
 */
defineProps({
  title: {
    type: String,
    default: 'No Data',
  },
  message: {
    type: String,
    default: 'Nothing to show here',
  },
  icon: {
    type: String,
    default: '📭',
  },
  showAction: Boolean,
  actionLabel: {
    type: String,
    default: 'Try Again',
  },
})

defineEmits(['action'])
</script>
