<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Navbar v-if="isAuthenticated" />
    <main class="flex-grow">
      <slot />
    </main>
    <Toast :toasts="toasts" @remove-toast="removeToast" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import Navbar from '../components/Navbar.vue'
import Toast from '../components/Toast.vue'

/**
 * AppLayout Component
 * Main layout for authenticated users
 */
const authStore = useAuthStore()
const { toasts, removeToast } = useToast()

const isAuthenticated = computed(() => authStore.isLoggedIn)
</script>
