<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Interoperability</h1>
          <p class="text-gray-600 mt-2">Integration health and data exchange metrics</p>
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
            @click="activeTab = 'fhir'"
            :class="tabClass('fhir')"
          >
            FHIR Explorer
          </button>
          <button
            @click="activeTab = 'dhis2'"
            :class="tabClass('dhis2')"
          >
            DHIS2 Sync
          </button>
          <button
            @click="activeTab = 'openhim'"
            :class="tabClass('openhim')"
          >
            OpenHIM
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="interopStore.loading" class="flex items-center justify-center h-64">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading interoperability data...</p>
          </div>
        </div>

        <!-- Overview Tab -->
        <div v-else-if="activeTab === 'overview'" class="space-y-6">
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">FHIR Status</p>
              <p class="text-2xl font-bold text-green-600">Active</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">DHIS2 Status</p>
              <p class="text-2xl font-bold text-green-600">Active</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p class="text-sm text-gray-600">OpenHIM Status</p>
              <p class="text-2xl font-bold text-green-600">Active</p>
            </div>
          </div>
        </div>

        <!-- FHIR Tab -->
        <div v-else-if="activeTab === 'fhir'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">FHIR Resources</h3>
          <div class="bg-white border border-gray-200 p-4 rounded-lg">
            <p class="text-gray-600">FHIR sync status: <span class="font-semibold text-green-600">Active</span></p>
          </div>
        </div>

        <!-- DHIS2 Tab -->
        <div v-else-if="activeTab === 'dhis2'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">DHIS2 Synchronization</h3>
          <div class="bg-white border border-gray-200 p-4 rounded-lg">
            <p class="text-gray-600">DHIS2 sync status: <span class="font-semibold text-green-600">Active</span></p>
          </div>
        </div>

        <!-- OpenHIM Tab -->
        <div v-else-if="activeTab === 'openhim'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">OpenHIM Mediators</h3>
          <div class="bg-white border border-gray-200 p-4 rounded-lg">
            <p class="text-gray-600">OpenHIM status: <span class="font-semibold text-green-600">Active</span></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useInteroperabilityStore } from '@/stores/interoperability.store.js'

const interopStore = useInteroperabilityStore()
const activeTab = ref('overview')

const tabClass = (tab: string) => {
  const isActive = activeTab.value === tab
  return `
    px-4 py-2 font-medium transition-colors
    ${isActive 
      ? 'text-blue-600 border-b-2 border-blue-600' 
      : 'text-gray-600 hover:text-gray-900'}
  `
}

const loadData = async () => {
  try {
    await Promise.all([])
  } catch (error) {
    console.error('Failed to load interoperability data:', error)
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
