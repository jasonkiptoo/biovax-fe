<template>
  <div class="space-y-6">
    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Uptake Over Time -->
      <div v-if="uptakeChartData" class="lg:col-span-2">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Uptake Over Time</h3>
        <BaseLineChart :data="uptakeChartData" :loading="loading" />
      </div>

      <!-- Demographics -->
      <div v-if="demographicsChartData">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Uptake by Demographics</h3>
        <BaseBarChart :data="demographicsChartData" :loading="loading" />
      </div>

      <!-- Misinformation -->
      <div v-if="misinformationData">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Misinformation Watch</h3>
        <BaseDonutChart
          :labels="misinformationLabels"
          :series="misinformationSeries"
          :loading="loading"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ChartData } from '@/types'
import BaseLineChart from '@/components/charts/BaseLineChart.vue'
import BaseBarChart from '@/components/charts/BaseBarChart.vue'
import BaseDonutChart from '@/components/charts/BaseDonutChart.vue'

interface Props {
  uptakeChartData?: ChartData
  demographicsChartData?: ChartData
  misinformationData?: Array<{ category: string; percentage: number }>
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const misinformationLabels = computed(
  () => props.misinformationData?.map((d) => d.category) || []
)

const misinformationSeries = computed(
  () => props.misinformationData?.map((d) => d.percentage) || []
)
</script>
