<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Executive Overview</h1>
            <p class="text-gray-500 text-sm mt-1">National vaccine intelligence and key insights</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs text-gray-400">Last updated 2 min ago</span>
            <button class="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              <ArrowDownTrayIcon class="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <!-- Top KPI Row -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div
            v-for="kpi in topKPIs"
            :key="kpi.id"
            class="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
          >
            <div class="flex items-start justify-between mb-2">
              <p class="text-xs font-medium text-gray-500">{{ kpi.label }}</p>
              <div :class="['w-8 h-8 rounded-lg flex items-center justify-center', kpi.iconBg]">
                <component :is="kpi.icon" :class="['w-4 h-4', kpi.iconColor]" />
              </div>
            </div>
            <p class="text-2xl font-bold text-gray-900">{{ kpi.value }}</p>
            <p :class="['text-xs mt-1 flex items-center gap-1', kpi.trendUp ? 'text-emerald-600' : 'text-red-500']">
              <component :is="kpi.trendUp ? ArrowUpIcon : ArrowDownIcon" class="w-3 h-3" />
              {{ kpi.trend }}
            </p>
          </div>
        </div>

        <!-- Row: Map + Uptake Trend + Demographics -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <!-- Geographic Coverage Map -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-900">Vaccine Availability by Region</h2>
              <select class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 focus:outline-none">
                <option>Availability</option>
                <option>Coverage</option>
              </select>
            </div>
            <div class="bg-gray-50 rounded-lg h-48 flex items-center justify-center mb-3">
              <MapPinIcon class="w-10 h-10 text-gray-300" />
              <p class="text-gray-400 text-sm ml-2">Regional map</p>
            </div>
            <div class="space-y-2">
              <div v-for="region in regions" :key="region.name" class="flex items-center justify-between text-sm">
                <span class="text-gray-600">{{ region.name }}</span>
                <div class="flex items-center gap-2">
                  <span class="font-semibold text-gray-900">{{ region.value }}%</span>
                  <span :class="['text-xs flex items-center', region.up ? 'text-emerald-600' : 'text-orange-500']">
                    <component :is="region.up ? ArrowUpIcon : ArrowDownIcon" class="w-3 h-3" />
                    {{ region.trend }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Uptake Over Time -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-sm font-semibold text-gray-900">Uptake Over Time</h2>
              <select class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 focus:outline-none">
                <option>Last 6 Months</option>
                <option>Last 12 Months</option>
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
              height="260"
              :options="uptakeChartOptions"
              :series="uptakeChartSeries"
            />
          </div>

          <!-- Uptake by Demographics -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-900">Uptake by Demographics</h2>
              <select class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 focus:outline-none">
                <option>All Vaccines</option>
              </select>
            </div>
            <div class="flex gap-4 mb-3 text-xs">
              <button class="text-emerald-600 font-medium border-b-2 border-emerald-500 pb-1">Age Groups</button>
              <button class="text-gray-400 pb-1">Gender</button>
            </div>
            <apexchart
              type="bar"
              height="240"
              :options="demographicsChartOptions"
              :series="demographicsChartSeries"
            />
          </div>
        </div>

        <!-- Row: Top Queries, Misinformation, Alerts, Stock -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <!-- Top User Queries -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-900">Top User Queries</h2>
              <span class="text-xs text-gray-400">Last 30 Days</span>
            </div>
            <div class="space-y-3">
              <div v-for="q in topQueries" :key="q.text" class="flex items-center justify-between text-sm">
                <span class="text-gray-600 truncate pr-2">{{ q.text }}</span>
                <span class="font-semibold text-gray-900 whitespace-nowrap">{{ q.volume }}</span>
              </div>
            </div>
            <button class="text-emerald-600 text-xs font-medium mt-4 flex items-center gap-1">
              View all queries
              <ArrowRightIcon class="w-3 h-3" />
            </button>
          </div>

          <!-- Misinformation Watch -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-sm font-semibold text-gray-900">Misinformation Watch</h2>
              <span class="text-xs text-gray-400">Last 30 Days</span>
            </div>
            <div class="flex items-center justify-center">
              <apexchart
                type="donut"
                height="180"
                :options="misinfoChartOptions"
                :series="misinfoChartSeries"
              />
            </div>
            <div class="space-y-1.5 mt-2">
              <div v-for="item in misinfoBreakdown" :key="item.label" class="flex items-center justify-between text-xs">
                <span class="flex items-center gap-1.5 text-gray-600">
                  <span :class="['w-2 h-2 rounded-full', item.color]"></span>
                  {{ item.label }}
                </span>
                <span class="text-gray-900 font-medium">{{ item.pct }}%</span>
              </div>
            </div>
            <button class="text-emerald-600 text-xs font-medium mt-3 flex items-center gap-1">
              View all items
              <ArrowRightIcon class="w-3 h-3" />
            </button>
          </div>

          <!-- Alerts & Signals -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-900">Alerts &amp; Signals</h2>
              <button class="text-emerald-600 text-xs font-medium">View all</button>
            </div>
            <div class="space-y-3">
              <div v-for="alert in alerts" :key="alert.id" class="flex items-start gap-3">
                <div :class="['w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0', alert.bg]">
                  <component :is="alert.icon" :class="['w-4 h-4', alert.color]" />
                </div>
                <div class="min-w-0">
                  <p class="text-sm text-gray-800 leading-snug">{{ alert.text }}</p>
                  <p class="text-xs text-gray-400 mt-0.5">{{ alert.time }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Vaccine Availability by Type -->
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-900">Vaccine Availability by Type</h2>
              <select class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 focus:outline-none">
                <option>All Regions</option>
              </select>
            </div>
            <div class="space-y-3">
              <div v-for="v in vaccineStock" :key="v.name">
                <div class="flex items-center justify-between text-sm mb-1">
                  <span class="text-gray-700 font-medium">{{ v.name }}</span>
                  <div class="flex items-center gap-2">
                    <span class="text-gray-900 font-semibold">{{ v.availability }}%</span>
                    <span :class="['text-xs px-2 py-0.5 rounded-full font-medium', v.statusBg, v.statusColor]">
                      {{ v.status }}
                    </span>
                  </div>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-1.5">
                  <div :class="['h-1.5 rounded-full', v.barColor]" :style="{ width: v.availability + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowDownTrayIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  MapPinIcon,
  BeakerIcon,
  UsersIcon,
  ChatBubbleLeftRightIcon,
  BellAlertIcon,
  QuestionMarkCircleIcon,
  ExclamationTriangleIcon,
  ArchiveBoxIcon,
} from '@heroicons/vue/24/outline'

// --- Top KPIs ---
const topKPIs = [
  {
    id: 1,
    label: 'Vaccine Availability',
    value: '78%',
    trend: '6% vs last 30 days',
    trendUp: true,
    icon: BeakerIcon,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    id: 2,
    label: 'Uptake (Full Vaccination)',
    value: '61%',
    trend: '4% vs last 30 days',
    trendUp: true,
    icon: UsersIcon,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
  {
    id: 3,
    label: 'Total Doses Administered',
    value: '2.45M',
    trend: '12% vs last 30 days',
    trendUp: true,
    icon: BeakerIcon,
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-500',
  },
  {
    id: 4,
    label: 'Active Alerts',
    value: '12',
    trend: '3 vs last 30 days',
    trendUp: false,
    icon: BellAlertIcon,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
  },
  {
    id: 5,
    label: 'Top User Queries',
    value: '24.8K',
    trend: '8% vs last 30 days',
    trendUp: true,
    icon: QuestionMarkCircleIcon,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-500',
  },
  {
    id: 6,
    label: 'CHW Follow-ups',
    value: '1,842',
    trend: '2% vs last 30 days',
    trendUp: true,
    icon: ChatBubbleLeftRightIcon,
    iconBg: 'bg-cyan-50',
    iconColor: 'text-cyan-500',
  },
]

// --- Regions ---
const regions = [
  { name: 'East Africa', value: 82, trend: '+3%', up: true },
  { name: 'West Africa', value: 75, trend: '+2%', up: true },
  { name: 'Southern Africa', value: 80, trend: '+1%', up: true },
  { name: 'Central Africa', value: 65, trend: '-2%', up: false },
  { name: 'North Africa', value: 67, trend: '+4%', up: true },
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
      distributed: false,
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

// --- Top User Queries ---
const topQueries = [
  { text: 'Is the vaccine safe?', volume: '5.6K' },
  { text: 'Where can I get vaccinated?', volume: '3.8K' },
  { text: 'What are the side effects?', volume: '3.1K' },
  { text: 'Can pregnant women take the vaccine?', volume: '2.6K' },
  { text: 'Do I still need vaccine after infection?', volume: '2.1K' },
]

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

// --- Alerts & Signals ---
const alerts = [
  {
    id: 1,
    text: 'Spike in misinformation in Northern Region',
    time: '5 hours ago',
    icon: ExclamationTriangleIcon,
    bg: 'bg-red-50',
    color: 'text-red-500',
  },
  {
    id: 2,
    text: 'Low stock of BCG vaccine in 3 districts',
    time: '8 hours ago',
    icon: ArchiveBoxIcon,
    bg: 'bg-amber-50',
    color: 'text-amber-500',
  },
  {
    id: 3,
    text: 'Drop in uptake among 18-25 age group in West Africa',
    time: '1 day ago',
    icon: ExclamationTriangleIcon,
    bg: 'bg-amber-50',
    color: 'text-amber-500',
  },
  {
    id: 4,
    text: 'Increase in adverse event reports in Region X',
    time: '1 day ago',
    icon: ExclamationTriangleIcon,
    bg: 'bg-blue-50',
    color: 'text-blue-500',
  },
]

// --- Vaccine Stock ---
const vaccineStock = [
  { name: 'COVID-19', availability: 82, status: 'Adequate', statusBg: 'bg-emerald-50', statusColor: 'text-emerald-600', barColor: 'bg-emerald-500' },
  { name: 'Measles', availability: 78, status: 'Adequate', statusBg: 'bg-emerald-50', statusColor: 'text-emerald-600', barColor: 'bg-emerald-500' },
  { name: 'HPV', availability: 32, status: 'Low', statusBg: 'bg-red-50', statusColor: 'text-red-600', barColor: 'bg-red-500' },
  { name: 'BCG', availability: 45, status: 'Moderate', statusBg: 'bg-amber-50', statusColor: 'text-amber-600', barColor: 'bg-amber-500' },
  { name: 'Polio (OPV)', availability: 88, status: 'Adequate', statusBg: 'bg-emerald-50', statusColor: 'text-emerald-600', barColor: 'bg-emerald-500' },
]
</script>