<template>
  <div :class="sidebarWrapperClasses">
    <!-- Logo -->
    <div class="px-6 py-5 border-b border-slate-800">
      <div class="flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500 text-sm font-bold text-white shadow-lg shadow-sky-500/20">
          VX
        </div>
        <div>
          <h1 class="text-lg font-semibold">BioVax</h1>
          <p class="text-xs text-slate-400">Health Intelligence</p>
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
              navItemBaseClasses,
              isItemActive(item.route) ? navItemActiveClasses : navItemInactiveClasses,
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
                isItemActive(child.route) ? navChildActiveClasses : navChildInactiveClasses,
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
    <div :class="['border-t px-5 py-4', themeStore.isDark ? 'border-slate-800' : 'border-slate-200']">
      <div :class="footerCardClasses">
        <p class="font-semibold">{{ userName }}</p>
        <p class="mt-1 text-xs" :class="themeStore.isDark ? 'text-slate-500' : 'text-slate-500'">Administrator</p>
      </div>
      <div class="flex items-center justify-between gap-3">
        <button
          type="button"
          @click="toggleTheme"
          :class="themeButtonClasses"
        >
          <component :is="themeIcon" class="h-4 w-4" />
          <span>{{ themeLabel }}</span>
        </button>
        <button
          type="button"
          @click="handleLogout"
          :class="logoutButtonClasses"
        >
          <component :is="getIcon('ArrowLeftOnRectangleIcon')" class="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as HeroIcons from '@heroicons/vue/24/outline'
import { dashboardConfig, type NavItem } from '../../config/dashboardConfig'
import { useAuthStore, useThemeStore } from '@/stores'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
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
  MoonIcon: HeroIcons.MoonIcon,
  SunIcon: HeroIcons.SunIcon,
  ArrowLeftOnRectangleIcon: HeroIcons.ArrowLeftOnRectangleIcon,
}

const getIcon = (iconName: string) => {
  return iconMap[iconName] || HeroIcons.HomeIcon
}

const themeLabel = computed(() => themeStore.themeLabel)
const themeIcon = computed(() => (themeStore.isDark ? HeroIcons.SunIcon : HeroIcons.MoonIcon))
const userName = computed(() => {
  const user = authStore.currentUser || getStoredUser()
  if (!user || (!user.firstName && !user.lastName)) {
    return 'Guest User'
  }
  return `${user.firstName ?? 'First'} ${user.lastName ?? 'Last'}`
})

const sidebarWrapperClasses = computed(() => [
  'hidden md:flex flex-col w-64 border-r',
  themeStore.isDark
    ? 'bg-slate-900 text-slate-100 border-slate-800'
    : 'bg-white text-slate-900 border-slate-200'
])

const navItemBaseClasses = 'flex items-center justify-between px-4 py-2 rounded-lg cursor-pointer transition-colors duration-200'
const navItemActiveClasses = computed(() => themeStore.isDark ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900')
const navItemInactiveClasses = computed(() => themeStore.isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100')
const navChildActiveClasses = computed(() => themeStore.isDark ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-900')
const navChildInactiveClasses = computed(() => themeStore.isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100')

const footerCardClasses = computed(() => [
  'mb-4 rounded-2xl p-4 text-sm shadow-inner',
  themeStore.isDark
    ? 'bg-slate-950/80 text-slate-300 shadow-slate-950/20'
    : 'bg-slate-50 text-slate-900 shadow-slate-200/50'
])

const themeButtonClasses = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-sm transition',
  themeStore.isDark
    ? 'border-slate-700 bg-slate-950 text-slate-200 hover:border-slate-600 hover:bg-slate-800'
    : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50'
])

const logoutButtonClasses = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold transition',
  'bg-rose-500 text-white hover:bg-rose-600'
])

const getStoredUser = () => {
  try {
    const item = localStorage.getItem('biovax_user')
    return item ? JSON.parse(item) : null
  } catch {
    return null
  }
}

const toggleTheme = () => {
  themeStore.toggleTheme()
}

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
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
