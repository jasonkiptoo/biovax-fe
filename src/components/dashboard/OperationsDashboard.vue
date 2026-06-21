<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Operations</h1>
          <p class="text-gray-600 mt-2">CHW operations, alerts, and adverse events</p>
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
            @click="activeTab = 'chw'"
            :class="tabClass('chw')"
          >
            CHW Operations
          </button>
          <button
            @click="activeTab = 'alerts'"
            :class="tabClass('alerts')"
          >
            Alerts & Signals
          </button>
          <button
            @click="activeTab = 'adverse'"
            :class="tabClass('adverse')"
          >
            Adverse Events
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="opsStore.loading" class="flex items-center justify-center h-64">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading operations data...</p>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="opsStore.error" class="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ opsStore.error }}
          <button @click="loadData" class="ml-2 underline font-semibold">Retry</button>
        </div>

        <!-- Overview Tab -->
        <div v-else-if="activeTab === 'overview'" class="space-y-6">
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">Active CHWs</p>
              <p class="text-2xl font-bold text-blue-600">{{ activeCHWCount }}</p>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <p class="text-sm text-gray-600">Active Alerts</p>
              <p class="text-2xl font-bold text-orange-600">{{ opsStore.alerts?.length || 0 }}</p>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
              <p class="text-sm text-gray-600">Critical Issues</p>
              <p class="text-2xl font-bold text-red-600">{{ criticalAlerts }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">Response Rate</p>
              <p class="text-2xl font-bold text-green-600">{{ responseRate }}%</p>
            </div>
          </div>
        </div>

        <!-- CHW Operations Tab -->
        <div v-else-if="activeTab === 'chw'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">CHW Status</h3>
          <div v-if="opsStore.chws?.length === 0" class="text-center p-8 text-gray-500">
            No CHW data available
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Name</th>
                <th class="text-left p-2 font-semibold text-gray-700">Region</th>
                <th class="text-left p-2 font-semibold text-gray-700">Status</th>
                <th class="text-left p-2 font-semibold text-gray-700">Last Active</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="chw in opsStore.chws?.slice(0, 10)" :key="chw.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2 font-medium">{{ chw.name || 'Unknown' }}</td>
                <td class="p-2">{{ chw.region || 'N/A' }}</td>
                <td class="p-2">
                  <span :class="statusClass(chw.status)">{{ chw.status || 'Inactive' }}</span>
                </td>
                <td class="p-2">{{ formatDate(chw.lastActive) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Alerts Tab -->
        <div v-else-if="activeTab === 'alerts'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Operational Alerts</h3>
          <div v-if="opsStore.alerts?.length === 0" class="text-center p-8 text-gray-500">
            No active alerts
          </div>
          <div v-else class="space-y-2">
            <div v-for="alert in opsStore.alerts?.slice(0, 10)" :key="alert.id" :class="alertClass(alert.severity)">
              <div class="flex justify-between items-start">
                <div>
                  <p class="font-semibold">{{ alert.message || alert.title }}</p>
                  <p class="text-sm mt-1">{{ formatDate(alert.createdAt) }}</p>
                </div>
                <span :class="severityBadge(alert.severity)">{{ alert.severity || 'Low' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Adverse Events Tab -->
        <div v-else-if="activeTab === 'adverse'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Adverse Events</h3>
          <div class="text-center p-8 text-gray-500">
            Data will be populated from API
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useOperationsStore } from '@/stores/operations.store.js'

const opsStore = useOperationsStore()
const activeTab = ref('overview')

const activeCHWCount = computed(() => 
  opsStore.chws?.filter(c => c.status === 'active').length || 0
)

const criticalAlerts = computed(() => 
  opsStore.alerts?.filter(a => a.severity === 'critical').length || 0
)

const responseRate = computed(() => 85)

const tabClass = (tab: string) => {
  const isActive = activeTab.value === tab
  return `
    px-4 py-2 font-medium transition-colors
    ${isActive 
      ? 'text-blue-600 border-b-2 border-blue-600' 
      : 'text-gray-600 hover:text-gray-900'}
  `
}

const statusClass = (status: string) => {
  const baseClass = 'px-2 py-1 rounded text-xs font-semibold'
  if (status === 'active') return `${baseClass} bg-green-100 text-green-700`
  return `${baseClass} bg-gray-100 text-gray-700`
}

const alertClass = (severity: string) => {
  const baseClass = 'p-3 rounded-lg border-l-4'
  if (severity === 'critical') return `${baseClass} border-red-500 bg-red-50`
  if (severity === 'high') return `${baseClass} border-orange-500 bg-orange-50`
  if (severity === 'medium') return `${baseClass} border-yellow-500 bg-yellow-50`
  return `${baseClass} border-blue-500 bg-blue-50`
}

const severityBadge = (severity: string) => {
  const baseClass = 'px-2 py-1 rounded text-xs font-semibold'
  if (severity === 'critical') return `${baseClass} bg-red-100 text-red-700`
  if (severity === 'high') return `${baseClass} bg-orange-100 text-orange-700`
  if (severity === 'medium') return `${baseClass} bg-yellow-100 text-yellow-700`
  return `${baseClass} bg-blue-100 text-blue-700`
}

const formatDate = (date: string) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString()
}

const loadData = async () => {
  try {
    await Promise.all([
      opsStore.fetchCHWs?.() || Promise.resolve(),
      opsStore.fetchAlerts?.() || Promise.resolve(),
    ])
  } catch (error) {
    console.error('Failed to load operations data:', error)
  }
}

onMounted(async () => {
  await loadData()
})
</script>
