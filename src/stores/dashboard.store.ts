/**
 * Dashboard Store
 * Manages dashboard state using Pinia
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Metric, ChartData, RegionalData, VaccineData, DemographicData } from '@/types'
import { dashboardService } from '@/services'

export const useDashboardStore = defineStore('dashboard', () => {
  // State
  const metrics = ref<Metric[]>([])
  const chartData = ref<Record<string, ChartData>>({})
  const regionalData = ref<RegionalData[]>([])
  const vaccineData = ref<VaccineData[]>([])
  const demographicData = ref<DemographicData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastUpdated = ref<Date | null>(null)

  // Computed
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)

  // Actions
  async function fetchMetrics() {
    loading.value = true
    error.value = null
    try {
      metrics.value = await dashboardService.fetchMetrics()
      lastUpdated.value = new Date()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch metrics'
    } finally {
      loading.value = false
    }
  }

  async function fetchChartData(chartType: string) {
    try {
      const data = await dashboardService.fetchChartData(chartType)
      chartData.value[chartType] = data
    } catch (err) {
      console.error(`Failed to fetch chart ${chartType}:`, err)
    }
  }

  async function fetchRegionalData() {
    try {
      regionalData.value = await dashboardService.fetchRegionalData()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch regional data'
    }
  }

  async function fetchVaccineData() {
    try {
      vaccineData.value = await dashboardService.fetchVaccineData()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch vaccine data'
    }
  }

  async function fetchDemographicData() {
    try {
      demographicData.value = await dashboardService.fetchDemographicData()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch demographic data'
    }
  }

  async function refreshAll() {
    loading.value = true
    error.value = null
    try {
      await Promise.all([
        fetchMetrics(),
        fetchChartData('uptakeOverTime'),
        fetchChartData('demographics'),
        fetchRegionalData(),
        fetchVaccineData(),
        fetchDemographicData(),
      ])
      lastUpdated.value = new Date()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to refresh dashboard'
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    metrics,
    chartData,
    regionalData,
    vaccineData,
    demographicData,
    loading,
    error,
    lastUpdated,

    // Computed
    isLoading,
    hasError,

    // Actions
    fetchMetrics,
    fetchChartData,
    fetchRegionalData,
    fetchVaccineData,
    fetchDemographicData,
    refreshAll,
    clearError,
  }
})
