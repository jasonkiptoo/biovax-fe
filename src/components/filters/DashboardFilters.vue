<template>
  <div class="bg-white rounded-lg p-6 border border-gray-200">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <!-- Date Range Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
        <BaseSelect
          :model-value="selectedDateRange"
          :options="dateRangeOptions"
          @update:model-value="setDateRange"
        />
      </div>

      <!-- Region Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Region</label>
        <BaseSelect
          :model-value="selectedRegion || ''"
          :options="regionOptions"
          @update:model-value="setRegion"
        />
      </div>

      <!-- Vaccine Filter -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Vaccine Type</label>
        <BaseSelect
          :model-value="selectedVaccine || ''"
          :options="vaccineOptions"
          @update:model-value="setVaccine"
        />
      </div>

      <!-- Actions -->
      <div class="flex items-end gap-2">
        <button
          @click="applyFilters"
          class="
            flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg
            hover:bg-blue-700 transition-colors font-medium text-sm
          "
        >
          Apply Filters
        </button>
        <button
          @click="reset"
          class="
            px-3 py-2 bg-gray-200 text-gray-700 rounded-lg
            hover:bg-gray-300 transition-colors font-medium text-sm
          "
        >
          Reset
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFilters } from '@/composables'
import BaseSelect from './BaseSelect.vue'

const {
  dateRange,
  selectedRegion,
  selectedVaccine,
  dateRanges,
  regions,
  vaccines,
  setDateRange,
  setRegion,
  setVaccine,
  resetFilters,
} = useFilters()

const selectedDateRange = computed(() => dateRange.value.label)

const dateRangeOptions = computed(() =>
  dateRanges.map((dr) => ({
    label: dr.label,
    value: dr.label,
  }))
)

const regionOptions = computed(() => regions)
const vaccineOptions = computed(() => vaccines)

const applyFilters = () => {
  // Emit event or update dashboard
  console.log('Filters applied')
}

const reset = () => {
  resetFilters()
}
</script>
