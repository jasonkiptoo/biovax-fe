<template>
  <div class="flex-1 overflow-hidden flex flex-col bg-gray-50">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
            <p class="text-gray-600 mt-2">Manage administrators and user accounts</p>
          </div>
          <button
            @click="showCreateForm = true"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add User
          </button>
        </div>

        <!-- Search and Filter -->
        <div class="mb-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search by name or email..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              v-model="selectedRole"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="analyst">Analyst</option>
              <option value="viewer">Viewer</option>
            </select>
            <select
              v-model="selectedStatus"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <button
            @click="applyFilters"
            class="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Apply Filters
          </button>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 5" :key="i" class="bg-white rounded-xl p-4 shadow-sm animate-pulse">
            <div class="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div class="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>

        <!-- Users Table -->
        <div v-else class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div v-if="filteredUsers && filteredUsers.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Name</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Email</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Role</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Created</th>
                  <th class="px-6 py-3 text-left text-xs font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in filteredUsers" :key="user.id" class="border-b border-gray-100 hover:bg-gray-50">
                  <td class="px-6 py-4 text-sm font-medium text-gray-900">{{ user.firstName }} {{user.lastName}}</td>
                  <td class="px-6 py-4 text-sm text-gray-700">{{ user.email }}</td>
                  <td class="px-6 py-4">
                    <span :class="['inline-block px-3 py-1 rounded-full text-xs font-medium',
                      user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                      user.role === 'analyst' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700']">
                      {{ user.role }}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <span :class="['inline-block px-3 py-1 rounded-full text-xs font-medium',
                      user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700']">
                      {{ user.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600">{{ formatDate(user.createdAt) }}</td>
                  <td class="px-6 py-4 text-sm space-x-2">
                    <button
                      @click="editUser(user)"
                      class="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      @click="toggleUserStatus(user)"
                      :class="user.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-emerald-600 hover:text-emerald-700'"
                      class="font-medium"
                    >
                      {{ user.status === 'active' ? 'Deactivate' : 'Activate' }}
                    </button>
                    <button
                      @click="deleteUser(user.id)"
                      class="text-red-600 hover:text-red-700 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="p-6 text-center text-gray-400">
            <p>No users found</p>
          </div>

          <!-- Pagination -->
          <div v-if="pagination.total > pagination.limit" class="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <p class="text-sm text-gray-600">
              Showing {{ (pagination.page - 1) * pagination.limit + 1 }} to {{ Math.min(pagination.page * pagination.limit, pagination.total) }} of {{ pagination.total }}
            </p>
            <div class="flex gap-2">
              <button
                @click="previousPage"
                :disabled="pagination.page === 1"
                class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                @click="nextPage"
                :disabled="pagination.page * pagination.limit >= pagination.total"
                class="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-sm text-red-700">{{ error }}</p>
          <button @click="retryFetch" class="mt-2 text-sm text-red-600 hover:text-red-700 font-medium">
            Retry
          </button>
        </div>

        <!-- Create/Edit User Modal -->
        <div v-if="showCreateForm || showEditForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-lg">
            <h2 class="text-2xl font-bold text-gray-900 mb-4">
              {{ showEditForm ? 'Edit User' : 'Add New User' }}
            </h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  v-model="form.role"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="viewer">Viewer</option>
                  <option value="analyst">Analyst</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div v-if="!showEditForm">
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  v-model="form.password"
                  type="password"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div class="flex gap-2">
                <button
                  @click="saveUser"
                  :disabled="loading"
                  class="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {{ showEditForm ? 'Update' : 'Create' }}
                </button>
                <button
                  @click="closeForm"
                  class="flex-1 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAdminStore } from '@/stores'

const adminStore = useAdminStore()

const searchQuery = ref('')
const selectedRole = ref('')
const selectedStatus = ref('')
const showCreateForm = ref(false)
const showEditForm = ref(false)
const form = ref({
  name: '',
  email: '',
  role: 'viewer',
  password: '',
})

const loading = computed(() => adminStore.isLoading)
const error = computed(() => adminStore.errorMessage)
const users = computed(() => adminStore.getUsers)
const pagination = computed(() => adminStore.getPagination)

const filteredUsers = computed(() => {
  if (!users.value) return []

  return users.value.filter((user) => {
    const matchesSearch =
      !searchQuery.value ||
      user.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesRole = !selectedRole.value || user.role === selectedRole.value
    const matchesStatus = !selectedStatus.value || user.status === selectedStatus.value

    return matchesSearch && matchesRole && matchesStatus
  })
})

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const applyFilters = async () => {
  try {
    await adminStore.fetchUsers({
      page: 1,
      role: selectedRole.value || undefined,
      status: selectedStatus.value || undefined,
    })
  } catch (err) {
    console.error('Failed to apply filters:', err)
  }
}

const editUser = (user) => {
  form.value = {
    name: user.name,
    email: user.email,
    role: user.role,
  }
  showEditForm.value = true
}

const saveUser = async () => {
  try {
    if (showEditForm.value) {
      const selectedUser = users.value.find(u => u.email === form.value.email)
      if (selectedUser) {
        await adminStore.updateUser(selectedUser.id, form.value)
      }
    } else {
      await adminStore.createUser(form.value)
    }
    closeForm()
  } catch (err) {
    console.error('Failed to save user:', err)
  }
}

const closeForm = () => {
  showCreateForm.value = false
  showEditForm.value = false
  form.value = {
    name: '',
    email: '',
    role: 'viewer',
    password: '',
  }
}

const toggleUserStatus = async (user) => {
  try {
    if (user.status === 'active') {
      await adminStore.deactivateUser(user.id)
    } else {
      await adminStore.activateUser(user.id)
    }
  } catch (err) {
    console.error('Failed to toggle user status:', err)
  }
}

const deleteUser = async (userId) => {
  if (confirm('Are you sure you want to delete this user?')) {
    try {
      await adminStore.deleteUser(userId)
    } catch (err) {
      console.error('Failed to delete user:', err)
    }
  }
}

const nextPage = () => {
  if (pagination.value.page * pagination.value.limit < pagination.value.total) {
    adminStore.fetchUsers({
      page: pagination.value.page + 1,
      limit: pagination.value.limit,
    })
  }
}

const previousPage = () => {
  if (pagination.value.page > 1) {
    adminStore.fetchUsers({
      page: pagination.value.page - 1,
      limit: pagination.value.limit,
    })
  }
}

const retryFetch = async () => {
  try {
    await adminStore.fetchUsers()
  } catch (err) {
    console.error('Failed to retry:', err)
  }
}

onMounted(async () => {
  try {
    await adminStore.fetchUsers()
  } catch (err) {
    console.error('Failed to load users:', err)
  }
})
</script>
