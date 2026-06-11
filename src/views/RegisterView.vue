<template>
  <div class="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center p-4 sm:p-6 lg:p-8">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8 sm:mb-10">
        <h1 class="text-4xl sm:text-5xl font-bold text-white mb-2">First</h1>
        <p class="text-orange-100 text-sm sm:text-base">Join our platform</p>
      </div>

      <!-- Register Form -->
      <div class="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Create Account</h2>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <!-- Full Name -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <AppInput v-model="fullName" placeholder="John Doe" :error="errors.fullName" />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <AppInput
              v-model="email"
              type="email"
              placeholder="your@email.com"
              :error="errors.email"
              @blur="validateEmail"
            />
          </div>

          <!-- Phone Number -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
            <AppInput v-model="phone" placeholder="+254 700 000000" :error="errors.phone" />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <AppInput v-model="password" type="password" placeholder="Min 8 characters" :error="errors.password" />
            <p class="text-xs text-gray-500 mt-1">Must contain uppercase, lowercase, and number</p>
          </div>

          <!-- Confirm Password -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
            <AppInput v-model="confirmPassword" type="password" placeholder="Confirm password" :error="errors.confirmPassword" />
          </div>

          <!-- Error Message -->
          <div v-if="formError" class="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded">
            <p class="font-medium">{{ formError }}</p>
          </div>

          <!-- Register Button -->
          <AppButton
            variant="primary"
            size="lg"
            class="w-full"
            :loading="isLoading"
            label="Create Account"
            type="submit"
          />
        </form>

        <!-- Divider -->
        <div class="my-6 flex items-center">
          <div class="flex-1 border-t border-gray-300"></div>
          <span class="px-4 text-gray-500 text-sm">Already a member?</span>
          <div class="flex-1 border-t border-gray-300"></div>
        </div>

        <!-- Login Link -->
        <RouterLink
          to="/login"
          class="block w-full py-3 px-4 border-2 border-primary text-primary font-bold rounded-lg text-center hover:bg-primary hover:text-white transition-colors text-sm sm:text-base"
        >
          Sign In
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import {
  validateEmail as validateEmailFormat,
  validatePhone,
  validatePassword,
  validatePasswordMatch,
  validateRequired,
} from '../utils/validators'
import AppInput from '../components/AppInput.vue'
import AppButton from '../components/AppButton.vue'

/**
 * RegisterView - User registration page with mobile responsiveness
 */
const router = useRouter()
const authStore = useAuthStore()
const { success, error } = useToast()

const fullName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const formError = ref('')

const errors = reactive({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
})

/**
 * Validate form fields
 */
const validateForm = () => {
  let isValid = true

  // Full Name
  if (!validateRequired(fullName.value)) {
    errors.fullName = 'Full name is required'
    isValid = false
  } else {
    errors.fullName = ''
  }

  // Email
  validateEmail()

  // Phone
  if (!validateRequired(phone.value)) {
    errors.phone = 'Phone number is required'
    isValid = false
  } else if (!validatePhone(phone.value)) {
    errors.phone = 'Invalid phone number'
    isValid = false
  } else {
    errors.phone = ''
  }

  // Password
  if (!validateRequired(password.value)) {
    errors.password = 'Password is required'
    isValid = false
  } else {
    const validation = validatePassword(password.value)
    if (!validation.isValid) {
      errors.password = validation.errors[0]
      isValid = false
    } else {
      errors.password = ''
    }
  }

  // Confirm Password
  if (!validatePasswordMatch(password.value, confirmPassword.value)) {
    errors.confirmPassword = 'Passwords do not match'
    isValid = false
  } else {
    errors.confirmPassword = ''
  }

  return isValid
}

/**
 * Validate email
 */
const validateEmail = () => {
  if (!email.value) {
    errors.email = 'Email is required'
  } else if (!validateEmailFormat(email.value)) {
    errors.email = 'Invalid email format'
  } else {
    errors.email = ''
  }
}

/**
 * Handle registration
 */
const handleRegister = async () => {
  if (!validateForm()) {
    return
  }

  isLoading.value = true
  formError.value = ''

  try {
    await authStore.register({
      name: fullName.value,
      email: email.value,
      phoneNumber: phone.value,
      password: password.value,
    })

    success('✅ Registration successful! Redirecting to login in 2 seconds...')
    // Show success message before redirecting
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err) {
    if (err.response?.status === 409) {
      formError.value = 'Email already registered. Please login or use another email.'
    } else {
      formError.value = err.response?.data?.message || 'Registration failed. Please try again.'
    }
    error(formError.value)
  } finally {
    isLoading.value = false
  }
}
</script>
