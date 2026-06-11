<template>
  <div class="text-center py-12">
    <div class="mb-4">
      <slot name="icon">
        <div class="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
          <InboxIcon class="w-8 h-8 text-gray-400" />
        </div>
      </slot>
    </div>
    <h3 class="text-lg font-medium text-gray-900 mb-2">{{ title }}</h3>
    <p class="text-sm text-gray-500 mb-6">{{ description }}</p>
    <slot name="action" />
  </div>
</template>

<script setup lang="ts">
import { InboxIcon } from '@heroicons/vue/24/outline'

interface Props {
  title: string
  description: string
}

defineProps<Props>()
</script>
