<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">AI Intelligence</h1>
          <p class="text-gray-600 mt-2">Classification, trends, and governance</p>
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
            @click="activeTab = 'classification'"
            :class="tabClass('classification')"
          >
            Classification
          </button>
          <button
            @click="activeTab = 'trends'"
            :class="tabClass('trends')"
          >
            Misinformation Trends
          </button>
          <button
            @click="activeTab = 'governance'"
            :class="tabClass('governance')"
          >
            Governance
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="aiStore.loading" class="flex items-center justify-center h-64">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading AI data...</p>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="aiStore.error" class="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ aiStore.error }}
          <button @click="loadData" class="ml-2 underline font-semibold">Retry</button>
        </div>

        <!-- Overview Tab -->
        <div v-else-if="activeTab === 'overview'" class="space-y-6">
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">Total Classifications</p>
              <p class="text-2xl font-bold text-blue-600">{{ classificationCount }}</p>
            </div>
            <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <p class="text-sm text-gray-600">Misinformation Detected</p>
              <p class="text-2xl font-bold text-orange-600">{{ misinformationCount }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">Accuracy Rate</p>
              <p class="text-2xl font-bold text-green-600">{{ accuracyRate }}%</p>
            </div>
          </div>
        </div>

        <!-- Classification Tab -->
        <div v-else-if="activeTab === 'classification'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Recent Classifications</h3>
          <div v-if="aiStore.classifications.length === 0" class="text-center p-8 text-gray-500">
            No classifications found
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Content</th>
                <th class="text-left p-2 font-semibold text-gray-700">Status</th>
                <th class="text-left p-2 font-semibold text-gray-700">Confidence</th>
                <th class="text-left p-2 font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in aiStore.classifications.slice(0, 10)" :key="item.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2">{{ item.content?.substring(0, 50) || 'N/A' }}...</td>
                <td class="p-2">
                  <span v-if="item.isMisinformation" class="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">Flagged</span>
                  <span v-else class="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Clear</span>
                </td>
                <td class="p-2">{{ (item.confidence * 100).toFixed(1) }}%</td>
                <td class="p-2">{{ formatDate(item.createdAt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Trends Tab -->
        <div v-else-if="activeTab === 'trends'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Misinformation Trends</h3>
          <div v-if="aiStore.misinformation.length === 0" class="text-center p-8 text-gray-500">
            No misinformation data found
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Trend</th>
                <th class="text-left p-2 font-semibold text-gray-700">Frequency</th>
                <th class="text-left p-2 font-semibold text-gray-700">Risk Level</th>
                <th class="text-left p-2 font-semibold text-gray-700">Region</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in aiStore.misinformation.slice(0, 10)" :key="item.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2">{{ item.topic || 'Unknown' }}</td>
                <td class="p-2 font-semibold">{{ item.count || 0 }}</td>
                <td class="p-2">
                  <span :class="riskLevelClass(item.riskLevel)">{{ item.riskLevel || 'Low' }}</span>
                </td>
                <td class="p-2">{{ item.region || 'Global' }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Governance Tab -->
        <div v-else-if="activeTab === 'governance'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">AI Governance Metrics</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Model Performance</p>
              <div class="mt-2 bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" style="width: 85%"></div>
              </div>
              <p class="text-sm font-semibold text-gray-900 mt-1">85%</p>
            </div>
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Fairness Score</p>
              <div class="mt-2 bg-gray-200 rounded-full h-2">
                <div class="bg-green-600 h-2 rounded-full" style="width: 92%"></div>
              </div>
              <p class="text-sm font-semibold text-gray-900 mt-1">92%</p>
            </div>
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Bias Detection</p>
              <div class="mt-2 bg-gray-200 rounded-full h-2">
                <div class="bg-orange-600 h-2 rounded-full" style="width: 78%"></div>
              </div>
              <p class="text-sm font-semibold text-gray-900 mt-1">78%</p>
            </div>
            <div class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Compliance Status</p>
              <div class="mt-2 bg-gray-200 rounded-full h-2">
                <div class="bg-purple-600 h-2 rounded-full" style="width: 95%"></div>
              </div>
              <p class="text-sm font-semibold text-gray-900 mt-1">95%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAIStore } from '@/stores/ai.store.js'

const aiStore = useAIStore()
const activeTab = ref('overview')

// Computed properties
const classificationCount = computed(() => aiStore.classifications.length || 0)
const misinformationCount = computed(() => 
  aiStore.classifications.filter(c => c.isMisinformation).length || 0
)
const accuracyRate = computed(() => {
  if (classificationCount.value === 0) return 0
  return Math.round((misinformationCount.value / classificationCount.value) * 100)
})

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

const formatDate = (date: string) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString()
}

const riskLevelClass = (level: string) => {
  const baseClass = 'px-2 py-1 rounded text-xs font-semibold'
  if (level === 'critical') return `${baseClass} bg-red-100 text-red-700`
  if (level === 'high') return `${baseClass} bg-orange-100 text-orange-700`
  if (level === 'medium') return `${baseClass} bg-yellow-100 text-yellow-700`
  return `${baseClass} bg-green-100 text-green-700`
}

const loadData = async () => {
  try {
    await Promise.all([
      aiStore.fetchClassifications(),
      aiStore.fetchMisinformation(),
    ])
  } catch (error) {
    console.error('Failed to load AI data:', error)
  }
}

onMounted(async () => {
  await loadData()
})
</script>
