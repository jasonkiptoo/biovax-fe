<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-ink">Articles Management</h1>
      <NuxtLink
        to="/admin/articles/new"
        class="bg-rust hover:bg-rust-dark text-white font-semibold py-2 px-6 rounded transition-colors"
      >
        + New Article
      </NuxtLink>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4 mb-6 flex gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search articles..."
        class="flex-1 px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
      />
      <select
        v-model="selectedStatus"
        class="px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
      >
        <option value="">All Status</option>
        <option value="published">Published</option>
        <option value="draft">Draft</option>
        <option value="archived">Archived</option>
      </select>
    </div>

    <!-- Articles List -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-rule">
          <tr>
            <th class="px-6 py-3 text-left font-semibold text-sm">Title</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Category</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Author</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Status</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Views</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="article in filteredArticles" :key="article.id" class="border-b border-rule hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="font-semibold text-ink">{{ article.title }}</div>
              <div class="text-sm text-muted">{{ article.excerpt }}</div>
            </td>
            <td class="px-6 py-4 text-sm">{{ article.category?.name }}</td>
            <td class="px-6 py-4 text-sm">{{ article.author?.name }}</td>
            <td class="px-6 py-4">
              <span
                class="px-2 py-1 rounded text-xs font-semibold inline-block"
                :class="{
                  'bg-green-100 text-green-800': article.status === 'published',
                  'bg-yellow-100 text-yellow-800': article.status === 'draft',
                  'bg-gray-100 text-gray-800': article.status === 'archived',
                }"
              >
                {{ article.status }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm">{{ article.viewCount }}</td>
            <td class="px-6 py-4">
              <div class="flex gap-2">
                <NuxtLink
                  :to="`/admin/articles/${article.id}/edit`"
                  class="text-rust hover:text-rust-dark text-sm font-semibold"
                >
                  Edit
                </NuxtLink>
                <button
                  @click="deleteArticle(article.id)"
                  class="text-red-600 hover:text-red-800 text-sm font-semibold"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredArticles.length === 0" class="p-8 text-center text-muted">
        No articles found
      </div>
    </div>

    <!-- Pagination -->
    <div class="mt-6 flex justify-between items-center">
      <p class="text-sm text-muted">
        Showing {{ filteredArticles.length }} of {{ totalArticles }} articles
      </p>
      <div class="flex gap-2">
        <button
          :disabled="!hasPreviousPage"
          @click="previousPage"
          class="px-4 py-2 border border-rule rounded hover:bg-gray-50 disabled:opacity-50"
        >
          Previous
        </button>
        <span class="px-4 py-2">Page {{ currentPage }}</span>
        <button
          :disabled="!hasNextPage"
          @click="nextPage"
          class="px-4 py-2 border border-rule rounded hover:bg-gray-50 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useArticleStore } from '~/stores/article'

definePageMeta({
  layout: 'admin',
})

const articleStore = useArticleStore()
const searchQuery = ref('')
const selectedStatus = ref('')
const currentPage = ref(1)

onMounted(async () => {
  await articleStore.fetchArticles(currentPage.value)
})

const filteredArticles = computed(() => {
  return articleStore.getArticles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = !selectedStatus.value || article.status === selectedStatus.value
    return matchesSearch && matchesStatus
  })
})

const totalArticles = computed(() => articleStore.getPagination.total)
const hasPreviousPage = computed(() => currentPage.value > 1)
const hasNextPage = computed(() => articleStore.getPagination.hasMore)

const previousPage = async () => {
  if (hasPreviousPage.value) {
    currentPage.value--
    await articleStore.fetchArticles(currentPage.value)
  }
}

const nextPage = async () => {
  if (hasNextPage.value) {
    currentPage.value++
    await articleStore.fetchArticles(currentPage.value)
  }
}

const deleteArticle = async (id: string) => {
  if (confirm('Are you sure you want to delete this article?')) {
    try {
      await $fetch(`/api/admin/articles/${id}`, { method: 'DELETE' })
      await articleStore.fetchArticles(currentPage.value)
    } catch (err) {
      console.error('Failed to delete article:', err)
    }
  }
}
</script>
