<template>
  <div class="overflow-x-auto">
    <table class="min-w-full">
      <thead>
        <tr class="border-b border-gray-200 bg-gray-50">
          <th v-for="column in columns" :key="column.key" class="px-6 py-3 text-left">
            <span class="text-xs font-semibold text-gray-600 uppercase">{{ column.label }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading" class="border-b border-gray-200">
          <td :colspan="columns.length" class="px-6 py-4 text-center">
            <div class="flex items-center justify-center gap-2">
              <div class="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
              <span class="text-sm text-gray-500">Loading...</span>
            </div>
          </td>
        </tr>
        <tr v-else-if="!rows || rows.length === 0" class="border-b border-gray-200">
          <td :colspan="columns.length" class="px-6 py-4 text-center">
            <span class="text-sm text-gray-500">{{ emptyMessage }}</span>
          </td>
        </tr>
        <tr v-for="(row, index) in rows" :key="index" class="border-b border-gray-200 hover:bg-gray-50">
          <td v-for="column in columns" :key="column.key" class="px-6 py-4">
            <span class="text-sm text-gray-900">{{ row[column.key] }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
}

interface Props {
  columns: Column[]
  rows: Record<string, any>[]
  loading?: boolean
  emptyMessage?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  emptyMessage: 'No data available',
})
</script>
