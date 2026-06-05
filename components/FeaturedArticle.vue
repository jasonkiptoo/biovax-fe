<template>
  <section class="bg-rust text-paper mb-8 sm:mb-10 lg:mb-12 rounded-none overflow-hidden shadow-md">
    <div class="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        <!-- Content -->
        <div class="lg:col-span-2">
          <span class="inline-block font-condensed text-9px sm:text-10px font-bold tracking-wider uppercase text-white border-b-2 border-white pb-0.5 mb-3 sm:mb-4">
            {{ article.category?.name }}
          </span>
          <h2 class="font-display text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-black leading-tight tracking-tighter mb-3 sm:mb-4 cursor-pointer hover:text-medium-gray transition-colors text-white">
            <NuxtLink :to="`/article/${article.slug}`">
              {{ article.title }}
            </NuxtLink>
          </h2>
          <p class="text-sm sm:text-base leading-relaxed text-white text-opacity-90 mb-4 sm:mb-5">
            {{ article.excerpt }}
          </p>
          <div class="flex flex-wrap items-center gap-2 sm:gap-3 font-condensed text-9px sm:text-10px tracking-wider uppercase text-white text-opacity-80 pb-4 sm:pb-5 border-b border-white border-opacity-30">
            <span>By <strong class="text-white">{{ article.author?.name }}</strong></span>
            <span>·</span>
            <span>{{ formattedDate }}</span>
            <span>·</span>
            <span>{{ article.readTime }} min read</span>
          </div>
        </div>

        <!-- Stats Box -->
        <div class="bg-white bg-opacity-15 border border-white border-opacity-30 rounded-none p-4 sm:p-5 lg:p-6">
          <h4 class="font-condensed text-10px font-bold tracking-wider uppercase text-white mb-4">
            Key Metrics
          </h4>
          <div v-for="stat in stats" :key="stat.label" class="flex justify-between items-center pb-3 border-b border-white border-opacity-20 last:border-b-0 last:pb-0">
            <span class="text-11px text-white text-opacity-80">{{ stat.label }}</span>
            <span class="font-display text-lg sm:text-xl font-bold text-white">{{ stat.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatDate } from 'date-fns'
import type { Article } from '~/types'

const props = defineProps<{
  article: Article
  stats?: Array<{ label: string; value: string | number }>
}>()

const formattedDate = computed(() => {
  if (!props.article?.createdAt) return ''
  return formatDate(new Date(props.article.createdAt), 'MMM dd, yyyy')
})

const stats = computed(() => {
  return props.stats || [
    { label: 'Views', value: props.article?.viewCount || 0 },
    { label: 'Read Time', value: `${props.article?.readTime || 5} min` },
    { label: 'Category', value: props.article?.category?.name || 'General' },
  ]
})
</script>

<style scoped>
.text-11px { font-size: 11px; }
.text-12px { font-size: 12px; }
.text-15px { font-size: 15px; }
.text-20px { font-size: 20px; }
.pb-0.5 { padding-bottom: 2px; }
.pb-2.5 { padding-bottom: 10px; }
.mb-4 { margin-bottom: 16px; }
.mb-5 { margin-bottom: 20px; }
.mb-12 { margin-bottom: 48px; }
.mx-0 { margin-left: 0; margin-right: 0; }
.-mx-6 { margin-left: -24px; margin-right: -24px; }
.px-6 { padding-left: 24px; padding-right: 24px; }
.py-10 { padding-top: 40px; padding-bottom: 40px; }
.gap-12 { gap: 48px; }
</style>
