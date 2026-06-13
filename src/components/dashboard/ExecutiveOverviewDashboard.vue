<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Executive Overview</h1>
          <p class="text-gray-600 mt-2">National vaccine intelligence and key insights</p>
        </div>

        <!-- Top KPI Row -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div v-for="kpi in topKPIs" :key="kpi.id" class="bg-white rounded-lg p-4 shadow">
            <p class="text-sm text-gray-600 mb-1">{{ kpi.label }}</p>
            <p class="text-2xl font-bold text-blue-600">{{ kpi.value }}</p>
          </div>
        </div>

        <!-- National Health Status -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="bg-white rounded-lg p-6 shadow">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">National Immunization Status</h2>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">Coverage</span>
                  <span class="text-sm font-semibold text-blue-600">85%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-blue-600 h-2 rounded-full" style="width: 85%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">Target</span>
                  <span class="text-sm font-semibold text-green-600">90%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-green-600 h-2 rounded-full" style="width: 90%"></div>
                </div>
              </div>
              <div class="pt-2 border-t border-gray-200">
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-gray-700">Gap to Target</span>
                  <span class="text-sm font-semibold text-orange-600">5%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- AI Insights Panel -->
          <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 shadow">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">AI Generated Insights</h2>
            <div class="space-y-3">
              <div v-for="insight in aiInsights" :key="insight.id" class="flex items-start gap-3">
                <span class="text-red-500 font-bold text-xl">↑</span>
                <p class="text-sm text-gray-700">{{ insight.text }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Placeholder for Map and Charts -->
        <div class="bg-white rounded-lg p-6 shadow mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Geographic Coverage Map</h2>
          <div class="bg-gray-100 rounded h-64 flex items-center justify-center">
            <p class="text-gray-500">Regional coverage map coming soon</p>
          </div>
        </div>

        <!-- Coverage Trends -->
        <div class="bg-white rounded-lg p-6 shadow mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Coverage Trends</h2>
          <div class="bg-gray-100 rounded h-64 flex items-center justify-center">
            <p class="text-gray-500">Chart data loading...</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const topKPIs = [
  { id: 1, label: 'Population Covered', value: '85%' },
  { id: 2, label: 'Full Vaccination', value: '61%' },
  { id: 3, label: 'Citizen Queries', value: '24.8K' },
  { id: 4, label: 'Misinformation', value: '143' },
  { id: 5, label: 'CHW Follow-ups', value: '1,842' },
  { id: 6, label: 'AEFI Cases', value: '18' },
]

const aiInsights = [
  { id: 1, text: 'HPV misinformation increased 14% in Nairobi' },
  { id: 2, text: 'Measles coverage dropped 5% in Kisumu' },
  { id: 3, text: '322 children overdue for vaccination' },
  { id: 4, text: '8 counties reporting stock shortages' },
]
</script>
