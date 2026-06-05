<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-ink">Opinions Management</h1>
      <NuxtLink
        to="/admin/opinions/new"
        class="bg-forest hover:opacity-90 text-white font-semibold py-2 px-6 rounded transition-colors"
      >
        + New Opinion
      </NuxtLink>
    </div>

    <!-- Opinions List -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50 border-b border-rule">
          <tr>
            <th class="px-6 py-3 text-left font-semibold text-sm">Title</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Author</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Status</th>
            <th class="px-6 py-3 text-left font-semibold text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="opinion in opinions" :key="opinion.id" class="border-b border-rule hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="font-semibold text-ink">{{ opinion.title }}</div>
              <div class="text-sm text-muted">{{ opinion.excerpt }}</div>
            </td>
            <td class="px-6 py-4 text-sm">{{ opinion.author?.name }}</td>
            <td class="px-6 py-4">
              <span
                class="px-2 py-1 rounded text-xs font-semibold inline-block"
                :class="{
                  'bg-green-100 text-green-800': opinion.status === 'published',
                  'bg-yellow-100 text-yellow-800': opinion.status === 'draft',
                }"
              >
                {{ opinion.status }}
              </span>
            </td>
            <td class="px-6 py-4">
              <div class="flex gap-2">
                <NuxtLink
                  :to="`/admin/opinions/${opinion.id}/edit`"
                  class="text-rust hover:text-rust-dark text-sm font-semibold"
                >
                  Edit
                </NuxtLink>
                <button
                  @click="deleteOpinion(opinion.id)"
                  class="text-red-600 hover:text-red-800 text-sm font-semibold"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="opinions.length === 0" class="p-8 text-center text-muted">
        No opinions found
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { OpinionPost } from '~/types'

definePageMeta({
  layout: 'admin',
})

const opinions = ref<OpinionPost[]>([])

onMounted(async () => {
  await fetchOpinions()
})

const fetchOpinions = async () => {
  try {
    const response = await $fetch('/api/opinions')
    opinions.value = response.data || []
  } catch (err) {
    console.error('Failed to fetch opinions:', err)
  }
}

const deleteOpinion = async (id: string) => {
  if (confirm('Delete this opinion?')) {
    try {
      await $fetch(`/api/admin/opinions/${id}`, { method: 'DELETE' })
      await fetchOpinions()
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }
}
</script>
