<template>
  <div :class="alertClass">
    <div class="flex gap-3">
      <!-- Icon -->
      <div class="flex-shrink-0 mt-1">
        <component :is="getIcon(alert.severity)" :class="iconClass" />
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="font-medium text-sm text-gray-900">{{ alert.title }}</h4>
            <p class="text-sm text-gray-600 mt-1">{{ alert.description }}</p>
          </div>
          <StatusBadge :severity="alert.severity" />
        </div>
        <div class="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <span v-if="alert.region">📍 {{ alert.region }}</span>
          <span>{{ formatTime(alert.timestamp) }}</span>
        </div>
      </div>

      <!-- Action -->
      <div class="flex-shrink-0">
        <button
          @click="dismiss"
          class="p-1 hover:bg-gray-200 rounded transition-colors"
          :aria-label="
            `Dismiss ${alert.title}`
          "
        >
          <XMarkIcon class="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  ExclamationTriangleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import type { Alert, AlertSeverity } from '@/types'
import StatusBadge from './StatusBadge.vue'
import { useAlerts } from '@/composables'

interface Props {
  alert: Alert
}

const props = defineProps<Props>()

const emit = defineEmits<{
  dismiss: [alertId: string]
}>()

const { formatAlertTime } = useAlerts()

const alertClass = computed(() => {
  const baseClass = 'p-4 rounded-lg border'
  const severityClasses = {
    high: 'bg-red-50 border-red-200',
    medium: 'bg-yellow-50 border-yellow-200',
    low: 'bg-blue-50 border-blue-200',
  }
  return `${baseClass} ${severityClasses[props.alert.severity]}`
})

const iconClass = computed(() => {
  const baseClass = 'w-5 h-5'
  const severityClasses = {
    high: 'text-red-600',
    medium: 'text-yellow-600',
    low: 'text-blue-600',
  }
  return `${baseClass} ${severityClasses[props.alert.severity]}`
})

const getIcon = (severity: AlertSeverity) => {
  const icons = {
    high: ExclamationTriangleIcon,
    medium: ExclamationCircleIcon,
    low: InformationCircleIcon,
  }
  return icons[severity]
}

const formatTime = (timestamp: Date) => {
  return formatAlertTime(timestamp)
}

const dismiss = () => {
  emit('dismiss', props.alert.id)
}
</script>
