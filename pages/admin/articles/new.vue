<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-ink">{{ isEditing ? 'Edit' : 'Create New' }} Article</h1>
      <NuxtLink
        to="/admin/articles"
        class="text-rust hover:text-rust-dark font-semibold"
      >
        ← Back to Articles
      </NuxtLink>
    </div>

    <form @submit.prevent="submitArticle" class="max-w-4xl">
      <!-- Title -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <label class="block text-sm font-semibold text-ink mb-2">Title *</label>
        <input
          v-model="form.title"
          type="text"
          required
          class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          placeholder="Article title"
        />
      </div>

      <!-- Excerpt -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <label class="block text-sm font-semibold text-ink mb-2">Excerpt *</label>
        <textarea
          v-model="form.excerpt"
          required
          rows="2"
          class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          placeholder="Brief summary of the article"
        />
      </div>

      <!-- Content -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <label class="block text-sm font-semibold text-ink mb-2">Content *</label>
        <textarea
          v-model="form.content"
          required
          rows="12"
          class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust font-mono text-sm"
          placeholder="Full article content (markdown supported)"
        />
      </div>

      <!-- Category & Author -->
      <div class="grid grid-cols-2 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow p-6">
          <label class="block text-sm font-semibold text-ink mb-2">Category *</label>
          <select
            v-model="form.categoryId"
            required
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          >
            <option value="">Select a category</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <label class="block text-sm font-semibold text-ink mb-2">Author *</label>
          <select
            v-model="form.authorId"
            required
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          >
            <option value="">Select an author</option>
            <option v-for="author in authors" :key="author.id" :value="author.id">
              {{ author.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Image & Status -->
      <div class="grid grid-cols-2 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow p-6">
          <label class="block text-sm font-semibold text-ink mb-2">Image URL</label>
          <input
            v-model="form.image"
            type="url"
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <label class="block text-sm font-semibold text-ink mb-2">Status</label>
          <select
            v-model="form.status"
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <!-- Options -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <label class="flex items-center gap-2">
          <input
            v-model="form.featured"
            type="checkbox"
            class="w-4 h-4 border border-rule rounded"
          />
          <span class="text-sm font-semibold text-ink">Mark as featured article</span>
        </label>
      </div>

      <!-- Submit -->
      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="isLoading"
          class="bg-rust hover:bg-rust-dark disabled:opacity-50 text-white font-semibold py-3 px-8 rounded transition-colors"
        >
          {{ isLoading ? 'Saving...' : 'Save Article' }}
        </button>
        <NuxtLink
          to="/admin/articles"
          class="bg-gray-300 hover:bg-gray-400 text-ink font-semibold py-3 px-8 rounded transition-colors inline-block"
        >
          Cancel
        </NuxtLink>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useArticleStore } from '~/stores/article'
import { useAdminStore } from '~/stores/admin'

definePageMeta({
  layout: 'admin',
})

const router = useRouter()
const articleStore = useArticleStore()
const adminStore = useAdminStore()

const isEditing = ref(false)
const isLoading = computed(() => adminStore.isLoading)

const form = ref({
  title: '',
  excerpt: '',
  content: '',
  categoryId: '',
  authorId: '',
  image: '',
  imageCaption: '',
  status: 'draft' as 'draft' | 'published' | 'archived',
  featured: false,
})

onMounted(async () => {
  await articleStore.fetchCategories()
  await articleStore.fetchAuthors()
})

const categories = computed(() => articleStore.getCategories)
const authors = computed(() => articleStore.getAuthors)

const submitArticle = async () => {
  try {
    await adminStore.createArticle(form.value)
    router.push('/admin/articles')
  } catch (err) {
    console.error('Failed to create article:', err)
  }
}
</script>
