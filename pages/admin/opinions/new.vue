<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-ink">Create New Opinion</h1>
      <NuxtLink
        to="/admin/opinions"
        class="text-rust hover:text-rust-dark font-semibold"
      >
        ← Back to Opinions
      </NuxtLink>
    </div>

    <form @submit.prevent="submitOpinion" class="max-w-4xl">
      <!-- Title -->
      <div class="bg-white rounded-lg shadow p-6 mb-6">
        <label class="block text-sm font-semibold text-ink mb-2">Title *</label>
        <input
          v-model="form.title"
          type="text"
          required
          class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          placeholder="Opinion title"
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
          placeholder="Brief summary"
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
          placeholder="Full opinion content"
        />
      </div>

      <!-- Author & Status -->
      <div class="grid grid-cols-2 gap-6 mb-6">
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

        <div class="bg-white rounded-lg shadow p-6">
          <label class="block text-sm font-semibold text-ink mb-2">Status</label>
          <select
            v-model="form.status"
            class="w-full px-4 py-2 border border-rule rounded focus:outline-none focus:border-rust"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <!-- Submit -->
      <div class="flex gap-4">
        <button
          type="submit"
          :disabled="adminStore.isLoading"
          class="bg-forest hover:opacity-90 disabled:opacity-50 text-white font-semibold py-3 px-8 rounded transition-colors"
        >
          {{ adminStore.isLoading ? 'Saving...' : 'Save Opinion' }}
        </button>
        <NuxtLink
          to="/admin/opinions"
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

const form = ref({
  title: '',
  excerpt: '',
  content: '',
  authorId: '',
  status: 'draft' as 'draft' | 'published',
})

onMounted(async () => {
  await articleStore.fetchAuthors()
})

const authors = computed(() => articleStore.getAuthors)

const submitOpinion = async () => {
  try {
    await adminStore.createOpinion(form.value)
    router.push('/admin/opinions')
  } catch (err) {
    console.error('Failed to create opinion:', err)
  }
}
</script>
