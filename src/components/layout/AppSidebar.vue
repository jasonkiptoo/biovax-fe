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
    <nav class="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
      <template v-for="item in dashboardNavigation" :key="item.id">
        <!-- Main Item -->
        <div>
          <div
            @click="toggleItem(item.id)"
            :class="[
              'flex items-center justify-between px-4 py-2 rounded-lg cursor-pointer transition-colors duration-200',
              isItemActive(item.route)
                ? 'bg-transparent-700 text-white'
                : 'text-blue-100 hover:bg-blue-800'
            ]"
          >
            <router-link
              :to="item.route"
              class="flex items-center gap-3 flex-1"
            >
              <component :is="getIcon(item.icon)" class="w-5 h-5" />
              <span class="">{{ item.name }}</span>
            </router-link>
            <!-- Expand/Collapse Arrow -->
            <component
              v-if="item.children && item.children.length > 0"
              :is="getIcon('ChevronDownIcon')"
              :class="[
                'w-4 h-4 transition-transform duration-200',
                expandedItems.has(item.id) ? 'transform rotate-180' : ''
              ]"
            />
          </div>

          <!-- Sub-items -->
          <transition-group v-if="item.children && item.children.length > 0">
            <router-link
              v-show="expandedItems.has(item.id)"
              v-for="child in item.children"
              :key="`${item.id}-${child.id}`"
              :to="child.route"
              :class="[
                'flex items-center gap-3 px-4 py-2 ml-4 rounded-lg transition-colors duration-200',
                'text-sm',
                isItemActive(child.route)
                  ? 'bg-blue-700 text-white'
                  : 'text-blue-100 hover:bg-blue-800'
              ]"
            >
              <component :is="getIcon(child.icon)" class="w-4 h-4" />
              <span>{{ child.name }}</span>
            </router-link>
          </transition-group>
        </div>
      </template>
    </nav>

    <!-- Footer -->
    <div class="p-4 border-t border-blue-800 text-center">
      <p class="text-xs text-blue-300">© 2024 BioVax</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import * as HeroIcons from '@heroicons/vue/24/outline'
import { dashboardConfig, type NavItem } from '../../config/dashboardConfig'

const route = useRoute()
const expandedItems = ref<Set<string>>(new Set())
const dashboardNavigation = ref<NavItem[]>(dashboardConfig)

// Map icon names to actual icon components
const iconMap: Record<string, any> = {
  HomeIcon: HeroIcons.HomeIcon,
  UserGroupIcon: HeroIcons.UserGroupIcon,
  ChatBubbleLeftIcon: HeroIcons.ChatBubbleLeftIcon,
  PhoneIcon: HeroIcons.PhoneIcon,
  EnvelopeIcon: HeroIcons.EnvelopeIcon,
  BookOpenIcon: HeroIcons.BookOpenIcon,
  DocumentIcon: HeroIcons.DocumentIcon,
  ClipboardDocumentCheckIcon: HeroIcons.ClipboardDocumentCheckIcon,
  LanguageIcon: HeroIcons.LanguageIcon,
  SparklesIcon: HeroIcons.SparklesIcon,
  FunnelIcon: HeroIcons.FunnelIcon,
  ExclamationTriangleIcon: HeroIcons.ExclamationTriangleIcon,
  ShieldCheckIcon: HeroIcons.ShieldCheckIcon,
  HeartIcon: HeroIcons.HeartIcon,
  ChartBarIcon: HeroIcons.ChartBarIcon,
  MapPinIcon: HeroIcons.MapPinIcon,
  // TrendingUpIcon: HeroIcons.TrendingUpIcon,
  Cog6ToothIcon: HeroIcons.Cog6ToothIcon,
  UserIcon: HeroIcons.UserIcon,
  BellIcon: HeroIcons.BellIcon,
  ExclamationCircleIcon: HeroIcons.ExclamationCircleIcon,
  LinkIcon: HeroIcons.LinkIcon,
  CommandLineIcon: HeroIcons.CommandLineIcon,
  ArrowPathIcon: HeroIcons.ArrowPathIcon,
  PaperClipIcon: HeroIcons.PaperClipIcon,
  LockClosedIcon: HeroIcons.LockClosedIcon,
  UsersIcon: HeroIcons.UsersIcon,
  IdentificationIcon: HeroIcons.IdentificationIcon,
  DocumentTextIcon: HeroIcons.DocumentTextIcon,
  ChevronDownIcon: HeroIcons.ChevronDownIcon,
}

const getIcon = (iconName: string) => {
  return iconMap[iconName] || HeroIcons.HomeIcon
}

const toggleItem = (itemId: string) => {
  if (expandedItems.value.has(itemId)) {
    expandedItems.value.delete(itemId)
  } else {
    expandedItems.value.add(itemId)
  }
}

const isItemActive = (itemRoute: string) => {
  return route.path === itemRoute || route.path.startsWith(itemRoute + '/')
}

// Auto-expand parent items when their children are active
onMounted(() => {
  dashboardNavigation.value.forEach((item) => {
    if (item.children && item.children.length > 0) {
      const hasActiveChild = item.children.some((child) =>
        isItemActive(child.route)
      )
      if (hasActiveChild || isItemActive(item.route)) {
        expandedItems.value.add(item.id)
      }
    }
  })
})
</script>
