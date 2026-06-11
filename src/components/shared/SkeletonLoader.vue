<template>
  <div class="space-y-4">
    <div v-for="i in count" :key="i" class="h-12 bg-gray-200 rounded animate-pulse"></div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  count?: number
}

withDefaults(defineProps<Props>(), {
  count: 3,
})
</script>
