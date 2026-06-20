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
        <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">Create Account</h2>

        <!-- Error Message -->
        <div
          v-if="authStore.error"
          class="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-red-800 text-sm">{{ authStore.error }}</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleRegister" class="space-y-4 max-h-96 overflow-y-auto">
          <!-- First Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <input
              v-model="formData.firstName"
              type="text"
              placeholder="Enter first name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Last Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <input
              v-model="formData.lastName"
              type="text"
              placeholder="Enter last name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Username -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              v-model="formData.username"
              type="text"
              placeholder="Choose a username"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="formData.email"
              type="email"
              placeholder="Enter email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              v-model="formData.phone"
              type="tel"
              placeholder="+1234567890"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Country -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <input
              v-model="formData.country"
              type="text"
              placeholder="Enter country"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Organization -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Organization</label>
            <input
              v-model="formData.organization"
              type="text"
              placeholder="Enter organization"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              :disabled="authStore.loading"
              required
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="formData.password"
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
              flex items-center justify-center gap-2 mt-6
            "
          >
            <span v-if="!authStore.loading">Create Account</span>
            <span v-else>Creating...</span>
          </button>
        </form>

        <!-- Login Link -->
        <div class="mt-6 text-center">
          <p class="text-gray-600 text-sm">
            Already have an account?
            <RouterLink to="/login" class="text-blue-600 hover:text-blue-700 font-medium">Sign In</RouterLink>
          </p>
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
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores'

const router = useRouter()
const authStore = useAuthStore()

const formData = reactive({
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  phone: '',
  country: '',
  organization: '',
  password: '',
})

const handleRegister = async () => {
  authStore.error = null

  // Validate all required fields
  if (
    !formData.firstName ||
    !formData.lastName ||
    !formData.username ||
    !formData.email ||
    !formData.phone ||
    !formData.country ||
    !formData.organization ||
    !formData.password
  ) {
    authStore.error = 'Please fill in all fields'
    return
  }

  try {
    await authStore.register(formData)
    // Redirect to dashboard on success
    await router.push('/dashboard')
  } catch (error) {
    console.error('Registration error:', error)
    // Error message is set by authStore
  }
}
</script>
