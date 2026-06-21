<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Knowledge Hub</h1>
          <p class="text-gray-600 mt-2">Manage content and editorial workflows</p>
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
            @click="activeTab = 'content'"
            :class="tabClass('content')"
          >
            Content
          </button>
          <button
            @click="activeTab = 'review'"
            :class="tabClass('review')"
          >
            Review Workflow
          </button>
          <button
            @click="activeTab = 'multilingual'"
            :class="tabClass('multilingual')"
          >
            Multilingual
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="knowledgeStore.loading" class="flex items-center justify-center h-64">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p class="text-gray-600">Loading knowledge hub data...</p>
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="knowledgeStore.error" class="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ knowledgeStore.error }}
          <button @click="loadData" class="ml-2 underline font-semibold">Retry</button>
        </div>

        <!-- Overview Tab -->
        <div v-else-if="activeTab === 'overview'" class="space-y-6">
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">Total Articles</p>
              <p class="text-2xl font-bold text-blue-600">{{ totalArticles }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">Published</p>
              <p class="text-2xl font-bold text-green-600">{{ publishedCount }}</p>
            </div>
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p class="text-sm text-gray-600">In Review</p>
              <p class="text-2xl font-bold text-yellow-600">{{ pendingReviewCount }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p class="text-sm text-gray-600">Languages</p>
              <p class="text-2xl font-bold text-purple-600">{{ languageCount }}</p>
            </div>
          </div>
        </div>

        <!-- Content Tab -->
        <div v-else-if="activeTab === 'content'" class="space-y-4">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Articles</h3>
            <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              + New Article
            </button>
          </div>
          <div v-if="knowledgeStore.articles.length === 0" class="text-center p-8 text-gray-500">
            No articles found
          </div>
          <table v-else class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left p-2 font-semibold text-gray-700">Title</th>
                <th class="text-left p-2 font-semibold text-gray-700">Status</th>
                <th class="text-left p-2 font-semibold text-gray-700">Language</th>
                <th class="text-left p-2 font-semibold text-gray-700">Views</th>
                <th class="text-left p-2 font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="article in knowledgeStore.articles.slice(0, 10)" :key="article.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="p-2">{{ article.title }}</td>
                <td class="p-2">
                  <span :class="statusClass(article.status)">{{ article.status }}</span>
                </td>
                <td class="p-2">{{ article.language || 'English' }}</td>
                <td class="p-2">{{ article.views || 0 }}</td>
                <td class="p-2">{{ formatDate(article.createdAt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Review Workflow Tab -->
        <div v-else-if="activeTab === 'review'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Pending Review</h3>
          <div v-if="pendingReview.length === 0" class="text-center p-8 text-gray-500">
            No articles pending review
          </div>
          <div v-else class="space-y-3">
            <div v-for="article in pendingReview" :key="article.id" class="bg-white border border-yellow-200 p-4 rounded-lg">
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900">{{ article.title }}</h4>
                  <p class="text-sm text-gray-600 mt-1">Author: {{ article.author || 'Unknown' }}</p>
                  <p class="text-sm text-gray-600">Submitted: {{ formatDate(article.createdAt) }}</p>
                </div>
                <div class="flex gap-2">
                  <button class="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                    Approve
                  </button>
                  <button class="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Multilingual Tab -->
        <div v-else-if="activeTab === 'multilingual'" class="space-y-4">
          <h3 class="text-lg font-semibold text-gray-900">Language Status</h3>
          <div class="grid grid-cols-3 gap-4">
            <div v-for="lang in languages" :key="lang" class="bg-white border border-gray-200 p-4 rounded-lg">
              <p class="font-semibold text-gray-900">{{ lang }}</p>
              <p class="text-sm text-gray-600 mt-2">{{ getLanguageArticleCount(lang) }} articles</p>
              <div class="mt-3 bg-gray-200 rounded-full h-2">
                <div class="bg-blue-600 h-2 rounded-full" :style="{width: getLanguageProgress(lang) + '%'}"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useKnowledgeHubStore } from '@/stores'

const knowledgeStore = useKnowledgeHubStore()
const activeTab = ref('overview')

// Sample languages
const languages = ref(['English', 'Spanish', 'French', 'Swahili', 'Arabic', 'Portuguese'])

// Computed properties
const totalArticles = computed(() => knowledgeStore.articles.length || 0)
const publishedCount = computed(() => 
  knowledgeStore.articles.filter(a => a.status === 'published').length || 0
)
const pendingReviewCount = computed(() => 
  knowledgeStore.articles.filter(a => a.status === 'pending').length || 0
)
const languageCount = computed(() => languages.value.length)
const pendingReview = computed(() => 
  knowledgeStore.articles.filter(a => a.status === 'pending').slice(0, 5) || []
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

const formatDate = (date: string) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString()
}

const statusClass = (status: string) => {
  const baseClass = 'px-2 py-1 rounded text-xs font-semibold'
  if (status === 'published') return `${baseClass} bg-green-100 text-green-700`
  if (status === 'pending') return `${baseClass} bg-yellow-100 text-yellow-700`
  if (status === 'draft') return `${baseClass} bg-gray-100 text-gray-700`
  return `${baseClass} bg-red-100 text-red-700`
}

const getLanguageArticleCount = (lang: string) => {
  return knowledgeStore.articles.filter(a => a.language === lang).length || 0
}

const getLanguageProgress = (lang: string) => {
  const count = getLanguageArticleCount(lang)
  return Math.min((count / Math.max(totalArticles.value, 1)) * 100, 100)
}

const loadData = async () => {
  try {
    await knowledgeStore.fetchArticles()
  } catch (error) {
    console.error('Failed to load knowledge hub data:', error)
  }
}

onMounted(async () => {
  await loadData()
})
</script>
