<template>
  <header class="bg-white border-b border-gray-200">
    <div class="px-6 py-4 flex items-center justify-between">
      <!-- Left -->
      <div class="flex items-center gap-4">
        <h1 class="text-2xl font-bold text-gray-900">Vaccine Intelligence</h1>
      </div>

      <!-- Right -->
      <div class="flex items-center gap-6">
        <!-- Last Updated -->
        <div class="text-right">
          <p class="text-xs text-gray-500">Last updated</p>
          <p class="text-sm font-medium text-gray-900">{{ formattedLastUpdated }}</p>
        </div>

        <!-- Export Button -->
        <button
          @click="handleExport"
          :disabled="exporting"
          class="
            px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium
            hover:bg-blue-700 transition-colors
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center gap-2
          "
        >
          <ArrowDownTrayIcon class="w-4 h-4" />
          {{ exporting ? 'Exporting...' : 'Export' }}
        </button>

        <!-- Logout Button -->
        <button
          @click="handleLogout"
          class="
            px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium
            hover:bg-red-700 transition-colors
            flex items-center gap-2
          "
        >
          <ArrowLeftOnRectangleIcon class="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowDownTrayIcon, ArrowLeftOnRectangleIcon } from '@heroicons/vue/24/outline'
import { useDashboard } from '@/composables'
import { useAuthStore } from '@/stores/auth.store'
// import { analyticsService } from '@/services'

const router = useRouter()
const authStore = useAuthStore()
const { lastUpdated } = useDashboard()
const exporting = ref(false)

const formattedLastUpdated = computed(() => {
  if (!lastUpdated.value) return 'N/A'
  return lastUpdated.value.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
})

const handleExport = async () => {
  exporting.value = true
  // console.log("")
  // try {
  //   const blob = await analyticsService.exportDashboard('pdf')
  //   const url = window.URL.createObjectURL(blob)
  //   const a = document.createElement('a')
  //   a.href = url
  //   a.download = `dashboard-${new Date().toISOString().split('T')[0]}.pdf`
  //   document.body.appendChild(a)
  //   a.click()
  //   window.URL.revokeObjectURL(url)
  //   document.body.removeChild(a)
  // } catch (error) {
  //   console.error('Export failed:', error)
  // } finally {
  //   exporting.value = false
  // }
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
