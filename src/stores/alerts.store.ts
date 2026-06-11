/**
 * Alerts Store
 * Manages alerts state using Pinia
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Alert } from '@/types'
import { alertsService } from '@/services'

export const useAlertsStore = defineStore('alerts', () => {
  // State
  const alerts = ref<Alert[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Computed
  const highPriorityAlerts = computed(() => alerts.value.filter((a) => a.severity === 'high'))
  const mediumPriorityAlerts = computed(() => alerts.value.filter((a) => a.severity === 'medium'))
  const lowPriorityAlerts = computed(() => alerts.value.filter((a) => a.severity === 'low'))
  const totalAlerts = computed(() => alerts.value.length)
  const criticalAlertsCount = computed(() => highPriorityAlerts.value.length)

  // Actions
  async function fetchAlerts(filters?: Record<string, any>) {
    loading.value = true
    error.value = null
    try {
      alerts.value = await alertsService.fetchAlerts(filters)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch alerts'
    } finally {
      loading.value = false
    }
  }

  async function dismissAlert(alertId: string) {
    try {
      await alertsService.dismissAlert(alertId)
      alerts.value = alerts.value.filter((a) => a.id !== alertId)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to dismiss alert'
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    alerts,
    loading,
    error,

    // Computed
    highPriorityAlerts,
    mediumPriorityAlerts,
    lowPriorityAlerts,
    totalAlerts,
    criticalAlertsCount,

    // Actions
    fetchAlerts,
    dismissAlert,
    clearError,
  }
})
