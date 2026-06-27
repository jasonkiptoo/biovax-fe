<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-blue-400 rounded-lg flex items-center justify-center mx-auto mb-4">
          <span class="font-bold text-2xl text-white">VX</span>
        </div>
        <h1 class="text-4xl font-bold text-white mb-2">Vaccine</h1>
        <p class="text-blue-200">Intelligence Dashboard</p>
      </div>

      <!-- Card -->
      <div class="bg-white rounded-lg shadow-2xl p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">Login</h2>

        <!-- Error Message -->
        <div
          v-if="authStore.error"
          class="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-red-800 text-sm">{{ authStore.error }}</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-4">
          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="Enter email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="password"
              type="password"
              placeholder="Enter password"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="authStore.loading"
            class="
              w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-lg
              hover:bg-blue-700 transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
              flex items-center justify-center gap-2
            "
          >
            <span v-if="!authStore.loading">Login</span>
            <span v-else>Logging in...</span>
          </button>
        </form>

        <!-- Demo Credentials -->
        <div class="mt-6 p-4 bg-blue-50 rounded-lg">
          <p class="text-sm text-blue-900 font-medium mb-2">Test Credentials:</p>
          <p class="text-sm text-blue-700">Email: <span class="font-mono font-bold">kiptoo@gmail.com</span></p>
          <p class="text-sm text-blue-700">Password: <span class="font-mono font-bold">test@13</span></p>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center mt-8">
        <p class="text-blue-200 text-sm">© 2024 BioVax Intelligence. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  authStore.error = null

  if (!email.value || !password.value) {
    authStore.error = 'Please enter both email and password'
    return
  }

  try {
    await authStore.login(email.value, password.value)
    console.log(email.value, password.value)
    // Redirect to dashboard on success
    await router.push('/dashboard')
  } catch (error) {
    console.error('Login error:', error)
    // Error message is set by authStore
  }
}
</script>
