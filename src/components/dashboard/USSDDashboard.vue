<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900">USSD Analytics</h1>
          <p class="text-gray-600 mt-2">Monitor USSD sessions and user flow analytics</p>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="i in 4" :key="i" class="bg-white rounded-xl p-4 shadow-sm animate-pulse">
              <div class="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div class="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Analytics Cards -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Total Sessions</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.totalSessions || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <PhoneIcon class="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Completed</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.completedSessions || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <CheckIcon class="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Abandoned</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.abandonedSessions || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XMarkIcon class="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Avg Duration</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.avgSessionDuration || 0 }}s</p>
              </div>
              <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <ClockIcon class="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Row -->
        <div v-if="!loading" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Most Used Menus -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Most Used Menus</h2>
            <div v-if="mostUsedMenus && mostUsedMenus.length > 0" class="space-y-3">
              <div v-for="(menu, index) in mostUsedMenus" :key="index" class="flex items-center justify-between">
                <div class="flex items-center gap-3 flex-1">
                  <span class="text-sm font-semibold text-gray-600 bg-blue-100 px-3 py-1 rounded-full">{{ index + 1 }}</span>
                  <span class="text-sm text-gray-700">{{ menu.name }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <div class="flex-1 bg-gray-200 rounded-full h-2 w-16">
                    <div class="bg-blue-500 h-2 rounded-full" :style="{ width: (menu.count / Math.max(...mostUsedMenus.map(m => m.count))) * 100 + '%' }"></div>
                  </div>
                  <span class="text-sm font-semibold text-gray-900 w-12 text-right">{{ menu.count }}</span>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-gray-400 py-8">
              <p>No data available</p>
            </div>
          </div>

          <!-- Session Trends -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Session Trends</h2>
            <div v-if="sessionTrends && sessionTrends.length > 0" class="h-64">
              <canvas ref="trendsChartRef"></canvas>
            </div>
            <div v-else class="h-64 flex items-center justify-center text-gray-400">
              <p>No data available</p>
            </div>
          </div>
        </div>

        <!-- USSD Flow Preview -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">USSD Menu Structure</h2>
          <div class="space-y-2 max-h-96 overflow-y-auto">
            <div v-if="flowMenu && flowMenu.length > 0" class="space-y-2">
              <div v-for="(item, index) in flowMenu" :key="index" class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition">
                <div class="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {{ item.code || index + 1 }}
                </div>
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">{{ item.name || item.label }}</p>
                  <p class="text-xs text-gray-600">{{ item.description }}</p>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-gray-400 py-8">
              <p>No menu structure available</p>
            </div>
          </div>
        </div>

        <!-- Session Distribution -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Session Status Distribution</h2>
          <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="flex flex-col items-center justify-center p-6 bg-emerald-50 rounded-lg">
              <div class="text-3xl font-bold text-emerald-600 mb-2">{{ completionRate }}%</div>
              <p class="text-sm text-gray-600">Completion Rate</p>
            </div>
            <div class="flex flex-col items-center justify-center p-6 bg-amber-50 rounded-lg">
              <div class="text-3xl font-bold text-amber-600 mb-2">{{ abandonmentRate }}%</div>
              <p class="text-sm text-gray-600">Abandonment Rate</p>
            </div>
            <div class="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-lg">
              <div class="text-3xl font-bold text-blue-600 mb-2">{{ analytics?.activeNow || 0 }}</div>
              <p class="text-sm text-gray-600">Currently Active</p>
            </div>
          </div>
        </div>

        <!-- Sessions Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="p-6 border-b border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900">Recent Sessions</h2>
          </div>
          <div v-if="sessions && sessions.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Session ID</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Duration</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(session, index) in sessions.slice(0, 10)" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                  <td class="px-6 py-4 text-sm font-mono text-gray-700">{{ session.id }}</td>
                  <td class="px-6 py-4 text-sm text-gray-900">{{ session.duration }}s</td>
                  <td class="px-6 py-4">
                    <span :class="['inline-block px-3 py-1 rounded-full text-xs font-medium', 
                      session.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 
                      session.status === 'abandoned' ? 'bg-red-100 text-red-700' : 
                      'bg-blue-100 text-blue-700']">
                      {{ session.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(session.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="p-6 text-center text-gray-400">
            <p>No sessions yet</p>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-700">{{ error }}</p>
          <button @click="retryFetch" class="mt-2 text-sm text-red-600 hover:text-red-700 font-medium">
            Retry
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useUSSDStore } from '@/stores'
import {
  PhoneIcon,
  CheckIcon,
  XMarkIcon,
  ClockIcon,
} from '@heroicons/vue/24/outline'

const ussdStore = useUSSDStore()
const trendsChartRef = ref(null)

const loading = computed(() => ussdStore.isLoading)
const error = computed(() => ussdStore.errorMessage)
const analytics = computed(() => ussdStore.getAnalytics)
const sessions = computed(() => ussdStore.getSessions)
const flowMenu = computed(() => ussdStore.getFlowMenu)

// Compute chart data
const sessionTrends = computed(() => analytics.value?.trends || [])
const mostUsedMenus = computed(() => analytics.value?.mostUsedMenus || [])

// Compute rates
const completionRate = computed(() => {
  if (!analytics.value) return 0
  const total = analytics.value.totalSessions || 1
  return Math.round((analytics.value.completedSessions || 0) / total * 100)
})

const abandonmentRate = computed(() => {
  if (!analytics.value) return 0
  const total = analytics.value.totalSessions || 1
  return Math.round((analytics.value.abandonedSessions || 0) / total * 100)
})

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const retryFetch = async () => {
  try {
    await Promise.all([
      ussdStore.fetchAnalytics(),
      ussdStore.fetchSessions(),
      ussdStore.fetchFlowMenu(),
    ])
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    await Promise.all([
      ussdStore.fetchAnalytics(),
      ussdStore.fetchSessions(),
      ussdStore.fetchFlowMenu(),
    ])
  } catch (err) {
    console.error('Failed to load USSD data:', err)
  }
})
</script>
