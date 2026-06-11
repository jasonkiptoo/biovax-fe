<template>
  <div class="bg-white rounded-lg p-6 border border-gray-200">
    <h3 class="text-lg font-semibold text-gray-900 mb-6">Vaccine Availability by Region</h3>

    <!-- Simple Map Representation -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div
        v-for="region in regionalData"
        :key="region.region"
        :style="{ backgroundColor: getRegionColor(region.availability) }"
        class="p-4 rounded-lg text-white cursor-pointer hover:shadow-lg transition-shadow"
      >
        <p class="text-sm font-medium">{{ region.region }}</p>
        <p class="text-2xl font-bold">{{ region.availability }}%</p>
        <p class="text-xs mt-1">{{ getTrendLabel(region.trend) }}</p>
      </div>
    </div>

    <!-- Map Legend -->
    <div class="mt-6 flex items-center justify-center gap-4 text-xs">
      <div class="flex items-center gap-2">
        <div class="w-4 h-4 rounded bg-green-500"></div>
        <span>81-100%</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-4 h-4 rounded bg-blue-500"></div>
        <span>61-80%</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-4 h-4 rounded bg-yellow-500"></div>
        <span>41-60%</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-4 h-4 rounded bg-red-500"></div>
        <span>0-40%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { RegionalData } from '@/types'

interface Props {
  regionalData: RegionalData[]
}

defineProps<Props>()

const getRegionColor = (availability: number): string => {
  if (availability >= 81) return '#10B981' // green
  if (availability >= 61) return '#3B82F6' // blue
  if (availability >= 41) return '#F59E0B' // yellow
  return '#EF4444' // red
}

const getTrendLabel = (trend: number): string => {
  if (trend > 0) return `↑ ${trend}%`
  if (trend < 0) return `↓ ${Math.abs(trend)}%`
  return '→ Stable'
}
</script>
