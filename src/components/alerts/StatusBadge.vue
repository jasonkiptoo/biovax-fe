<template>
  <span :class="badgeClass">{{ severityLabel }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AlertSeverity } from '@/types'

interface Props {
  severity: AlertSeverity
}

const props = defineProps<Props>()

const severityLabel = computed(() => {
  const labels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  }
  return labels[props.severity]
})

const badgeClass = computed(() => {
  const baseClass = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium'
  const severityClasses = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-blue-100 text-blue-800',
  }
  return `${baseClass} ${severityClasses[props.severity]}`
})
</script>
