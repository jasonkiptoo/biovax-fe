<template>
  <div>
    <h1 class="text-3xl font-bold text-ink mb-8">Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <!-- Stats Card: Articles -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-gray-500 text-sm font-semibold uppercase">Total Articles</h3>
        <p class="text-3xl font-bold text-ink mt-2">{{ totalArticles }}</p>
      </div>

      <!-- Stats Card: Categories -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-gray-500 text-sm font-semibold uppercase">Categories</h3>
        <p class="text-3xl font-bold text-rust mt-2">{{ totalCategories }}</p>
      </div>

      <!-- Stats Card: Authors -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-gray-500 text-sm font-semibold uppercase">Authors</h3>
        <p class="text-3xl font-bold text-gold mt-2">{{ totalAuthors }}</p>
      </div>

      <!-- Stats Card: Breaking News -->
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-gray-500 text-sm font-semibold uppercase">Breaking News</h3>
        <p class="text-3xl font-bold text-forest mt-2">{{ totalBreakingNews }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Quick Actions -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-lg font-bold text-ink mb-4">Quick Actions</h2>
          <div class="grid grid-cols-2 gap-4">
            <NuxtLink
              to="/admin/articles/new"
              class="bg-rust hover:bg-rust-dark text-white font-semibold py-3 px-4 rounded transition-colors text-center"
            >
              + New Article
            </NuxtLink>
            <NuxtLink
              to="/admin/breaking-news/new"
              class="bg-gold hover:bg-gold-light text-ink font-semibold py-3 px-4 rounded transition-colors text-center"
            >
              + Breaking News
            </NuxtLink>
            <NuxtLink
              to="/admin/opinions/new"
              class="bg-forest hover:opacity-90 text-white font-semibold py-3 px-4 rounded transition-colors text-center"
            >
              + Opinion
            </NuxtLink>
            <NuxtLink
              to="/admin/authors/new"
              class="bg-muted hover:opacity-90 text-white font-semibold py-3 px-4 rounded transition-colors text-center"
            >
              + Author
            </NuxtLink>
          </div>
        </div>

        <!-- Recent Articles -->
        <div class="bg-white rounded-lg shadow p-6 mt-6">
          <h2 class="text-lg font-bold text-ink mb-4">Recent Articles</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="border-b border-rule">
                <tr>
                  <th class="text-left py-2 px-4 font-semibold">Title</th>
                  <th class="text-left py-2 px-4 font-semibold">Author</th>
                  <th class="text-left py-2 px-4 font-semibold">Status</th>
                  <th class="text-left py-2 px-4 font-semibold">Views</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="article in recentArticles" :key="article.id" class="border-b border-rule hover:bg-gray-50">
                  <td class="py-3 px-4">{{ article.title }}</td>
                  <td class="py-3 px-4">{{ article.author?.name }}</td>
                  <td class="py-3 px-4">
                    <span
                      class="px-2 py-1 rounded text-xs font-semibold"
                      :class="{
                        'bg-green-100 text-green-800': article.status === 'published',
                        'bg-yellow-100 text-yellow-800': article.status === 'draft',
                        'bg-gray-100 text-gray-800': article.status === 'archived',
                      }"
                    >
                      {{ article.status }}
                    </span>
                  </td>
                  <td class="py-3 px-4">{{ article.viewCount }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Help & Resources -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-lg font-bold text-ink mb-4">Help & Resources</h2>
        <ul class="space-y-3 text-sm">
          <li>
            <a href="#" class="text-rust hover:text-rust-dark font-semibold">Documentation</a>
          </li>
          <li>
            <a href="#" class="text-rust hover:text-rust-dark font-semibold">Best Practices</a>
          </li>
          <li>
            <a href="#" class="text-rust hover:text-rust-dark font-semibold">SEO Tips</a>
          </li>
          <li>
            <a href="#" class="text-rust hover:text-rust-dark font-semibold">Content Guidelines</a>
          </li>
          <li>
            <a href="#" class="text-rust hover:text-rust-dark font-semibold">Support</a>
          </li>
        </ul>

        <!-- Settings -->
        <div class="mt-6 pt-6 border-t border-rule">
          <h3 class="font-semibold text-ink mb-3">Settings</h3>
          <NuxtLink
            to="/admin/settings"
            class="block bg-ink text-white hover:bg-ink-dark font-semibold py-2 px-4 rounded text-center transition-colors"
          >
            Site Settings
          </NuxtLink>
        </div>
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
const articles = ref<any[]>([])

onMounted(async () => {
  await articleStore.fetchArticles()
  await articleStore.fetchCategories()
  await articleStore.fetchAuthors()
})

const recentArticles = computed(() => articleStore.getArticles.slice(0, 5))
const totalArticles = computed(() => articleStore.getPagination.total)
const totalCategories = computed(() => articleStore.getCategories.length)
const totalAuthors = computed(() => articleStore.getAuthors.length)
const totalBreakingNews = computed(() => 3) // This would come from an API call
</script>
