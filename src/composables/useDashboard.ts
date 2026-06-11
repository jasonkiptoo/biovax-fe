/**
 * useDashboard Composable
 * Main composable for managing dashboard state and operations
 */

import { computed, onMounted, ref } from 'vue'
import { useDashboardStore } from '@/stores'
import type { Metric, ChartData, RegionalData, VaccineData, DemographicData } from '@/types'

export function useDashboard() {
  const dashboardStore = useDashboardStore()
  const isRefreshing = ref(false)

  // Computed properties from store
  const metrics = computed(() => dashboardStore.metrics)
  const chartData = computed(() => dashboardStore.chartData)
  const regionalData = computed(() => dashboardStore.regionalData)
  const vaccineData = computed(() => dashboardStore.vaccineData)
  const demographicData = computed(() => dashboardStore.demographicData)
  const loading = computed(() => dashboardStore.loading)
  const lastUpdated = computed(() => dashboardStore.lastUpdated)
  const error = computed(() => dashboardStore.error)

  /**
   * Initialize dashboard by fetching all data
   */
  async function initialize() {
    await dashboardStore.refreshAll()
  }

  /**
   * Refresh dashboard data
   */
  async function refresh() {
    isRefreshing.value = true
    try {
      await dashboardStore.refreshAll()
    } finally {
      isRefreshing.value = false
    }
  }

  /**
   * Get specific metric
   */
  function getMetric(title: string): Metric | undefined {
    return metrics.value.find((m) => m.title === title)
  }

  /**
   * Get chart data by type
   */
  function getChartData(chartType: string): ChartData | undefined {
    return chartData.value[chartType]
  }

  /**
   * Get regional data
   */
  function getRegionalAvailability(): RegionalData[] {
    return regionalData.value
  }

  /**
   * Get vaccine data
   */
  function getVaccineAvailability(): VaccineData[] {
    return vaccineData.value
  }

  /**
   * Get demographic data
   */
  function getDemographicData(): DemographicData[] {
    return demographicData.value
  }

  /**
   * Auto-refresh dashboard every 5 minutes
   */
  function setupAutoRefresh(intervalMs: number = 5 * 60 * 1000) {
    const refreshInterval = setInterval(() => {
      dashboardStore.refreshAll()
    }, intervalMs)

    // Return cleanup function
    return () => clearInterval(refreshInterval)
  }

  return {
    // State
    metrics,
    chartData,
    regionalData,
    vaccineData,
    demographicData,
    loading,
    lastUpdated,
    error,
    isRefreshing,

    // Methods
    initialize,
    refresh,
    getMetric,
    getChartData,
    getRegionalAvailability,
    getVaccineAvailability,
    getDemographicData,
    setupAutoRefresh,
  }
}
