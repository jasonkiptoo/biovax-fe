<template>
  <div class="space-y-3">
    <div v-if="loading" class="space-y-3">
      <SkeletonLoader :count="3" />
    </div>
    <div v-else-if="!alerts || alerts.length === 0">
      <EmptyState
        title="No Alerts"
        description="Your system is running smoothly. No active alerts at this time."
      />
    </div>
    <AlertItem v-for="alert in alerts" :key="alert.id" :alert="alert" @dismiss="onDismiss" />
  </div>
</template>

<script setup lang="ts">
import type { Alert } from '@/types'
import AlertItem from './AlertItem.vue'
import EmptyState from '@/components/shared/EmptyState.vue'
import SkeletonLoader from '@/components/shared/SkeletonLoader.vue'

interface Props {
  alerts: Alert[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<{
  dismiss: [alertId: string]
}>()

const onDismiss = (alertId: string) => {
  emit('dismiss', alertId)
}
</script>
