<template>
  <div class="min-h-screen bg-paper flex flex-col">
    <!-- Header -->
    <SiteHeader />

    <!-- Navigation -->
    <SiteNav />

    <!-- Breaking Ticker -->
    <BreakingTicker />

    <!-- Main Content -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer -->
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useArticleStore } from '~/stores/article'

const articleStore = useArticleStore()

onMounted(() => {
  articleStore.fetchCategories()
  articleStore.fetchAuthors()
})
</script>
