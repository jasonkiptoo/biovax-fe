/**
 * Filters Store
 * Manages filter state using Pinia
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DateRange, FilterState, FilterOptions } from '@/types'

export const useFiltersStore = defineStore('filters', () => {
  // State
  const dateRange = ref<DateRange>({
    from: null,
    to: null,
    label: 'Last 30 Days',
  })
  const selectedRegion = ref<string | null>(null)
  const selectedVaccine = ref<string | null>(null)

  // Available options
  const regions: FilterOptions['regions'] = [
    { label: 'All Regions', value: '' },
    { label: 'East Africa', value: 'east-africa' },
    { label: 'West Africa', value: 'west-africa' },
    { label: 'Southern Africa', value: 'southern-africa' },
    { label: 'Central Africa', value: 'central-africa' },
    { label: 'North Africa', value: 'north-africa' },
  ]

  const vaccines: FilterOptions['vaccines'] = [
    { label: 'All Vaccines', value: '' },
    { label: 'COVID-19', value: 'covid-19' },
    { label: 'Measles', value: 'measles' },
    { label: 'HPV', value: 'hpv' },
    { label: 'BCG', value: 'bcg' },
    { label: 'Polio (OPV)', value: 'polio' },
  ]

  const dateRanges: DateRange[] = [
    { from: null, to: null, label: 'Last 30 Days' },
    { from: null, to: null, label: 'Last 60 Days' },
    { from: null, to: null, label: 'Last 6 Months' },
    { from: null, to: null, label: 'Last Year' },
    { from: null, to: null, label: 'All Time' },
  ]

  // Actions
  function setDateRange(newDateRange: DateRange) {
    dateRange.value = newDateRange
  }

  function setSelectedRegion(region: string | null) {
    selectedRegion.value = region
  }

  function setSelectedVaccine(vaccine: string | null) {
    selectedVaccine.value = vaccine
  }

  function resetFilters() {
    dateRange.value = { from: null, to: null, label: 'Last 30 Days' }
    selectedRegion.value = null
    selectedVaccine.value = null
  }

  function getActiveFilters(): FilterState {
    return {
      dateRange: dateRange.value,
      selectedRegion: selectedRegion.value,
      selectedVaccine: selectedVaccine.value,
    }
  }

  return {
    // State
    dateRange,
    selectedRegion,
    selectedVaccine,

    // Options
    regions,
    vaccines,
    dateRanges,

    // Actions
    setDateRange,
    setSelectedRegion,
    setSelectedVaccine,
    resetFilters,
    getActiveFilters,
  }
})
