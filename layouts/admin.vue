<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-ink text-paper shadow-lg">
      <div class="p-6">
        <h2 class="font-display text-2xl font-black">
          <span class="text-gold">Admin</span>
        </h2>
        <p class="text-sm text-muted mt-1">Baringo Online</p>
      </div>

      <nav class="mt-6">
        <NuxtLink
          to="/admin"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path === '/admin' }"
        >
          Dashboard
        </NuxtLink>
        <NuxtLink
          to="/admin/articles"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path.includes('/admin/articles') }"
        >
          Articles
        </NuxtLink>
        <NuxtLink
          to="/admin/breaking-news"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path.includes('/admin/breaking-news') }"
        >
          Breaking News
        </NuxtLink>
        <NuxtLink
          to="/admin/opinions"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path.includes('/admin/opinions') }"
        >
          Opinions
        </NuxtLink>
        <NuxtLink
          to="/admin/categories"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path.includes('/admin/categories') }"
        >
          Categories
        </NuxtLink>
        <NuxtLink
          to="/admin/authors"
          class="block px-6 py-3 hover:bg-rust hover:text-paper transition-colors"
          :class="{ 'bg-rust text-paper': route.path.includes('/admin/authors') }"
        >
          Authors
        </NuxtLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto">
      <div class="p-8">
        <!-- Messages -->
        <div v-if="adminStore.success" class="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          {{ adminStore.success }}
        </div>
        <div v-if="adminStore.error" class="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {{ adminStore.error }}
        </div>

        <!-- Page Content -->
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useAdminStore } from '~/stores/admin'

const route = useRoute()
const adminStore = useAdminStore()

definePageMeta({
  layout: 'admin',
})
</script>
