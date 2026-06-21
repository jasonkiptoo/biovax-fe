<template>
  <div class="flex-1 overflow-hidden flex flex-col">
    <div class="flex-1 overflow-y-auto">
      <div class="p-6">
        <!-- Header -->
        <div class="mb-8 flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
            <p class="text-gray-600 mt-2">Manage platform users and permissions</p>
          </div>
          <button
            @click="showCreateModal = true"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            + Create User
          </button>
        </div>

        <!-- Search and Filters -->
        <div class="mb-6 flex gap-4">
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search users..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            v-model="statusFilter"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <!-- Loading State -->
        <div v-if="usersStore.loading" class="flex justify-center items-center h-64">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>

        <!-- Error State -->
        <div
          v-else-if="usersStore.error"
          class="p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-red-800">{{ usersStore.error }}</p>
        </div>

        <!-- Users Table -->
        <div v-else class="bg-white rounded-lg shadow overflow-hidden">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Organization</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Country</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th class="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50">
                <td class="px-6 py-4">
                  <div class="font-medium text-gray-900">{{ user.firstName }} {{ user.lastName }}</div>
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ user.email }}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ user.organization || '—' }}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ user.country || '—' }}</td>
                <td class="px-6 py-4">
                  <span
                    :class="`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`"
                  >
                    {{ user.status || 'active' }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <button
                    @click="editUser(user)"
                    class="text-blue-600 hover:text-blue-700 mr-4 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    @click="confirmDelete(user)"
                    class="text-red-600 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Empty State -->
          <div v-if="usersStore.users.length === 0" class="p-8 text-center">
            <p class="text-gray-600">No users found</p>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="usersStore.users.length > 0" class="mt-6 flex justify-between items-center">
          <p class="text-sm text-gray-600">
            Showing {{ (usersStore.pagination.currentPage - 1) * usersStore.pagination.limit + 1 }}
            to
            {{ Math.min(usersStore.pagination.currentPage * usersStore.pagination.limit, usersStore.pagination.total) }}
            of {{ usersStore.pagination.total }} users
          </p>
          <div class="flex gap-2">
            <button
              @click="previousPage"
              :disabled="usersStore.pagination.currentPage === 1"
              class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              @click="nextPage"
              :disabled="usersStore.pagination.currentPage >= usersStore.pagination.totalPages"
              class="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create/Edit User Modal -->
    <div v-if="showCreateModal || showEditModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-6">{{ editingUser ? 'Edit User' : 'Create User' }}</h2>

        <form @submit.prevent="submitForm" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <input
              v-model="formData.firstName"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <input
              v-model="formData.lastName"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="formData.email"
              type="email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div v-if="!editingUser">
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="formData.password"
              type="password"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Organization</label>
            <input
              v-model="formData.organization"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <input
              v-model="formData.country"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div class="flex gap-4 pt-6">
            <button
              type="button"
              @click="closeModals"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {{ editingUser ? 'Update' : 'Create' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="showDeleteConfirm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">Delete User?</h2>
        <p class="text-gray-600 mb-6">
          Are you sure you want to delete {{ userToDelete?.firstName }} {{ userToDelete?.lastName }}?
        </p>
        <div class="flex gap-4">
          <button
            @click="showDeleteConfirm = false"
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            @click="deleteUserConfirmed"
            class="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUsersStore } from '@/stores'

const usersStore = useUsersStore()

const searchQuery = ref('')
const statusFilter = ref('')
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showDeleteConfirm = ref(false)
const editingUser = ref(null)
const userToDelete = ref(null)

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  organization: '',
  country: '',
})

const filteredUsers = computed(() => {
  let filtered = usersStore.users

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(
      (u) =>
        u.firstName?.toLowerCase().includes(query) ||
        u.lastName?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query)
    )
  }

  if (statusFilter.value) {
    filtered = filtered.filter((u) => (u.status || 'active') === statusFilter.value)
  }

  return filtered
})

onMounted(() => {
  usersStore.fetchUsers()
})

const editUser = (user) => {
  editingUser.value = user
  formData.value = {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    organization: user.organization,
    country: user.country,
  }
  showEditModal.value = true
}

const confirmDelete = (user) => {
  userToDelete.value = user
  showDeleteConfirm.value = true
}

const deleteUserConfirmed = async () => {
  try {
    await usersStore.deleteUser(userToDelete.value.id)
    showDeleteConfirm.value = false
    userToDelete.value = null
  } catch (error) {
    console.error('Delete failed:', error)
  }
}

const submitForm = async () => {
  try {
    if (editingUser.value) {
      await usersStore.updateUser(editingUser.value.id, formData.value)
    } else {
      await usersStore.createUser(formData.value)
    }
    closeModals()
  } catch (error) {
    console.error('Submit failed:', error)
  }
}

const closeModals = () => {
  showCreateModal.value = false
  showEditModal.value = false
  editingUser.value = null
  formData.value = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    organization: '',
    country: '',
  }
}

const previousPage = () => {
  if (usersStore.pagination.currentPage > 1) {
    usersStore.setCurrentPage(usersStore.pagination.currentPage - 1)
    usersStore.fetchUsers()
  }
}

const nextPage = () => {
  if (usersStore.pagination.currentPage < usersStore.pagination.totalPages) {
    usersStore.setCurrentPage(usersStore.pagination.currentPage + 1)
    usersStore.fetchUsers()
  }
}
</script>
