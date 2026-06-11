<template>
  <nav class="bg-white shadow-md sticky top-0 z-50 border-b-4 border-primary">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-14 sm:h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <h1 class="text-2xl sm:text-3xl font-bold text-primary">First</h1>
        </div>

        <!-- Mobile menu button -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-2 rounded-md text-primary hover:bg-gray-100 transition-colors"
        >
          <svg v-if="!mobileMenuOpen" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Nav Links Desktop -->
        <div class="hidden md:flex space-x-1 lg:space-x-2">
          <RouterLink to="/dashboard" class="px-3 lg:px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-colors font-medium text-sm lg:text-base">
            Dashboard
          </RouterLink>
          <RouterLink to="/services" class="px-3 lg:px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-colors font-medium text-sm lg:text-base">
            Services
          </RouterLink>
          <RouterLink to="/subscriptions" class="px-3 lg:px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-colors font-medium text-sm lg:text-base">
            Subscriptions
          </RouterLink>
          <RouterLink to="/profile" class="px-3 lg:px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-colors font-medium text-sm lg:text-base">
            Profile
          </RouterLink>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition ease-out duration-100"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform opacity-100 scale-100"
        leave-active-class="transition ease-in duration-75"
        leave-from-class="transform opacity-100 scale-100"
        leave-to-class="transform opacity-0 scale-95"
      >
        <div v-if="mobileMenuOpen" class="md:hidden border-t border-gray-200 bg-white">
          <div class="px-2 pt-2 pb-3 space-y-1">
            <RouterLink
              to="/dashboard"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors font-medium text-sm"
              @click="mobileMenuOpen = false"
            >
              Dashboard
            </RouterLink>
            <RouterLink
              to="/services"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors font-medium text-sm"
              @click="mobileMenuOpen = false"
            >
              Services
            </RouterLink>
            <RouterLink
              to="/subscriptions"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors font-medium text-sm"
              @click="mobileMenuOpen = false"
            >
              Subscriptions
            </RouterLink>
            <RouterLink
              to="/profile"
              class="block px-3 py-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors font-medium text-sm"
              @click="mobileMenuOpen = false"
            >
              Profile
            </RouterLink>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

/**
 * Navbar Component
 * Main navigation for authenticated users with mobile responsiveness
 */
const mobileMenuOpen = ref(false)
</script>
