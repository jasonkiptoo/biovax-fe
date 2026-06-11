<template>
  <AppLayout>
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <!-- Back Navigation -->
      <div class="flex items-center gap-4 mb-8">
        <button
          @click="goBack"
          class="flex items-center gap-2 px-3 sm:px-4 py-2 text-primary font-semibold hover:bg-primary/5 rounded-lg transition-colors text-sm sm:text-base"
        >
          <span class="text-lg">←</span>
          Back
        </button>
        <div class="border-l border-gray-300 h-6"></div>
        <h1 class="text-3xl sm:text-4xl font-bold text-gray-800">My Profile</h1>
      </div>

      <!-- Profile Card -->
      <div class="bg-white rounded-2xl shadow-md overflow-hidden">
        <!-- Profile Header -->
        <div class="bg-gradient-to-r from-primary to-primary-dark p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
            <div class="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold text-primary flex-shrink-0">
              {{ getInitials }}
            </div>
            <div class="text-center sm:text-left flex-grow">
              <h2 class="text-2xl sm:text-3xl font-bold text-white">{{ user.name }}</h2>
              <p class="text-orange-100 text-sm sm:text-base">Member since {{ memberSince }}</p>
            </div>
          </div>
        </div>

        <!-- Profile Info -->
        <div class="p-6 sm:p-8 space-y-6">
          <!-- Email -->
          <div>
            <label class="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Email Address</label>
            <p class="text-base sm:text-lg text-gray-800 bg-gray-50 rounded-lg p-3 sm:p-4">{{ user.email }}</p>
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-xs sm:text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">Phone Number</label>
            <p class="text-base sm:text-lg text-gray-800 bg-gray-50 rounded-lg p-3 sm:p-4">{{ user.phone || 'Not provided' }}</p>
          </div>

          <!-- Divider -->
          <div class="border-t border-gray-200 pt-6"></div>

          <!-- Logout Button -->
          <AppButton variant="danger" size="lg" class="w-full" label="Logout" @click="handleLogout" />
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import AppLayout from '../layouts/AppLayout.vue'
import AppButton from '../components/AppButton.vue'

/**
 * ProfileView - User profile management with mobile responsiveness
 */
const router = useRouter()
const authStore = useAuthStore()
const { success } = useToast()

const goBack = () => {
  router.back()
}

const user = computed(() => authStore.user || {})

const getInitials = computed(() => {
  const name = user.value.name || user.value.email || 'U'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const memberSince = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })
})

/**
 * Handle logout
 */
const handleLogout = () => {
  authStore.logout()
  success('Logged out successfully')
  router.push('/login')
}
</script>
