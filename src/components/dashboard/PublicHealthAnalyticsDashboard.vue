<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Public Health Analytics</h1>
          <p class="text-gray-600 mt-2">Coverage, geographic intelligence, and vaccine performance</p>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex gap-4 mb-6 border-b border-gray-200">
          <button
            @click="activeTab = 'overview'"
            :class="tabClass('overview')"
          >
            Overview
          </button>
          <button
            @click="activeTab = 'coverage'"
            :class="tabClass('coverage')"
          >
            Coverage
          </button>
          <button
            @click="activeTab = 'geographic'"
            :class="tabClass('geographic')"
          >
            Geographic
          </button>
          <button
            @click="activeTab = 'performance'"
            :class="tabClass('performance')"
          >
            Performance
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="phStore.loading" class="flex items-center justify-center h-64">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading health analytics...</p>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="phStore.error" class="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ phStore.error }}
          <button @click="loadData" class="ml-2 underline font-semibold">Retry</button>
        </div>

        <!-- Overview Tab -->
        <div v-else-if="activeTab === 'overview'" class="space-y-6">
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">Overall Coverage</p>
              <p class="text-2xl font-bold text-blue-600">{{ avgCoverage }}%</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">Regions Monitored</p>
              <p class="text-2xl font-bold text-green-600">{{ regionCount }}</p>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <p class="text-sm text-gray-600">Health Facilities</p>
              <p class="text-2xl font-bold text-orange-600">{{ facilityCount }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p class="text-sm text-gray-600">Population Served</p>
              <p class="text-2xl font-bold text-purple-600">{{ populationServed }}</p>
            </div>
          </div>
        </div>

        <!-- Coverage Tab -->
        <div v-else-if="activeTab === 'coverage'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Coverage by Region</h3>
          <div v-if="phStore.coverage.length === 0" class="text-center p-8 text-gray-500">
            No coverage data available
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Region</th>
                <th class="text-left p-2 font-semibold text-gray-700">Coverage %</th>
                <th class="text-left p-2 font-semibold text-gray-700">Population</th>
                <th class="text-left p-2 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in phStore.coverage.slice(0, 10)" :key="item.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2 font-medium">{{ item.region || 'Unknown' }}</td>
                <td class="p-2">
                  <div class="flex items-center gap-2">
                    <div class="w-24 bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-600 h-2 rounded-full" :style="{width: (item.coverage || 0) + '%'}"></div>
                    </div>
                    {{ item.coverage || 0 }}%
                  </div>
                </td>
                <td class="p-2">{{ item.population || 0 }}</td>
                <td class="p-2">
                  <span :class="coverageStatusClass(item.coverage)">
                    {{ item.coverage >= 80 ? 'Good' : item.coverage >= 50 ? 'Fair' : 'Poor' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Geographic Tab -->
        <div v-else-if="activeTab === 'geographic'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Geographic Distribution</h3>
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Regions with Good Coverage</p>
              <p class="text-2xl font-bold text-green-600">{{ goodCoverageRegions }}</p>
            </div>
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Regions Needing Support</p>
              <p class="text-2xl font-bold text-yellow-600">{{ fairCoverageRegions }}</p>
            </div>
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Critical Gaps</p>
              <p class="text-2xl font-bold text-red-600">{{ poorCoverageRegions }}</p>
            </div>
          </div>
        </div>

        <!-- Performance Tab -->
        <div v-else-if="activeTab === 'performance'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Vaccine Performance Metrics</h3>
          <div v-if="phStore.vaccines.length === 0" class="text-center p-8 text-gray-500">
            No vaccine performance data available
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Vaccine Type</th>
                <th class="text-left p-2 font-semibold text-gray-700">Effectiveness</th>
                <th class="text-left p-2 font-semibold text-gray-700">Doses Administered</th>
                <th class="text-left p-2 font-semibold text-gray-700">Adverse Events</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="vaccine in phStore.vaccines.slice(0, 10)" :key="vaccine.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2 font-medium">{{ vaccine.name || 'Unknown' }}</td>
                <td class="p-2">{{ vaccine.effectiveness || 0 }}%</td>
                <td class="p-2">{{ vaccine.dosesAdministered || 0 }}</td>
                <td class="p-2">{{ vaccine.adverseEvents || 0 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { usePublicHealthStore } from '@/stores/publicHealth.store.js'

const phStore = usePublicHealthStore()
const activeTab = ref('overview')

// Computed properties
const avgCoverage = computed(() => {
  if (phStore.coverage.length === 0) return 0
  console.log("rerer", phStore.coverage)
  const total = phStore.coverage.reduce((sum, item) => sum + (item.coverage || 0), 0)
  return Math.round(total / phStore.coverage.length)
})

const regionCount = computed(() => phStore.coverage.length || 0)
const facilityCount = computed(() => phStore.facilities?.length || 0)
const populationServed = computed(() => {
  const total = phStore.coverage.reduce((sum, item) => sum + (item.population || 0), 0)
  return (total / 1000000).toFixed(1) + 'M'
})

const goodCoverageRegions = computed(() => 
  phStore.coverage.filter(r => r.coverage >= 80).length || 0
)
const fairCoverageRegions = computed(() => 
  phStore.coverage.filter(r => r.coverage >= 50 && r.coverage < 80).length || 0
)
const poorCoverageRegions = computed(() => 
  phStore.coverage.filter(r => r.coverage < 50).length || 0
)

// Methods
const tabClass = (tab: string) => {
  const isActive = activeTab.value === tab
  return `
    px-4 py-2 font-medium transition-colors
    ${isActive 
      ? 'text-blue-600 border-b-2 border-blue-600' 
      : 'text-gray-600 hover:text-gray-900'}
  `
}

const coverageStatusClass = (coverage: number) => {
  const baseClass = 'px-2 py-1 rounded text-xs font-semibold'
  if (coverage >= 80) return `${baseClass} bg-green-100 text-green-700`
  if (coverage >= 50) return `${baseClass} bg-yellow-100 text-yellow-700`
  return `${baseClass} bg-red-100 text-red-700`
}

const loadData = async () => {
  try {
    await Promise.all([
      phStore.fetchCoverage(),
      phStore.fetchVaccines(),
    ])
  } catch (error) {
    console.error('Failed to load public health data:', error)
  }
}

onMounted(async () => {
  await loadData()
})

// const tabClass = (tab: string) => {
//   const isActive = activeTab.value === tab
//   return `
//     px-4 py-2 font-medium transition-colors
//     ${isActive 
//       ? 'text-blue-600 border-b-2 border-blue-600' 
//       : 'text-gray-600 hover:text-gray-900'}
//   `
// }
</script>
