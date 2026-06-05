<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-ink">Breaking News Management</h1>
      <button
        @click="showForm = !showForm"
        class="bg-gold hover:bg-gold-light text-ink font-semibold py-2 px-6 rounded transition-colors"
      >
        {{ showForm ? 'Cancel' : '+ New Breaking News' }}
      </button>
    </div>

    <!-- New Form -->
    <div v-if="showForm" class="bg-white rounded-lg shadow p-6 mb-8">
      <h2 class="text-xl font-bold text-ink mb-4">Create Breaking News</h2>
      <form @submit.prevent="submitBreakingNews" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-ink mb-2">Title *</label>
          <input
            v-model="newsForm.title"
            type="text"
            required
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-ink mb-2">Content *</label>
          <textarea
            v-model="newsForm.content"
            required
            rows="3"
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Icon</label>
            <input
              v-model="newsForm.icon"
              type="text"
              placeholder="emoji or icon"
              class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-ink mb-2">Expires At</label>
            <input
              v-model="newsForm.expiresAt"
              type="datetime-local"
              class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
            />
          </div>
        </div>

        <div class="flex gap-4 pt-4">
          <button
            type="submit"
            :disabled="adminStore.isLoading"
            class="bg-gold hover:bg-gold-light text-ink font-semibold py-2 px-6 rounded disabled:opacity-50"
          >
            {{ adminStore.isLoading ? 'Saving...' : 'Post Breaking News' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Active Breaking News -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="p-6 border-b border-rule">
        <h2 class="text-lg font-bold text-ink">Active Breaking News</h2>
      </div>
      <div v-if="breakingNews.length > 0" class="divide-y divide-rule">
        <div v-for="item in breakingNews" :key="item.id" class="p-6 hover:bg-gray-50">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-bold text-ink">{{ item.title }}</h3>
              <p class="text-sm text-muted mt-1">{{ item.content }}</p>
              <p class="text-xs text-gray-400 mt-2">
                {{ new Date(item.createdAt).toLocaleString() }}
              </p>
            </div>
            <button
              @click="deleteNews(item.id)"
              class="text-red-600 hover:text-red-800 text-sm font-semibold"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
      <div v-else class="p-6 text-center text-muted">
        No active breaking news
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAdminStore } from '~/stores/admin'
import type { BreakingNews } from '~/types'

definePageMeta({
  layout: 'admin',
})

const adminStore = useAdminStore()
const showForm = ref(false)
const breakingNews = ref<BreakingNews[]>([])

const newsForm = ref({
  title: '',
  content: '',
  icon: '🚨',
  expiresAt: '',
})

onMounted(async () => {
  await fetchBreakingNews()
})

const fetchBreakingNews = async () => {
  try {
    const response = await $fetch('/api/breaking-news')
    breakingNews.value = response.data || []
  } catch (err) {
    console.error('Failed to fetch breaking news:', err)
  }
}

const submitBreakingNews = async () => {
  try {
    await adminStore.createBreakingNews(newsForm.value)
    newsForm.value = { title: '', content: '', icon: '🚨', expiresAt: '' }
    showForm.value = false
    await fetchBreakingNews()
  } catch (err) {
    console.error('Failed to create breaking news:', err)
  }
}

const deleteNews = async (id: string) => {
  if (confirm('Delete this breaking news?')) {
    try {
      await $fetch(`/api/admin/breaking-news/${id}`, { method: 'DELETE' })
      await fetchBreakingNews()
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }
}
</script>
