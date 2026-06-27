<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900">Citizen Engagement</h1>
          <p class="text-gray-600 mt-2">Monitor all citizen queries and interactions</p>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div v-for="i in 5" :key="i" class="bg-white rounded-xl p-4 shadow-sm animate-pulse">
              <div class="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div class="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Overview Cards -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">WhatsApp Queries</p>
                <p class="text-2xl font-bold text-gray-900">{{ overview?.whatsappQueries || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <!-- <ChatBubbleIcon class="w-6 h-6 text-green-600" /> -->
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">SMS Queries</p>
                <p class="text-2xl font-bold text-gray-900">{{ overview?.smsQueries || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <EnvelopeIcon class="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">USSD Sessions</p>
                <p class="text-2xl font-bold text-gray-900">{{ overview?.ussdSessions || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <PhoneIcon class="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Active Users</p>
                <p class="text-2xl font-bold text-gray-900">{{ overview?.activeUsers || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <UserGroupIcon class="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600 mb-1">Total Interactions</p>
                <p class="text-2xl font-bold text-gray-900">{{ overview?.totalInteractions || 0 }}</p>
              </div>
              <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <ArrowPathIcon class="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        <!-- Charts Row -->
        <div v-if="!loading" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Engagement Trend -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Engagement Trend</h2>
            <div v-if="engagementTrend && engagementTrend.length > 0" class="h-64">
              <canvas ref="trendChartRef"></canvas>
            </div>
            <div v-else class="h-64 flex items-center justify-center text-gray-400">
              <p>No data available</p>
            </div>
          </div>

          <!-- Channel Distribution -->
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Channel Distribution</h2>
            <div v-if="channelDistribution && channelDistribution.length > 0" class="space-y-4">
              <div v-for="(channel, index) in channelDistribution" :key="index" class="flex items-center gap-4">
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">{{ channel.name }}</span>
                    <span class="text-sm font-semibold text-gray-900">{{ channel.percentage }}%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div :class="['h-2 rounded-full', channel.color]" :style="{ width: channel.percentage + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-gray-400 py-8">
              <p>No data available</p>
            </div>
          </div>
        </div>

        <!-- Top Questions -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Top Questions</h2>
          <div v-if="topQuestions && topQuestions.length > 0" class="space-y-2">
            <div v-for="(question, index) in topQuestions.slice(0, 8)" :key="index" class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
              <div class="flex items-center gap-3 flex-1">
                <span class="text-sm font-semibold text-gray-600 bg-blue-100 px-3 py-1 rounded-full">{{ index + 1 }}</span>
                <span class="text-sm text-gray-700">{{ question.text }}</span>
              </div>
              <span class="text-sm font-semibold text-gray-900">{{ question.count }}</span>
            </div>
          </div>
          <div v-else class="text-center text-gray-400 py-8">
            <p>No questions available</p>
          </div>
        </div>

        <!-- Regional Data -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Top Regions</h2>
          <div v-if="topRegions && topRegions.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="(region, index) in topRegions" :key="index" class="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
              <p class="text-sm font-medium text-gray-700 mb-1">{{ region.name }}</p>
              <p class="text-2xl font-bold text-blue-600 mb-2">{{ region.interactions }}</p>
              <p class="text-xs text-gray-600">{{ region.percentage }}% of total</p>
            </div>
          </div>
          <div v-else class="text-center text-gray-400 py-8">
            <p>No regional data available</p>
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
import { useCitizenEngagementStore } from '@/stores'
import {
  // ChatBubbleIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserGroupIcon,
  ArrowPathIcon,
} from '@heroicons/vue/24/outline'

const store = useCitizenEngagementStore()
const trendChartRef = ref(null)

const loading = computed(() => store.isLoading)
const error = computed(() => store.errorMessage)
const overview = computed(() => store.getOverview)
const engagementTrend = computed(() => store.getTrends)
const topQuestions = computed(() => store.getTopQuestions)
const topRegions = computed(() => store.getRegionalData)

const channelDistribution = computed(() => {
  const data = overview.value
  if (!data) return []
  return [
    { name: 'WhatsApp', percentage: data.whatsappPercentage || 35, color: 'bg-green-500' },
    { name: 'SMS', percentage: data.smsPercentage || 25, color: 'bg-blue-500' },
    { name: 'USSD', percentage: data.ussdPercentage || 40, color: 'bg-purple-500' },
  ]
})

const retryFetch = async () => {
  try {
    await Promise.all([
      store.fetchOverview(),
      store.fetchTrends(),
      store.fetchTopQuestions(),
      store.fetchRegionalData(),
    ])
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    await Promise.all([
      store.fetchOverview(),
      store.fetchTrends(),
      store.fetchTopQuestions(),
      store.fetchRegionalData(),
    ])
  } catch (err) {
    console.error('Failed to load citizen engagement data:', err)
  }
})
</script>
