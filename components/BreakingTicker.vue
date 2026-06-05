<template>
  <div class="bg-rust text-paper py-2.5 overflow-hidden flex items-center">
    <span class="bg-rust-dark text-paper font-condensed text-10px sm:text-11px font-black tracking-wider uppercase py-1 px-3 sm:px-4 whitespace-nowrap flex-shrink-0">
      🔴 BREAKING
    </span>
    <div class="font-condensed text-xs sm:text-sm font-semibold text-paper whitespace-nowrap animate-ticker pl-4 sm:pl-6 flex-1 overflow-hidden">
      <div class="inline-block">
        <span v-for="(item, index) in [...breakingNews, ...breakingNews]" :key="index" class="mx-3 sm:mx-4">
          {{ item.title }}
          <span class="mx-2">•</span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { BreakingNews } from '~/types'

const breakingNews = ref<BreakingNews[]>([])

onMounted(async () => {
  try {
    const response = await $fetch('/api/breaking-news')
    if (response.data) {
      breakingNews.value = response.data
    }
  } catch (err) {
    console.error('Failed to fetch breaking news:', err)
    // Fallback to sample data
    breakingNews.value = [
      { title: 'Kamket spotted with Makilap raising 2027 realignment questions', active: true } as BreakingNews,
      { title: 'Dr. Cheptinga proposes KSh 3.2B health budget overhaul for Baringo', active: true } as BreakingNews,
      { title: 'Hillary Ngetich enters Mogotio parliamentary race', active: true } as BreakingNews,
    ]
  }
})
</script>

<style scoped>
.text-11px {
  font-size: 11px;
}

.text-13px {
  font-size: 13px;
}

@keyframes ticker {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.animate-ticker {
  animation: ticker 30s linear infinite;
}
</style>
