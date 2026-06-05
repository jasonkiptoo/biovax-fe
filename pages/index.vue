<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
    <!-- Hero Article -->
    <HeroArticle v-if="heroArticle" :article="heroArticle" :sidebar-stories="sidebarArticles" />

    <!-- Latest Stories Section -->
    <div class="mb-10 sm:mb-12 lg:mb-16">
      <div class="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <h2 class="font-condensed text-12px sm:text-13px font-bold tracking-wider uppercase text-ink whitespace-nowrap">
          Latest Stories
        </h2>
        <div class="flex-1 h-px bg-rule" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 sm:mb-12">
        <ArticleCard
          v-for="(article, index) in latestArticles"
          :key="article.id"
          :article="article"
          :gradient-index="index"
        />
      </div>
    </div>

    <!-- Featured Article -->
    <FeaturedArticle
      v-if="featuredArticle"
      :article="featuredArticle"
      :stats="[
        { label: 'Views', value: featuredArticle.viewCount },
        { label: 'Read Time', value: `${featuredArticle.readTime} min` },
        { label: 'Category', value: featuredArticle.category?.name }
      ]"
    />

    <!-- Newsletter Section -->
    <section class="bg-forest text-paper py-8 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-16 text-center relative overflow-hidden rounded-lg">
      <div
        class="absolute inset-0"
        :style="{
          backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(230, 57, 70, 0.1) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(193, 18, 31, 0.08) 0%, transparent 60%)',
        }"
      />
      <div class="relative z-10 max-w-md mx-auto">
        <h3 class="font-display text-2xl sm:text-3xl font-black mb-2">
          Stay Updated
        </h3>
        <p class="text-sm sm:text-base text-white text-opacity-80 mb-6">
          Get the latest news from Baringo County delivered to your inbox
        </p>
        <form class="flex flex-col sm:flex-row gap-2 sm:gap-0" @submit.prevent="handleNewsletterSubmit">
          <input
            v-model="emailInput"
            type="email"
            placeholder="Enter your email"
            class="flex-1 px-4 py-3 bg-white bg-opacity-15 border border-white border-opacity-30 text-paper font-serif text-sm outline-none placeholder-white placeholder-opacity-60 rounded-l-none sm:rounded-l-lg rounded-lg sm:rounded-r-none"
            required
          />
          <button
            type="submit"
            class="px-6 py-3 bg-rust text-paper font-condensed text-12px font-bold tracking-wider uppercase hover:bg-rust-dark transition-colors rounded-r-lg sm:rounded-l-none rounded-lg sm:rounded-r-lg"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>

    <!-- Section: Opinion -->
    <div v-if="opinionArticles.length > 0" class="mb-10 sm:mb-12">
      <div class="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <h2 class="font-condensed text-12px sm:text-13px font-bold tracking-wider uppercase text-ink whitespace-nowrap">
          Opinion & Analysis
        </h2>
        <div class="flex-1 h-px bg-rule" />
      </div>

      <div class="bg-paper-dark border-t-4 border-rust border-b border-rule py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 rounded-lg">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div v-for="opinion in opinionArticles.slice(0, 2)" :key="opinion.id" class="flex gap-4">
            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-rust flex-shrink-0 flex items-center justify-center font-display text-xl sm:text-2xl font-bold text-paper">
              {{ opinion.author?.name.charAt(0).toUpperCase() }}
            </div>
            <div>
              <h3 class="font-display text-base sm:text-lg font-bold italic leading-tight mb-2 cursor-pointer hover:text-rust transition-colors text-text-primary">
                {{ opinion.title }}
              </h3>
              <p class="font-condensed text-10px sm:text-11px tracking-wider uppercase text-muted">
                {{ opinion.author?.name }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useArticleStore } from '~/stores/article'
import type { Article, OpinionPost } from '~/types'

const articleStore = useArticleStore()
const emailInput = ref('')
const opinionArticles = ref<OpinionPost[]>([])

onMounted(async () => {
  await articleStore.fetchArticles(1)
})

const heroArticle = computed(() => {
  return articleStore.getArticles[0] || null
})

const latestArticles = computed(() => {
  return articleStore.getArticles.slice(0, 3)
})

const sidebarArticles = computed(() => {
  return articleStore.getArticles.slice(1, 4)
})

const featuredArticle = computed(() => {
  const featured = articleStore.getFeaturedArticles
  return featured[0] || articleStore.getArticles[1] || null
})

const handleNewsletterSubmit = () => {
  console.log('Newsletter subscription:', emailInput.value)
  // TODO: Implement actual newsletter subscription
  emailInput.value = ''
  alert('Thanks for subscribing!')
}
</script>

<style scoped>
.text-11px { font-size: 11px; }
.text-13px { font-size: 13px; }
.text-14px { font-size: 14px; }
.text-16px { font-size: 16px; }
.text-22px { font-size: 22px; }
.text-28px { font-size: 28px; }
.mb-7 { margin-bottom: 28px; }
.mb-12 { margin-bottom: 48px; }
.mb-6 { margin-bottom: 24px; }
.mb-2 { margin-bottom: 8px; }
.mb-1.5 { margin-bottom: 6px; }
.py-7 { padding-top: 28px; padding-bottom: 28px; }
.py-10 { padding-top: 40px; padding-bottom: 40px; }
.px-8 { padding-left: 32px; padding-right: 32px; }
.gap-8 { gap: 32px; }
</style>
