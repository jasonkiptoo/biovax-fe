<template>
  <select
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    :class="selectClass"
  >
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Option {
  label: string
  value: string
}

interface Props {
  modelValue?: string
  options: Option[]
  placeholder?: string
  error?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: undefined,
  error: false,
})

defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectClass = computed(
  () => `
  w-full px-3 py-2 border rounded-lg bg-white text-sm
  text-gray-900 placeholder-gray-500
  border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500
  transition-colors duration-200
  ${props.error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
`
)
</script>
