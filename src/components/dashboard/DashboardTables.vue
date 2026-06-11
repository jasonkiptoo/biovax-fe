<template>
  <div class="space-y-6">
    <!-- User Queries Table -->
    <div class="bg-white rounded-lg p-6 border border-gray-200">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Top User Queries</h3>
      <BaseTable
        :columns="queriesColumns"
        :rows="userQueriesData"
        :loading="loading"
        empty-message="No user queries available"
      />
    </div>

    <!-- Vaccine Availability Table -->
    <div class="bg-white rounded-lg p-6 border border-gray-200">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Vaccine Availability by Type</h3>
      <BaseTable
        :columns="vaccineColumns"
        :rows="vaccineTableData"
        :loading="loading"
        empty-message="No vaccine data available"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { VaccineData } from '@/types'
import BaseTable from '@/components/tables/BaseTable.vue'

interface UserQuery {
  query: string
  volume: number
}

interface Props {
  userQueries?: UserQuery[]
  vaccineData?: VaccineData[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  userQueries: () => [],
  vaccineData: () => [],
  loading: false,
})

const queriesColumns = [
  { key: 'query', label: 'Query' },
  { key: 'volume', label: 'Volume' },
]

const vaccineColumns = [
  { key: 'name', label: 'Vaccine' },
  { key: 'availability', label: 'Availability (%)' },
  { key: 'stockStatus', label: 'Stock Status' },
]

const userQueriesData = computed(
  () =>
    props.userQueries?.map((q) => ({
      query: q.query,
      volume: q.volume.toLocaleString(),
    })) || []
)

const vaccineTableData = computed(
  () =>
    props.vaccineData?.map((v) => ({
      name: v.name,
      availability: `${v.availability}%`,
      stockStatus: v.stockStatus,
    })) || []
)
</script>
