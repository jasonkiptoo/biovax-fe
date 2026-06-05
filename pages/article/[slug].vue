<template>
  <div v-if="article" class="py-8">
    <!-- Breadcrumb -->
    <div class="text-sm text-muted mb-6">
      <NuxtLink to="/" class="hover:text-rust">Home</NuxtLink>
      <span class="mx-2">/</span>
      <NuxtLink :to="`/category/${article.category?.slug}`" class="hover:text-rust">
        {{ article.category?.name }}
      </NuxtLink>
      <span class="mx-2">/</span>
      <span>{{ article.title }}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <!-- Main Article -->
      <div class="lg:col-span-2">
        <!-- Header -->
        <div class="mb-8">
          <span class="inline-block font-condensed text-11px font-black tracking-wider uppercase text-rust border-b-2 border-rust pb-0.5 mb-4">
            {{ article.category?.name }}
          </span>
          <h1 class="font-display text-4xl lg:text-5xl font-black leading-tight mb-4">
            {{ article.title }}
          </h1>
          <div class="flex items-center gap-3 font-condensed text-12px tracking-wider uppercase text-muted mb-8 pb-8 border-b border-rule">
            <span>By <strong class="text-rust">{{ article.author?.name }}</strong></span>
            <span class="text-rule">·</span>
            <span>{{ formattedDate }}</span>
            <span class="text-rule">·</span>
            <span>{{ article.readTime }} min read</span>
            <span class="text-rule">·</span>
            <span>{{ article.viewCount }} views</span>
          </div>
        </div>

        <!-- Featured Image -->
        <div v-if="article.image" class="w-full aspect-video mb-8 rounded-sm overflow-hidden">
          <img
            :src="article.image"
            :alt="article.title"
            class="w-full h-full object-cover"
          />
          <p v-if="article.imageCaption" class="text-12px italic text-muted mt-2">
            {{ article.imageCaption }}
          </p>
        </div>

        <!-- Article Content -->
        <div class="prose prose-lg max-w-none mb-8">
          <p class="text-17px leading-loose text-gray-700 mb-6">
            {{ article.excerpt }}
          </p>
          <div class="text-16px leading-relaxed text-gray-700 space-y-4">
            <p v-for="(para, index) in article.content.split('\n\n')" :key="index">
              {{ para }}
            </p>
          </div>
        </div>

        <!-- Share Section -->
        <div class="border-t border-rule pt-6 mt-8">
          <p class="font-condensed text-11px font-black tracking-wider uppercase text-muted mb-4">
            Share This Article
          </p>
          <div class="flex gap-4">
            <a href="#" class="text-rust hover:text-rust-dark">Twitter</a>
            <a href="#" class="text-rust hover:text-rust-dark">Facebook</a>
            <a href="#" class="text-rust hover:text-rust-dark">LinkedIn</a>
            <a href="#" class="text-rust hover:text-rust-dark">Email</a>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="lg:col-span-1">
        <!-- Author Card -->
        <div class="bg-paper-dark border-l-4 border-gold p-6 mb-8 rounded-sm">
          <h3 class="font-display text-18px font-bold mb-2">{{ article.author?.name }}</h3>
          <p class="text-12px text-muted leading-relaxed">
            {{ article.author?.bio || 'Staff writer at Baringo Online' }}
          </p>
        </div>

        <!-- Related Articles -->
        <div class="mb-8">
          <div class="flex items-center gap-4 mb-4 pb-4 border-b border-rule">
            <h4 class="font-condensed text-11px font-black tracking-wider uppercase text-muted whitespace-nowrap">
              Related Articles
            </h4>
          </div>
          <div class="space-y-4">
            <div v-for="related in relatedArticles" :key="related.id" class="pb-4 border-b border-rule last:border-b-0">
              <NuxtLink :to="`/article/${related.slug}`" class="font-display text-14px font-bold leading-tight hover:text-rust transition-colors">
                {{ related.title }}
              </NuxtLink>
              <p class="text-12px text-muted mt-1">
                {{ formattedDate }}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
  <div v-else class="py-12 text-center">
    <p class="text-muted">Article not found</p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { formatDate } from 'date-fns'
import { useArticleStore } from '~/stores/article'

const route = useRoute()
const articleStore = useArticleStore()

onMounted(async () => {
  const slug = route.params.slug as string
  await articleStore.fetchArticleBySlug(slug)
})

const article = computed(() => articleStore.getCurrentArticle)

const formattedDate = computed(() => {
  if (!article.value?.createdAt) return ''
  return formatDate(new Date(article.value.createdAt), 'MMM dd, yyyy')
})

const relatedArticles = computed(() => {
  if (!article.value) return []
  return articleStore.getArticlesByCategory(article.value.categoryId).slice(0, 3)
})
</script>

<style scoped>
.text-11px { font-size: 11px; }
.text-12px { font-size: 12px; }
.text-14px { font-size: 14px; }
.text-16px { font-size: 16px; }
.text-17px { font-size: 17px; }
.text-18px { font-size: 18px; }
.pb-0.5 { padding-bottom: 2px; }
.pb-8 { padding-bottom: 32px; }
.mb-4 { margin-bottom: 16px; }
.mb-8 { margin-bottom: 32px; }
.py-12 { padding-top: 48px; padding-bottom: 48px; }
</style>
