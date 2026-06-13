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

        <ComingSoon />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComingSoon from './ComingSoon.vue'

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
</script>
