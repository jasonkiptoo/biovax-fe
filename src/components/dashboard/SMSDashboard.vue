<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900">SMS Analytics</h1>
          <p class="text-gray-600 mt-2">Monitor SMS queries and messaging analytics</p>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div v-for="i in 3" :key="i" class="bg-white rounded-xl p-4 shadow-sm animate-pulse">
              <div class="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div class="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Analytics Cards -->
        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Total SMS</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.totalSMS || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <EnvelopeIcon class="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Inbound</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.inbound || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <ArrowDownIcon class="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Outbound</p>
                <p class="text-2xl font-bold text-gray-900">{{ analytics?.outbound || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <ArrowUpIcon class="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Row -->
        <div v-if="!loading" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Keyword Usage Chart -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Keyword Usage</h2>
            <div v-if="keywordData && keywordData.length > 0" class="space-y-3">
              <div v-for="(keyword, index) in keywordData.slice(0, 6)" :key="index" class="flex items-center justify-between">
                <div class="flex items-center gap-3 flex-1">
                  <span class="text-sm font-semibold text-gray-600 w-6">{{ index + 1 }}</span>
                  <span class="text-sm text-gray-700 flex-1">{{ keyword.name }}</span>
                  <div class="flex-1 bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" :style="{ width: (keyword.count / Math.max(...keywordData.map(k => k.count))) * 100 + '%' }"></div>
                  </div>
                </div>
                <span class="text-sm font-semibold text-gray-900 ml-2">{{ keyword.count }}</span>
              </div>
            </div>
            <div v-else class="text-center text-gray-400 py-8">
              <p>No data available</p>
            </div>
          </div>

          <!-- Monthly Trend -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Monthly Trend</h2>
            <div v-if="monthlyData && monthlyData.length > 0" class="h-64">
              <canvas ref="monthlyChartRef"></canvas>
            </div>
            <div v-else class="h-64 flex items-center justify-center text-gray-400">
              <p>No data available</p>
            </div>
          </div>
        </div>

        <!-- SMS Simulator -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">SMS Simulator</h2>
          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Keyword</label>
                <input
                  v-model="queryForm.keyword"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., VACCINE, COVID, SCHEDULE"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone (optional)</label>
                <input
                  v-model="queryForm.phone"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+254712345678"
                />
              </div>
            </div>
            <div class="flex gap-2">
              <button
                @click="submitQuery"
                :disabled="loading || !queryForm.keyword.trim()"
                class="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <span v-if="!loading">Query SMS</span>
                <span v-else>Loading...</span>
              </button>
              <button
                @click="sendTestSMS"
                :disabled="loading || !queryForm.phone.trim()"
                class="flex-1 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <span v-if="!loading">Send Test SMS</span>
                <span v-else>Loading...</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Query Result -->
        <div v-if="currentQuery" class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 shadow-sm border border-emerald-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Latest Response</h2>
          <div class="space-y-3">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white rounded-lg p-4">
                <p class="text-sm text-gray-600 mb-1">Keyword</p>
                <p class="text-gray-900 font-semibold">{{ currentQuery.keyword }}</p>
              </div>
              <div class="bg-white rounded-lg p-4">
                <p class="text-sm text-gray-600 mb-1">Match Status</p>
                <p class="text-gray-900 font-semibold">{{ currentQuery.matched ? 'Matched' : 'Not Matched' }}</p>
              </div>
            </div>
            <div class="bg-white rounded-lg p-4">
              <p class="text-sm text-gray-600 mb-1">Response</p>
              <p class="text-gray-700">{{ currentQuery.response }}</p>
            </div>
          </div>
        </div>

        <!-- SMS History Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100">
          <div class="p-6 border-b border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900">SMS History</h2>
          </div>
          <div v-if="smsHistory && smsHistory.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Direction</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Keyword</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Message</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(msg, index) in smsHistory.slice(0, 10)" :key="index" class="border-b border-gray-100 hover:bg-gray-50">
                  <td class="px-6 py-4">
                    <span :class="['inline-block px-3 py-1 rounded-full text-xs font-medium', msg.direction === 'inbound' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700']">
                      {{ msg.direction }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm font-semibold text-gray-900">{{ msg.keyword || 'N/A' }}</td>
                  <td class="px-6 py-4 text-sm text-gray-700">{{ msg.message }}</td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(msg.createdAt) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="p-6 text-center text-gray-400">
            <p>No SMS history yet</p>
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
import { useSMSStore } from '@/stores'
import {
  EnvelopeIcon,
  ArrowDownIcon,
  ArrowUpIcon,
} from '@heroicons/vue/24/outline'

const smsStore = useSMSStore()
const monthlyChartRef = ref(null)

const queryForm = ref({
  keyword: '',
  phone: '',
})

const loading = computed(() => smsStore.isLoading)
const error = computed(() => smsStore.errorMessage)
const analytics = computed(() => smsStore.getAnalytics)
const currentQuery = computed(() => smsStore.getCurrentQuery)
const smsHistory = computed(() => smsStore.getSMSHistory)

// Compute chart data
const monthlyData = computed(() => analytics.value?.monthlyTrend || [])
const keywordData = computed(() => analytics.value?.keywordUsage || [])

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const submitQuery = async () => {
  if (!queryForm.value.keyword.trim()) return

  try {
    await smsStore.submitQuery({
      keyword: queryForm.value.keyword,
      phone: queryForm.value.phone,
    })
    queryForm.value.keyword = ''
  } catch (err) {
    console.error('Failed to submit query:', err)
  }
}

const sendTestSMS = async () => {
  if (!queryForm.value.phone.trim()) return

  try {
    await smsStore.sendSMS({
      phone: queryForm.value.phone,
      message: queryForm.value.keyword,
    })
  } catch (err) {
    console.error('Failed to send SMS:', err)
  }
}

const retryFetch = async () => {
  try {
    await smsStore.fetchAnalytics()
    await smsStore.fetchSMSHistory()
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    await Promise.all([
      smsStore.fetchAnalytics(),
      smsStore.fetchSMSHistory(),
    ])
  } catch (err) {
    console.error('Failed to load SMS data:', err)
  }
})
</script>
