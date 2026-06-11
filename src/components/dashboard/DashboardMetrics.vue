<template>
  <div class="space-y-6">
    <!-- Metrics Row -->
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <MetricCard
        v-for="metric in metrics"
        :key="metric.title"
        :title="metric.title"
        :value="metric.value"
        :trend="metric.trend"
        :trend-label="metric.trendLabel"
        :last-updated="metric.lastUpdated"
        :color="metric.color"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Metric } from '@/types'
import MetricCard from '@/components/cards/MetricCard.vue'

interface Props {
  metrics: Metric[]
}

defineProps<Props>()
</script>
