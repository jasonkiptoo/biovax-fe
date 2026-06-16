<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-gray-900">Executive Overview</h1>
          <p class="text-gray-600 mt-2">National vaccine intelligence and key insights</p>
        </div>

        <!-- Top KPI Row -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div v-for="kpi in topKPIs" :key="kpi.id" class="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p class="text-sm text-gray-600 mb-1">{{ kpi.label }}</p>
            <p class="text-2xl font-bold text-emerald-600">{{ kpi.value }}</p>
          </div>
        </div>

        <!-- National Health Status + AI Insights -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">National Immunization Status</h2>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">Coverage</span>
                  <span class="text-sm font-semibold text-emerald-600">85%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-emerald-500 h-2 rounded-full" style="width: 85%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">Target</span>
                  <span class="text-sm font-semibold text-blue-600">90%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-blue-500 h-2 rounded-full" style="width: 90%"></div>
                </div>
              </div>
              <div class="pt-2 border-t border-gray-200">
                <div class="flex justify-between">
                  <span class="text-sm font-medium text-gray-700">Gap to Target</span>
                  <span class="text-sm font-semibold text-amber-600">5%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- AI Insights Panel -->
          <div class="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">AI Generated Insights</h2>
            <div class="space-y-3">
              <div v-for="insight in aiInsights" :key="insight.id" class="flex items-start gap-3">
                <ArrowUpIcon class="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                <p class="text-sm text-gray-700">{{ insight.text }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Uptake Over Time + Demographics -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-lg font-semibold text-gray-900">Uptake Over Time</h2>
              <select class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 focus:outline-none">
                <option>Last 6 Months</option>
              </select>
            </div>
            <div class="flex items-center gap-4 mb-2 text-xs">
              <span class="flex items-center gap-1.5 text-gray-600">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                Full Vaccination Rate (%)
              </span>
              <span class="flex items-center gap-1.5 text-gray-600">
                <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                First Dose Coverage (%)
              </span>
            </div>
            <apexchart
              type="line"
              height="280"
              :options="uptakeChartOptions"
              :series="uptakeChartSeries"
            />
          </div>

          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Uptake by Demographics</h2>
            <apexchart
              type="bar"
              height="280"
              :options="demographicsChartOptions"
              :series="demographicsChartSeries"
            />
          </div>
        </div>

        <!-- Geographic Coverage Map -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Geographic Coverage Map</h2>
          <div class="bg-gray-50 rounded-lg h-64 flex items-center justify-center">
            <p class="text-gray-400">Regional coverage map coming soon</p>
          </div>
        </div>

        <!-- Misinformation Watch -->
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Misinformation Watch</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <apexchart
              type="donut"
              height="260"
              :options="misinfoChartOptions"
              :series="misinfoChartSeries"
            />
            <div class="space-y-2">
              <div v-for="item in misinfoBreakdown" :key="item.label" class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-2 text-gray-600">
                  <span :class="['w-2.5 h-2.5 rounded-full', item.color]"></span>
                  {{ item.label }}
                </span>
                <span class="text-gray-900 font-semibold">{{ item.pct }}%</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpIcon } from '@heroicons/vue/24/outline'

const topKPIs = [
  { id: 1, label: 'Population Covered', value: '85%' },
  { id: 2, label: 'Full Vaccination', value: '61%' },
  { id: 3, label: 'Citizen Queries', value: '24.8K' },
  { id: 4, label: 'Misinformation', value: '143' },
  { id: 5, label: 'CHW Follow-ups', value: '1,842' },
  { id: 6, label: 'AEFI Cases', value: '18' },
]

const aiInsights = [
  { id: 1, text: 'HPV misinformation increased 14% in Nairobi' },
  { id: 2, text: 'Measles coverage dropped 5% in Kisumu' },
  { id: 3, text: '322 children overdue for vaccination' },
  { id: 4, text: '8 counties reporting stock shortages' },
]

// --- Uptake Over Time Chart ---
const uptakeChartSeries = [
  { name: 'Full Vaccination Rate (%)', data: [55, 58, 60, 63, 65, 61] },
  { name: 'First Dose Coverage (%)', data: [70, 74, 78, 82, 84, 85] },
]

const uptakeChartOptions = {
  chart: { toolbar: { show: false }, fontFamily: 'inherit' },
  colors: ['#10b981', '#3b82f6'],
  stroke: { curve: 'smooth', width: 3 },
  grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: {
    min: 0,
    max: 100,
    labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
  },
  legend: { show: false },
  dataLabels: { enabled: false },
  markers: { size: 4, strokeWidth: 0 },
  tooltip: { theme: 'light' },
}

// --- Demographics Chart ---
const demographicsChartSeries = [
  { name: 'Uptake %', data: [54, 67, 83, 86, 61] },
]

const demographicsChartOptions = {
  chart: { toolbar: { show: false }, fontFamily: 'inherit' },
  colors: ['#10b981'],
  plotOptions: {
    bar: {
      horizontal: true,
      borderRadius: 4,
      barHeight: '55%',
    },
  },
  grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
  xaxis: {
    categories: ['0-5 years', '6-17 years', '18-35 years', '36-59 years', '60+ years'],
    max: 100,
    labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
  },
  yaxis: {
    labels: { style: { colors: '#64748b', fontSize: '12px' } },
  },
  dataLabels: {
    enabled: true,
    formatter: (val: number) => val + '%',
    style: { colors: ['#1e293b'], fontSize: '11px', fontWeight: 600 },
    offsetX: 8,
  },
  tooltip: { theme: 'light' },
}

// --- Misinformation Donut ---
const misinfoChartSeries = [42, 21, 23, 14]

const misinfoChartOptions = {
  chart: { fontFamily: 'inherit' },
  labels: ['Vaccine causes infertility', 'Microchip / Tracking', 'Not tested / Unsafe', 'Natural immunity better'],
  colors: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'],
  legend: { show: false },
  dataLabels: { enabled: false },
  plotOptions: {
    pie: {
      donut: {
        size: '70%',
        labels: {
          show: true,
          total: {
            show: true,
            label: 'Total Items',
            color: '#1e293b',
            formatter: () => '156',
          },
          value: { fontSize: '20px', fontWeight: 700, color: '#1e293b' },
        },
      },
    },
  },
  tooltip: { theme: 'light' },
}

const misinfoBreakdown = [
  { label: 'Vaccine causes infertility', pct: 42, color: 'bg-emerald-500' },
  { label: 'Microchip / Tracking', pct: 21, color: 'bg-amber-500' },
  { label: 'Not tested / Unsafe', pct: 23, color: 'bg-red-500' },
  { label: 'Natural immunity better', pct: 14, color: 'bg-blue-500' },
]
</script>