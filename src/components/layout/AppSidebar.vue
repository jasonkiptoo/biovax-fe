<template>
  <div class="hidden md:flex flex-col w-64 bg-blue-900 text-white">
    <!-- Logo -->
    <div class="p-6 border-b border-blue-800">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-blue-400 rounded-lg flex items-center justify-center">
          <span class="font-bold text-sm">VX</span>
        </div>
        <div>
          <h1 class="font-bold text-lg">Vaccine</h1>
          <p class="text-xs text-blue-300">Intelligence</p>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
      <router-link
        v-for="item in navigation"
        :key="item.route"
        :to="item.route"
        :class="navItemClass(item.route)"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span>{{ item.name }}</span>
      </router-link>
    </nav>

    <!-- Footer -->
    <div class="p-4 border-t border-blue-800 text-center">
      <p class="text-xs text-blue-300">© 2024 BioVax</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  HomeIcon,
  EyeIcon,
  ArrowTrendingUpIcon,
  MapIcon,
  BellIcon,
  Cog6ToothIcon,
} from '@heroicons/vue/24/outline'

const route = useRoute()

const navigation = [
  { name: 'Overview', icon: HomeIcon, route: '/' },
  { name: 'Vaccine Availability', icon: EyeIcon, route: '/availability' },
  { name: 'Update & Coverage', icon: ArrowTrendingUpIcon, route: '/coverage' },
  { name: 'Geographic View', icon: MapIcon, route: '/geographic' },
  { name: 'Alerts & Signals', icon: BellIcon, route: '/alerts' },
  { name: 'Settings', icon: Cog6ToothIcon, route: '/settings' },
]

const navItemClass = (itemRoute: string) => {
  const isActive = route.path === itemRoute
  return `
    flex items-center gap-3 px-4 py-2 rounded-lg
    transition-colors duration-200
    ${
      isActive
        ? 'bg-blue-700 text-white'
        : 'text-blue-100 hover:bg-blue-800 hover:text-white'
    }
  `
}
</script>
