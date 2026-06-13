<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Knowledge Hub</h1>
          <p class="text-gray-600 mt-2">Manage content and editorial workflows</p>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex gap-4 mb-6 border-b border-gray-200">
          <button
            @click="activeTab = 'overview'"
            :class="tabClass('overview')"
          >
            Overview
          </button>
          <button
            @click="activeTab = 'content'"
            :class="tabClass('content')"
          >
            Content
          </button>
          <button
            @click="activeTab = 'review'"
            :class="tabClass('review')"
          >
            Review Workflow
          </button>
          <button
            @click="activeTab = 'multilingual'"
            :class="tabClass('multilingual')"
          >
            Multilingual
          </button>
        </div>

        <ComingSoon />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ComingSoon from './ComingSoon.vue'

const activeTab = ref('overview')

const tabClass = (tab: string) => {
  const isActive = activeTab.value === tab
  return `
    px-4 py-2 font-medium transition-colors
    ${isActive 
      ? 'text-blue-600 border-b-2 border-blue-600' 
      : 'text-gray-600 hover:text-gray-900'}
  `
}
</script>
