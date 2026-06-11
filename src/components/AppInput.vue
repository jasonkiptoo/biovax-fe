<template>
  <div class="w-full">
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :class="[
        'w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border-2 rounded-lg',
        'focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30',
        'transition-all duration-200 placeholder-gray-400',
        'disabled:bg-gray-100 disabled:cursor-not-allowed',
        { 'border-red-500 focus:border-red-500 focus:ring-red-500/30': error },
        { 'border-gray-300': !error },
      ]"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="error" class="text-red-500 text-xs sm:text-sm mt-1 block font-medium">{{ error }}</span>
  </div>
</template>

<script setup>
/**
 * AppInput Component
 * Reusable input with validation styling and mobile responsiveness
 */
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: String,
  error: String,
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
input::placeholder {
  color: #d1d5db;
}

input:disabled {
  opacity: 0.7;
}
</style>
