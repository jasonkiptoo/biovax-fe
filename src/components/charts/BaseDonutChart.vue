<template>
  <div class="bg-white rounded-lg p-6 border border-gray-200">
    <div v-if="loading" class="flex items-center justify-center h-80">
      <LoadingSpinner />
    </div>
    <VueApexCharts
      v-else
      :options="chartOptions"
      :series="chartSeries"
      type="donut"
      height="380"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { useCharts } from '@/composables'
import LoadingSpinner from '@/components/shared/LoadingSpinner.vue'

interface Props {
  labels: string[]
  series: number[]
  title?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: undefined,
  loading: false,
})

const { getDonutChartConfig } = useCharts()

const chartOptions = computed(() => ({
  ...getDonutChartConfig(props.labels, props.series),
  labels: props.labels,
}))

const chartSeries = computed(() => props.series)
</script>
