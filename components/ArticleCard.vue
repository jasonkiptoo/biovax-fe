<template>
  <div class="bg-white rounded-none border-t-4 border-rust overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
    <div class="w-full aspect-video bg-gradient-to-br rounded-none mb-0 overflow-hidden relative">
      <div :style="{ background: getGradient }" class="w-full h-full" />
      <img
        v-if="article.image"
        :src="article.image"
        :alt="article.title"
        class="w-full h-full object-cover absolute inset-0 z-10"
      />
      <span class="absolute top-2 left-2 bg-rust text-white font-condensed text-10px font-bold tracking-tighter uppercase px-2 py-1 z-20">
        {{ article.category?.name }}
      </span>
    </div>
    <div class="p-4">
      <h3 class="font-display text-base font-bold leading-snug mb-2.5 cursor-pointer hover:text-rust transition-colors text-ink">
        <NuxtLink :to="`/article/${article.slug}`">
          {{ article.title }}
        </NuxtLink>
      </h3>
      <p class="text-sm leading-relaxed text-muted mb-3 line-clamp-2">
        {{ article.excerpt }}
      </p>
      <NuxtLink
        :to="`/article/${article.slug}`"
        class="font-condensed text-11px font-bold tracking-tighter uppercase text-rust hover:text-rust-dark transition-colors inline-flex items-center gap-1.5"
      >
        Read Full Story
        <span>→</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Article } from '~/types'

const props = defineProps<{
  article: Article
  gradientIndex?: number
}>()

const gradients = [
  'linear-gradient(135deg, #cc1a1a22 0%, #a0121222 100%)',
  'linear-gradient(135deg, #cc1a1a22 0%, #a0121222 100%)',
  'linear-gradient(135deg, #cc1a1a22 0%, #a0121222 100%)',
]

const getGradient = computed(() => {
  const index = props.gradientIndex || 0
  return gradients[index % gradients.length]
})
</script>

<style scoped>
.text-10px { font-size: 10px; }
.text-11px { font-size: 11px; }
.text-12px { font-size: 12px; }
.text-14px { font-size: 14px; }
.text-19px { font-size: 19px; }
.mb-2.5 { margin-bottom: 10px; }
.mb-3.5 { margin-bottom: 14px; }
.py-0.75 { padding: 3px 8px; }
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
