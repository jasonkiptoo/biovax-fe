<template>
  <DashboardLayout>
    <div class="p-6 space-y-6 mx-auto">
      <!-- Status Messages -->
      <div v-if="dashboardError" class="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p class="text-red-800 text-sm">{{ dashboardError }}</p>
      </div>

      <!-- Loading State -->
      <div v-if="dashboardLoading" class="text-center py-12">
        <LoadingSpinner />
        <p class="text-gray-500 mt-4">Loading dashboard data...</p>
      </div>

      <!-- Dashboard Content -->
      <template v-else>
        <!-- Filters -->
        <!-- <DashboardFilters /> -->

        <!-- Metrics Row -->
        <div>
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h2>
          <DashboardMetrics :metrics="metrics" />
        </div>

        <!-- Charts Section -->
        <div>
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Analytics</h2>
          <DashboardCharts
            :uptake-chart-data="chartData['uptakeOverTime']"
            :demographics-chart-data="chartData['demographics']"
            :misinformation-data="misinformationData"
            :loading="dashboardLoading"
          />
        </div>

        <!-- Regional Map -->
        <div>
          <RegionalMap :regional-data="regionalData" />
        </div>

        <!-- Tables Section -->
        <div>
          <h2 class="text-xl font-semibold text-gray-900 mb-4">Data</h2>
          <DashboardTables
            :user-queries="userQueriesData"
            :vaccine-data="vaccineData"
            :loading="dashboardLoading"
          />
        </div>

        <!-- Alerts Section -->
        <div class="bg-white rounded-lg p-6 border border-gray-200">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Alerts & Signals</h3>
            <span
              v-if="alertsList.length > 0"
              class="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
            >
              {{ alertsList.length }}
            </span>
          </div>
          <AlertList
            :alerts="alertsList"
            :loading="alertsLoading"
            @dismiss="handleDismissAlert"
          />
        </div>
      </template>
    </div>
  </DashboardLayout>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import {
  useDashboard,
  useAlerts,
} from '@/composables'
import DashboardLayout from '@/components/layout/DashboardLayout.vue'
import DashboardMetrics from '@/components/dashboard/DashboardMetrics.vue'
import DashboardCharts from '@/components/dashboard/DashboardCharts.vue'
import DashboardTables from '@/components/dashboard/DashboardTables.vue'
import DashboardFilters from '@/components/filters/DashboardFilters.vue'
import RegionalMap from '@/components/maps/RegionalMap.vue'
import AlertList from '@/components/alerts/AlertList.vue'
import LoadingSpinner from '@/components/shared/LoadingSpinner.vue'

// Composables
const dashboard = useDashboard()
const alerts = useAlerts()

// State from composables
const dashboardLoading = computed(() => dashboard.loading.value)
const dashboardError = computed(() => dashboard.error.value)
const metrics = computed(() => dashboard.metrics.value)
const chartData = computed(() => dashboard.chartData.value)
const regionalData = computed(() => dashboard.regionalData.value)
const vaccineData = computed(() => dashboard.vaccineData.value)

const alertsList = computed(() => alerts.alerts.value)
const alertsLoading = computed(() => alerts.loading.value)

// Analytics data
const userQueriesData = computed(() => {
  // Sample data - replace with real data from service
  return [
    { query: 'Is the vaccine safe?', volume: 5200 },
    { query: 'Where can I get vaccinated?', volume: 3900 },
    { query: 'What are the side effects?', volume: 3100 },
    { query: 'Can pregnant women take the vaccine?', volume: 2600 },
    { query: 'Do I still need vaccine after infection?', volume: 2200 },
  ]
})

const misinformationData = computed(() => {
  return [
    { category: 'Vaccine causes infertility', percentage: 27 },
    { category: 'Microchip in vaccines', percentage: 21 },
    { category: 'DNA modification myth', percentage: 19 },
    { category: 'Natural immunity better', percentage: 17 },
    { category: 'Others', percentage: 16 },
  ]
})

// Lifecycle
onMounted(async () => {
  await dashboard.initialize()
  await alerts.fetchAlerts()
})

// Handlers
const handleDismissAlert = async (alertId: string) => {
  await alerts.dismissAlert(alertId)
}
</script>
