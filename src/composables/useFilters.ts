/**
 * useFilters Composable
 * Handles filter state and operations
 */

import { computed } from 'vue'
import { useFiltersStore } from '@/stores'
import type { DateRange, FilterState } from '@/types'

export function useFilters() {
  const filtersStore = useFiltersStore()

  // State
  const dateRange = computed(() => filtersStore.dateRange)
  const selectedRegion = computed(() => filtersStore.selectedRegion)
  const selectedVaccine = computed(() => filtersStore.selectedVaccine)
  const regions = computed(() => filtersStore.regions)
  const vaccines = computed(() => filtersStore.vaccines)
  const dateRanges = computed(() => filtersStore.dateRanges)

  /**
   * Set date range filter
   */
  function setDateRange(newDateRange: DateRange) {
    filtersStore.setDateRange(newDateRange)
  }

  /**
   * Set region filter
   */
  function setRegion(region: string | null) {
    filtersStore.setSelectedRegion(region)
  }

  /**
   * Set vaccine filter
   */
  function setVaccine(vaccine: string | null) {
    filtersStore.setSelectedVaccine(vaccine)
  }

  /**
   * Reset all filters
   */
  function resetFilters() {
    filtersStore.resetFilters()
  }

  /**
   * Get active filters as object
   */
  function getActiveFilters(): FilterState {
    return filtersStore.getActiveFilters()
  }

  /**
   * Check if any filter is active
   */
  function hasActiveFilters(): boolean {
    const filters = getActiveFilters()
    return (
      filters.selectedRegion !== null ||
      filters.selectedVaccine !== null ||
      (filters.dateRange.from !== null || filters.dateRange.to !== null)
    )
  }

  /**
   * Get filter summary string
   */
  function getFilterSummary(): string {
    const filters = getActiveFilters()
    const parts: string[] = []

    if (filters.dateRange.label) {
      parts.push(filters.dateRange.label)
    }

    if (filters.selectedRegion) {
      const region = regions.value.find((r) => r.value === filters.selectedRegion)
      if (region) parts.push(region.label)
    }

    if (filters.selectedVaccine) {
      const vaccine = vaccines.value.find((v) => v.value === filters.selectedVaccine)
      if (vaccine) parts.push(vaccine.label)
    }

    return parts.length > 0 ? parts.join(' • ') : 'No filters applied'
  }

  return {
    // State
    dateRange,
    selectedRegion,
    selectedVaccine,
    regions,
    vaccines,
    dateRanges,

    // Methods
    setDateRange,
    setRegion,
    setVaccine,
    resetFilters,
    getActiveFilters,
    hasActiveFilters,
    getFilterSummary,
  }
}
