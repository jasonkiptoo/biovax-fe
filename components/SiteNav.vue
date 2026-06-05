<template>
  <nav class="bg-rust flex justify-center gap-0 overflow-x-auto">
    <NuxtLink
      v-for="item in navItems"
      :key="item.path"
      :to="item.path"
      class="font-condensed text-11px sm:text-12px font-bold tracking-wider uppercase text-paper px-3 sm:px-5 py-3 border-r border-white border-opacity-15 last:border-r-0 first:border-l border-white border-opacity-15 transition-colors hover:bg-rust-dark hover:text-paper whitespace-nowrap"
      :class="{ 'bg-rust-dark text-paper': isActive(item.path) }"
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Politics', path: '/category/politics' },
  { label: 'Health', path: '/category/health' },
  { label: 'County Budget', path: '/category/budget' },
  { label: 'Business', path: '/category/business' },
  { label: 'Education', path: '/category/education' },
  { label: 'Community', path: '/category/community' },
  { label: 'Opinion', path: '/opinion' },
  { label: 'About', path: '/about' },
]

const isActive = (path: string) => route.path === path
</script>
