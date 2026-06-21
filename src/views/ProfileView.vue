<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6 max-w-2xl mx-auto">
        <!-- Header -->
        <div class="mb-8 flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">My Profile</h1>
            <p class="text-gray-600 mt-2">Manage your account settings</p>
          </div>
          <button
            @click="toggleEditMode"
            v-if="!editMode"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit Profile
          </button>
        </div>

        <!-- Profile Card -->
        <div class="bg-white rounded-lg shadow overflow-hidden">
          <!-- Profile Header -->
          <div class="bg-gradient-to-r from-blue-900 to-blue-700 p-8">
            <div class="flex items-center gap-6">
              <div class="w-24 h-24 bg-blue-400 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                {{ getInitials }}
              </div>
              <div>
                <h2 class="text-2xl font-bold text-white">{{ fullName }}</h2>
                <p class="text-blue-200 text-sm">Member since {{ memberSince }}</p>
                <p class="text-blue-100 text-sm mt-2">{{ user?.role || 'User' }}</p>
              </div>
            </div>
          </div>

          <!-- Profile Info -->
          <div class="p-8">
            <div v-if="!editMode" class="space-y-6">
              <!-- Display Mode -->
              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-600 mb-2">First Name</label>
                  <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.firstName || '—' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-600 mb-2">Last Name</label>
                  <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.lastName || '—' }}</p>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.email || '—' }}</p>
              </div>

              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-600 mb-2">Phone</label>
                  <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.phone || '—' }}</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-600 mb-2">Country</label>
                  <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.country || '—' }}</p>
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-600 mb-2">Organization</label>
                <p class="text-lg text-gray-900 bg-gray-50 rounded p-3">{{ user?.organization || '—' }}</p>
              </div>

              <div class="border-t pt-6">
                <div class="bg-blue-50 p-4 rounded-lg mb-4">
                  <p class="text-sm text-blue-900 font-medium">Change Password</p>
                  <p class="text-xs text-blue-700 mt-1">Ready for implementation</p>
                </div>

                <button
                  @click="handleLogout"
                  class="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Logout
                </button>
              </div>
            </div>

            <!-- Edit Mode -->
            <form v-else @submit.prevent="handleSave" class="space-y-6">
              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    v-model="formData.firstName"
                    type="text"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    v-model="formData.lastName"
                    type="text"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  v-model="formData.email"
                  type="email"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    v-model="formData.phone"
                    type="tel"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Country</label>
                  <input
                    v-model="formData.country"
                    type="text"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Organization</label>
                <input
                  v-model="formData.organization"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div class="flex gap-4 pt-6 border-t">
                <button
                  type="button"
                  @click="toggleEditMode"
                  class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores'

/**
 * ProfileView - User profile management
 */
const router = useRouter()
const authStore = useAuthStore()

const editMode = ref(false)
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  organization: '',
  country: '',
})

const user = computed(() => authStore.currentUser)

const fullName = computed(() => {
  if (!user.value) return 'User'
  return `${user.value.firstName || ''} ${user.value.lastName || ''}`.trim()
})

const getInitials = computed(() => {
  const name = fullName.value || user.value?.email || 'U'
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const memberSince = computed(() => {
  if (!user.value?.createdAt) {
    return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
  }
  return new Date(user.value.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  })
})

onMounted(async () => {
  if (authStore.isLoggedIn && !user.value) {
    try {
      await authStore.loadProfile()
    } catch (error) {
      console.error('Failed to load profile:', error)
    }
  }
  if (user.value) {
    updateFormData()
  }
})

const updateFormData = () => {
  if (user.value) {
    formData.value = {
      firstName: user.value.firstName || '',
      lastName: user.value.lastName || '',
      email: user.value.email || '',
      phone: user.value.phone || '',
      organization: user.value.organization || '',
      country: user.value.country || '',
    }
  }
}

const toggleEditMode = () => {
  editMode.value = !editMode.value
  if (!editMode.value) {
    updateFormData()
  }
}

const handleSave = async () => {
  // TODO: Implement profile update via service
  editMode.value = false
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

const goBack = () => {
  router.back()
}
</script>
