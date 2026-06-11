/**
 * useAlerts Composable
 * Handles alerts state and operations
 */

import { computed } from 'vue'
import { useAlertsStore } from '@/stores'
import type { Alert, AlertSeverity } from '@/types'

export function useAlerts() {
  const alertsStore = useAlertsStore()

  // State
  const alerts = computed(() => alertsStore.alerts)
  const highPriorityAlerts = computed(() => alertsStore.highPriorityAlerts)
  const mediumPriorityAlerts = computed(() => alertsStore.mediumPriorityAlerts)
  const lowPriorityAlerts = computed(() => alertsStore.lowPriorityAlerts)
  const totalAlerts = computed(() => alertsStore.totalAlerts)
  const criticalAlertsCount = computed(() => alertsStore.criticalAlertsCount)
  const loading = computed(() => alertsStore.loading)
  const error = computed(() => alertsStore.error)

  /**
   * Fetch all alerts
   */
  async function fetchAlerts(filters?: Record<string, any>) {
    await alertsStore.fetchAlerts(filters)
  }

  /**
   * Dismiss an alert
   */
  async function dismissAlert(alertId: string) {
    await alertsStore.dismissAlert(alertId)
  }

  /**
   * Get alerts by severity
   */
  function getAlertsBySeverity(severity: AlertSeverity): Alert[] {
    return alerts.value.filter((a) => a.severity === severity)
  }

  /**
   * Get alerts by category
   */
  function getAlertsByCategory(category: string): Alert[] {
    return alerts.value.filter((a) => a.category === category)
  }

  /**
   * Get alerts requiring action
   */
  function getActionRequiredAlerts(): Alert[] {
    return alerts.value.filter((a) => a.actionRequired)
  }

  /**
   * Get severity badge color
   */
  function getSeverityColor(severity: AlertSeverity): string {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-blue-100 text-blue-800',
    }
    return colors[severity]
  }

  /**
   * Format alert timestamp
   */
  function formatAlertTime(timestamp: Date): string {
    const now = new Date()
    const diffMs = now.getTime() - new Date(timestamp).getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    return `${diffDays}d ago`
  }

  return {
    // State
    alerts,
    highPriorityAlerts,
    mediumPriorityAlerts,
    lowPriorityAlerts,
    totalAlerts,
    criticalAlertsCount,
    loading,
    error,

    // Methods
    fetchAlerts,
    dismissAlert,
    getAlertsBySeverity,
    getAlertsByCategory,
    getActionRequiredAlerts,
    getSeverityColor,
    formatAlertTime,
  }
}
