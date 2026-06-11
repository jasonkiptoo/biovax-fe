<template>
  <button
    :class="[
      'px-4 sm:px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary',
      variantClasses,
      sizeClasses,
      { 'opacity-50 cursor-not-allowed': disabled, 'scale-95': loading },
    ]"
    :disabled="disabled || loading"
    type="button"
  >
    <LoadingSpinner v-if="loading" class="inline mr-2 h-4 w-4" />
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import LoadingSpinner from './LoadingSpinner.vue'

/**
 * AppButton Component
 * Reusable button with multiple variants and states
 */
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'danger', 'ghost'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  disabled: Boolean,
  loading: Boolean,
  label: String,
})

const variantClasses = computed(() => {
  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white active:bg-primary-dark shadow-md hover:shadow-lg',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 active:bg-gray-400',
    danger: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700',
    ghost: 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white',
  }
  return variants[props.variant] || variants.primary
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2',
    md: 'text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5',
    lg: 'text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3',
  }
  return sizes[props.size] || sizes.md
})
</script>

<style scoped>
button {
  font-weight: 600;
  letter-spacing: 0.3px;
}

button:active {
  transform: scale(0.98);
}
</style>
