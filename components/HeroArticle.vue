<template>
  <section class="py-6 sm:py-8 lg:py-10 mb-8 sm:mb-10">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      <!-- Main Story -->
      <div class="lg:col-span-2 bg-white">
        <div class="p-6">
          <span class="inline-block font-condensed text-10px font-bold tracking-wider uppercase text-rust pb-0.5 mb-3 sm:mb-4">
            {{ article?.category?.name }}
          </span>
          <h2 class="font-display text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tighter mb-3 sm:mb-4 cursor-pointer hover:text-rust transition-colors text-ink">
            {{ article?.title }}
          </h2>
          <p class="text-base sm:text-lg leading-relaxed text-muted mb-4 sm:mb-5">
            {{ article?.excerpt }}
          </p>
          <div class="flex flex-wrap items-center gap-2 sm:gap-3 font-condensed text-10px tracking-wider uppercase text-muted pb-4 sm:pb-5 border-b border-border mb-4 sm:mb-5">
            <span>By <strong class="text-rust">{{ article?.author?.name }}</strong></span>
            <span class="text-border">·</span>
            <span>{{ formattedDate }}</span>
            <span class="text-border">·</span>
            <span>{{ article?.readTime }} min read</span>
          </div>
        </div>
        <div class="w-full aspect-video bg-gradient-to-br rounded-none overflow-hidden flex items-end mb-0">
          <img
            v-if="article?.image"
            :src="article.image"
            :alt="article.title"
            class="w-full h-full object-cover absolute inset-0 z-10"
          />
          <div v-if="article?.imageCaption" class="bg-black bg-opacity-60 text-white text-11px italic px-3 py-2 w-full relative z-20">
            {{ article.imageCaption }}
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="lg:col-span-1 bg-white p-6 h-fit">
        <div class="font-condensed text-11px font-bold tracking-wider uppercase text-ink border-b-2 border-rust pb-2.5 mb-4">
          MOST POPULAR
        </div>
        <div class="flex flex-col gap-0">
          <div v-for="(story, idx) in sidebarStories" :key="story.id" class="pb-3.5 border-b border-border last:border-b-0 flex gap-3">
            <div class="font-display text-lg font-black text-rust flex-shrink-0">{{ idx + 1 }}</div>
            <div class="flex-1 min-w-0">
              <h3 class="font-display text-sm font-bold leading-snug mb-1.5 cursor-pointer hover:text-rust transition-colors text-ink">
                {{ story.title }}
              </h3>
              <p class="font-condensed text-10px tracking-wider uppercase text-rust">
                {{ story.category?.name }}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatDate } from 'date-fns'
import type { Article } from '~/types'

const props = defineProps<{
  article: Article
  sidebarStories?: Article[]
}>()

const formattedDate = computed(() => {
  if (!props.article?.createdAt) return ''
  return formatDate(new Date(props.article.createdAt), 'MMM dd, yyyy')
})
</script>

<style scoped>
.text-11px { font-size: 11px; }
.text-10px { font-size: 10px; }
.text-12px { font-size: 12px; }
.text-13px { font-size: 13px; }
.text-17px { font-size: 17px; }
.pb-0.5 { padding-bottom: 2px; }
.mb-4.5 { margin-bottom: 18px; }
.pb-4.5 { padding-bottom: 18px; }
.mb-4.5 { margin-bottom: 18px; }
</style>
