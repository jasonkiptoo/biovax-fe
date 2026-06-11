<template>
  <div :class="cardClass">
    <!-- Header -->
    <div class="flex items-start justify-between mb-2">
      <div class="flex items-center gap-3">
        <div :class="iconClass">
          <component :is="IconComponent" class="w-6 h-6" />
        </div>
        <h3 class="text-sm font-medium text-gray-600">{{ title }}</h3>
      </div>
      <div :class="trendClass">
        <span class="text-xs font-semibold">{{ trendLabel }}</span>
      </div>
    </div>

    <!-- Value -->
    <div class="mb-4">
      <p class="text-3xl font-bold text-gray-900">{{ value }}</p>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between pt-3 border-t border-gray-200">
      <span class="text-xs text-gray-500">{{ lastUpdated }}</span>
      <span :class="trendArrowClass">{{ trendArrow }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  ArrowUpIcon,
  ArrowDownIcon,
  BeakerIcon,
  UsersIcon,
  ChartBarIcon,
  BellIcon,
  QuestionMarkCircleIcon,
} from '@heroicons/vue/24/outline'

interface Props {
  title: string
  value: string | number
  trend: number
  trendLabel: string
  lastUpdated: string
  color?: 'primary' | 'success' | 'warning' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
})

// Icon mapping
const iconMap = {
  vials: BeakerIcon,
  users: UsersIcon,
  'trending-up': ChartBarIcon,
  'alert-circle': BellIcon,
  'help-circle': QuestionMarkCircleIcon,
}

// Colors
const colorMap = {
  primary: {
    bg: 'bg-blue-50',
    icon: 'bg-blue-100 text-blue-600',
    trend: 'bg-green-100 text-green-700',
    trendArrow: 'text-green-600',
  },
  success: {
    bg: 'bg-green-50',
    icon: 'bg-green-100 text-green-600',
    trend: 'bg-green-100 text-green-700',
    trendArrow: 'text-green-600',
  },
  warning: {
    bg: 'bg-yellow-50',
    icon: 'bg-yellow-100 text-yellow-600',
    trend: 'bg-yellow-100 text-yellow-700',
    trendArrow: 'text-yellow-600',
  },
  danger: {
    bg: 'bg-red-50',
    icon: 'bg-red-100 text-red-600',
    trend: 'bg-red-100 text-red-700',
    trendArrow: 'text-red-600',
  },
}

const IconComponent = computed(() => iconMap['vials'])
const colors = computed(() => colorMap[props.color])

const cardClass = computed(() => `
  ${colors.value.bg}
  rounded-lg p-6 border border-gray-200
`)

const iconClass = computed(
  () => `
  w-12 h-12 rounded-lg flex items-center justify-center
  ${colors.value.icon}
`
)

const trendClass = computed(
  () => `
  px-3 py-1 rounded-full text-xs font-semibold
  ${colors.value.trend}
`
)

const trendArrow = computed(() => (props.trend > 0 ? '↑' : props.trend < 0 ? '↓' : '→'))

const trendArrowClass = computed(
  () => `
  text-lg font-bold
  ${colors.value.trendArrow}
`
)
</script>
