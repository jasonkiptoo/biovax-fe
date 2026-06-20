<!-- 
  Example Component: DashboardExample.vue
  
  Shows best practices for using the new API integration:
  - Use stores for state management
  - Handle loading/error states
  - Use TypeScript types
  - No direct axios calls
  - Proper error handling
-->

<template>
  <div class="dashboard-container">
    <!-- Header -->
    <div class="header">
      <h1>Dashboard</h1>
      <button @click="refreshData" :disabled="dashboard.isLoading">
        {{ dashboard.isLoading ? 'Refreshing...' : 'Refresh' }}
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="dashboard.isLoading" class="loading">
      <div class="spinner"></div>
      <p>Loading dashboard data...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="dashboard.errorMessage" class="error">
      <p>{{ dashboard.errorMessage }}</p>
      <button @click="refreshData">Retry</button>
    </div>

    <!-- Content -->
    <div v-else class="content">
      <!-- Metrics Section -->
      <section class="metrics">
        <h2>Metrics</h2>
        <div class="metrics-grid">
          <div v-for="metric in dashboard.getDashboardMetrics" :key="metric.id" class="metric-card">
            <h3>{{ metric.title }}</h3>
            <p class="value">{{ metric.value }}</p>
            <p v-if="metric.trend" class="trend" :class="{ positive: metric.trend > 0 }">
              {{ metric.trend > 0 ? '+' : '' }}{{ metric.trend }}% {{ metric.trendLabel }}
            </p>
          </div>
        </div>
      </section>

      <!-- Charts Section -->
      <section class="charts">
        <h2>Charts</h2>
        <div class="charts-grid">
          <!-- You can render charts here using the data from dashboard.getDashboardCharts -->
          <div v-if="dashboard.getDashboardCharts" class="chart">
            <p>Chart component would go here</p>
          </div>
        </div>
      </section>

      <!-- Alerts Section -->
      <section class="alerts">
        <h2>Recent Alerts</h2>
        <div class="alerts-container">
          <div
            v-for="alert in alerts.getAllAlerts.slice(0, 5)"
            :key="alert.id"
            class="alert-item"
            :class="alert.severity"
          >
            <div class="alert-header">
              <h4>{{ alert.title }}</h4>
              <span class="severity-badge">{{ alert.severity }}</span>
            </div>
            <p>{{ alert.message }}</p>
            <div class="alert-actions">
              <button @click="dismissAlert(alert.id)">Dismiss</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useDashboardStore, useAlertsStore } from '@/stores'
import type { Metric } from '@/types/api'

// Initialize stores
const dashboard = useDashboardStore()
const alerts = useAlertsStore()

// Local state
const refreshing = ref(false)

/**
 * Load dashboard data on component mount
 */
onMounted(async () => {
  await loadDashboardData()
})

/**
 * Load all dashboard data
 */
const loadDashboardData = async () => {
  try {
    // Fetch all dashboard data in parallel
    // The store handles loading/error states
    await Promise.all([
      dashboard.fetchAllDashboardData(),
      alerts.fetchAlerts({ limit: 5 }),
    ])
  } catch (error) {
    // Error is already handled by stores
    // Store.errorMessage will be displayed
    console.error('Failed to load dashboard:', error)
  }
}

/**
 * Refresh dashboard data
 */
const refreshData = async () => {
  if (dashboard.isLoading) return

  try {
    await loadDashboardData()
  } catch (error) {
    console.error('Refresh failed:', error)
  }
}

/**
 * Dismiss an alert
 * @param alertId - Alert ID
 */
const dismissAlert = async (alertId: string) => {
  try {
    await alerts.dismissAlert(alertId)
    // Alert is removed from store automatically
  } catch (error) {
    console.error('Failed to dismiss alert:', error)
    // Show error to user
  }
}
</script>

<style scoped>
.dashboard-container {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 2rem;
  font-weight: 700;
}

.header button {
  padding: 0.5rem 1rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.header button:hover:not(:disabled) {
  background-color: #2563eb;
}

.header button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loading,
.error {
  text-align: center;
  padding: 2rem;
  background-color: #f3f4f6;
  border-radius: 0.5rem;
}

.spinner {
  width: 3rem;
  height: 3rem;
  border: 3px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  margin: 0 auto 1rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error {
  background-color: #fee2e2;
  color: #991b1b;
}

.error button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #dc2626;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
}

section {
  margin-bottom: 2rem;
}

section h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.metric-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s;
}

.metric-card:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.metric-card h3 {
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.metric-card .value {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.metric-card .trend {
  font-size: 0.875rem;
  color: #10b981;
}

.metric-card .trend.positive {
  color: #10b981;
}

.metric-card .trend.negative {
  color: #ef4444;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.chart {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.alerts-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.alert-item {
  background: white;
  border-left: 4px solid #3b82f6;
  border-radius: 0.375rem;
  padding: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.alert-item.high {
  border-left-color: #ef4444;
  background-color: #fef2f2;
}

.alert-item.medium {
  border-left-color: #f59e0b;
  background-color: #fffbf0;
}

.alert-item.low {
  border-left-color: #10b981;
  background-color: #f0fdf4;
}

.alert-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.alert-header h4 {
  font-weight: 600;
  color: #1f2937;
}

.severity-badge {
  padding: 0.25rem 0.75rem;
  background-color: #e5e7eb;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  color: #6b7280;
}

.alert-item.high .severity-badge {
  background-color: #fee2e2;
  color: #991b1b;
}

.alert-item.medium .severity-badge {
  background-color: #fef3c7;
  color: #92400e;
}

.alert-item.low .severity-badge {
  background-color: #dcfce7;
  color: #166534;
}

.alert-item p {
  color: #4b5563;
  margin-bottom: 0.75rem;
}

.alert-actions {
  display: flex;
  gap: 0.5rem;
}

.alert-actions button {
  padding: 0.375rem 0.75rem;
  background-color: transparent;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.alert-actions button:hover {
  background-color: #f3f4f6;
  border-color: #9ca3af;
}

@media (max-width: 768px) {
  .dashboard-container {
    padding: 1rem;
  }

  .header {
    flex-direction: column;
    gap: 1rem;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .charts-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<!--
  KEY TAKEAWAYS:

  1. Store imports: Import stores at top
     import { useDashboardStore, useAlertsStore } from '@/stores'

  2. No axios calls: Never call axios directly
     ❌ await axiosInstance.get('/dashboard/metrics')
     ✅ await dashboard.fetchAllDashboardData()

  3. State from store: Access all data through stores
     ✓ dashboard.getDashboardMetrics (getter)
     ✓ dashboard.isLoading (getter)
     ✓ dashboard.errorMessage (getter)

  4. Actions on store: Call store actions to load data
     await dashboard.fetchAllDashboardData()
     await alerts.dismissAlert(id)

  5. Error handling: Stores handle all errors
     Errors are automatically stored in errorMessage
     Display it in the template

  6. Loading states: Always show loading/error/content
     <div v-if="store.isLoading">Loading...</div>
     <div v-else-if="store.errorMessage">Error...</div>
     <div v-else>Content...</div>

  7. TypeScript: Use types from @/types/api
     import type { Metric } from '@/types/api'

  8. Parallel loading: Load multiple things at once
     await Promise.all([...])
-->
