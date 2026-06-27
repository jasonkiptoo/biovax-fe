<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900">WhatsApp Analytics</h1>
          <p class="text-gray-600 mt-2">Monitor WhatsApp queries and AI responses</p>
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
                <p class="text-sm text-gray-600 mb-1">Total Queries</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.totalQueries || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ChatBubbleLeftIcon class="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Today's Queries</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.todayQueries || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <CalendarIcon class="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Response Rate</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.responseRate || 0 }}%</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckIcon class="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Avg Response Time</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.avgResponseTime || 0 }}s</p>
              </div>
              <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <ClockIcon class="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Row -->
        <div v-if="!loading" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Monthly Trend Chart -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Monthly Trend</h2>
            <div v-if="monthlyData && monthlyData.length > 0" class="h-64">
              <canvas ref="monthlyChartRef"></canvas>
            </div>
            <div v-else class="h-64 flex items-center justify-center text-gray-400">
              <p>No data available</p>
            </div>
          </div>

          <!-- Most Asked Topics -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Top Topics</h2>
            <div v-if="topTopics && topTopics.length > 0" class="space-y-3">
              <div v-for="(topic, index) in topTopics.slice(0, 5)" :key="index" class="flex items-center justify-between">
                <div class="flex items-center gap-3 flex-1">
                  <span class="text-sm font-semibold text-gray-600 w-6">{{ index + 1 }}</span>
                  <span class="text-sm text-gray-700">{{ topic.name }}</span>
                </div>
                <span class="text-sm font-semibold text-gray-900">{{ topic.count }}</span>
              </div>
            </div>
            <div v-else class="text-center text-gray-400 py-8">
              <p>No data available</p>
            </div>
          </div>
        </div>

        <!-- Query Simulator -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Query Simulator</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Vaccine Question</label>
              <textarea
                v-model="queryForm.question"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
                placeholder="Ask a question about vaccines..."
              ></textarea>
            </div>
            <button
              @click="submitQuery"
              :disabled="loading || !queryForm.question.trim()"
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              <span v-if="!loading">Submit Query</span>
              <span v-else>Loading...</span>
            </button>
          </div>
        </div>

        <!-- Query Result -->
        <div v-if="currentQuery" class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm border border-blue-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Latest Response</h2>
          <div class="space-y-3">
            <div class="bg-white rounded-lg p-4">
              <p class="text-sm text-gray-600 mb-1">Category</p>
              <p class="text-gray-900 font-semibold">{{ currentQuery.category }}</p>
            </div>
            <div class="bg-white rounded-lg p-4">
              <p class="text-sm text-gray-600 mb-1">Response</p>
              <p class="text-gray-700">{{ currentQuery.response }}</p>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-sm text-gray-600 mb-1">Confidence</p>
                <div class="flex items-center gap-2">
                  <div class="flex-1 bg-gray-200 rounded-full h-2">
                    <div class="bg-emerald-500 h-2 rounded-full" :style="{ width: currentQuery.confidence + '%' }"></div>
                  </div>
                  <span class="text-sm font-semibold text-gray-900">{{ currentQuery.confidence }}%</span>
                </div>
              </div>
              <div class="bg-white rounded-lg p-4">
                <p class="text-sm text-gray-600 mb-1">Source</p>
                <p class="text-gray-900 font-semibold">{{ currentQuery.source }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Query History Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="p-6 border-b border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900">Query History</h2>
          </div>
          <div v-if="queryHistory && queryHistory.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Question</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Category</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Confidence</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(query, index) in queryHistory.slice(0, 10)" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                  <td class="px-6 py-4 text-sm text-gray-700">{{ query.question || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm">
                    <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {{ query.category }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm font-semibold text-gray-900">{{ query.confidence }}%</td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(query.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="p-6 text-center text-gray-400">
            <p>No query history yet</p>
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
import { useWhatsAppStore } from '@/stores'
import {
  ChatBubbleLeftIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
} from '@heroicons/vue/24/outline'

const whatsappStore = useWhatsAppStore()
const monthlyChartRef = ref(null)

const queryForm = ref({
  question: '',
})

const loading = computed(() => whatsappStore.isLoading)
const error = computed(() => whatsappStore.errorMessage)
const analytics = computed(() => whatsappStore.getAnalytics)
const currentQuery = computed(() => whatsappStore.getCurrentQuery)
const queryHistory = computed(() => whatsappStore.getQueryHistory)

// Compute chart data from analytics
const monthlyData = computed(() => analytics.value?.monthlyTrend || [])
const topTopics = computed(() => analytics.value?.topTopics || [])

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const submitQuery = async () => {
  if (!queryForm.value.question.trim()) return

  try {
    await whatsappStore.submitQuery({
      question: queryForm.value.question,
    })
    queryForm.value.question = ''
  } catch (err) {
    console.error('Failed to submit query:', err)
  }
}

const retryFetch = async () => {
  try {
    await whatsappStore.fetchAnalytics()
    await whatsappStore.fetchQueryHistory()
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    await Promise.all([
      whatsappStore.fetchAnalytics(),
      whatsappStore.fetchQueryHistory(),
    ])
  } catch (err) {
    console.error('Failed to load WhatsApp data:', err)
  }
})
</script>
