# BioVax Frontend - Developer Quick Reference

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Backend API running at `http://localhost:8000/api/v1`

### Setup
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npm run type-check

# Build
npm run build
```

**App URL**: http://localhost:5174  
**Test Credentials**: kiptoo@gmail.com / test@13

---

## 📐 Architecture Overview

```
Component (Vue)
    ↓
    Calls → Store (Pinia)
              ↓
              Calls → Service (API wrapper)
                        ↓
                        Calls → Axios (HTTP client)
                                ↓
                                Makes → Request to Backend API
```

**Golden Rule**: No direct API calls in components!

---

## 🏗️ File Organization

### Adding a New Store
**File**: `src/stores/module.store.js`

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as moduleService from '@/services/module.service'

export const useModuleStore = defineStore('module', () => {
  // State
  const items = ref([])
  const currentItem = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const itemCount = computed(() => items.value.length)

  // Actions
  const fetchItems = async () => {
    loading.value = true
    error.value = null
    try {
      items.value = await moduleService.getItems()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    currentItem,
    loading,
    error,
    itemCount,
    fetchItems,
  }
})
```

**Don't forget**: Export in `src/stores/index.js`
```javascript
export { useModuleStore } from './module.store'
```

### Adding a New Service
**File**: `src/services/module.service.js`

```javascript
import axiosInstance from '@/core/http/axios'

export const getItems = async (params = {}) => {
  try {
    const { data } = await axiosInstance.get('/module', { params })
    return data
  } catch (error) {
    console.error('Failed to fetch items:', error)
    throw error
  }
}

export const getItemById = async (id) => {
  const { data } = await axiosInstance.get(`/module/${id}`)
  return data
}

export const createItem = async (payload) => {
  const { data } = await axiosInstance.post('/module', payload)
  return data
}

export const updateItem = async (id, payload) => {
  const { data } = await axiosInstance.put(`/module/${id}`, payload)
  return data
}

export const deleteItem = async (id) => {
  await axiosInstance.delete(`/module/${id}`)
}
```

**Don't forget**: Export in `src/services/index.ts`
```typescript
export * as moduleService from './module.service'
```

### Creating a New View
**File**: `src/views/Module/Index.vue`

```vue
<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Module Name</h1>
    
    <div v-if="store.loading" class="flex items-center justify-center h-64">
      <LoadingSpinner />
    </div>

    <div v-else-if="store.error" class="p-4 bg-red-100 text-red-700 rounded">
      {{ store.error }}
    </div>

    <div v-else>
      <!-- Your content here -->
    </div>
  </div>
</template>

<script setup>
import { useModuleStore } from '@/stores'
import { onMounted } from 'vue'

const store = useModuleStore()

onMounted(async () => {
  await store.fetchItems()
})
</script>
```

**Don't forget**: Add route in `src/router/index.js`
```javascript
{
  path: 'module',
  name: 'ModuleName',
  component: () => import('../views/Module/Index.vue'),
  meta: { title: 'Module - BioVax Intelligence' }
}
```

---

## 🔑 Key Files & What They Do

| File | Purpose | When to Modify |
|------|---------|--------|
| `.env.local` | API URL configuration | Change backend URL |
| `src/router/index.js` | Route definitions & auth guards | Add new pages/routes |
| `src/stores/auth.store.js` | User auth state | Fix auth logic |
| `src/core/http/axios.js` | HTTP interceptors & config | Modify request/response handling |
| `src/services/*/service.js` | API endpoints | Add API calls |
| `src/stores/*.store.js` | Business logic state | Add store actions |
| `src/views/*.vue` | Page components | Create pages |
| `tailwind.config.js` | Styling configuration | Modify colors/themes |

---

## 🔐 Authentication Flow

### How Login Works
1. User enters email/password in LoginView.vue
2. Component calls `authStore.login(email, password)`
3. Store calls `authService.login(email, password)`
4. Service makes POST request: `POST /auth/login {email, password}`
5. Backend returns: `{accessToken, refreshToken, user}`
6. Store saves tokens to localStorage with keys:
   - `biovax_access_token`
   - `biovax_refresh_token`
7. Store updates `isAuthenticated` to true
8. Component redirects to dashboard

### How Protected Routes Work
1. User tries to access `/dashboard/...`
2. Router.beforeEach() guard checks `authStore.isLoggedIn`
3. If not logged in, redirect to `/login?redirect=/dashboard/...`
4. After successful login, app navigates to preserved redirect URL
5. Axios request interceptor automatically adds auth header: `Authorization: Bearer {accessToken}`

### How Token Refresh Works (Automatic)
1. Backend returns 401 Unauthorized
2. Axios response interceptor catches 401
3. Interceptor calls `POST /auth/refresh {refreshToken}`
4. Backend returns new accessToken
5. Interceptor retries original request with new token
6. If refresh fails, user is logged out

---

## 🛠️ Common Tasks

### Debugging API Calls
```javascript
// In your browser console
localStorage.getItem('biovax_access_token') // View current token
localStorage.removeItem('biovax_access_token') // Force logout

// In Network tab of DevTools
// Look for requests to http://localhost:8000/api/v1/*
// Check Authorization header in Request Headers
// Check response status and data
```

### Adding Loading States
```vue
<div v-if="store.loading" class="flex items-center justify-center h-64">
  <LoadingSpinner />
</div>
<div v-else-if="store.error" class="p-4 bg-red-100 text-red-700 rounded">
  {{ store.error }}
</div>
<div v-else>
  <!-- Your content -->
</div>
```

### Adding Error Handling
```javascript
try {
  await store.fetchItems()
  // Success - show success message or redirect
  toast.success('Items loaded successfully')
} catch (error) {
  // Error - already in store.error
  console.error('Failed:', error)
  toast.error(store.error || 'An error occurred')
}
```

### Adding a Modal
```vue
<BaseModal
  :is-open="showModal"
  title="Create Item"
  @close="showModal = false"
>
  <form @submit.prevent="handleSubmit">
    <input v-model="formData.name" placeholder="Name" />
    <button type="submit">Create</button>
  </form>
</BaseModal>
```

### Adding Pagination
```vue
<div class="flex gap-2">
  <button 
    @click="store.previousPage()"
    :disabled="store.pagination.currentPage === 1"
  >
    Previous
  </button>
  <span>Page {{ store.pagination.currentPage }} of {{ store.pagination.totalPages }}</span>
  <button
    @click="store.nextPage()"
    :disabled="store.pagination.currentPage === store.pagination.totalPages"
  >
    Next
  </button>
</div>
```

### Adding Search/Filter
```vue
<input
  v-model="searchQuery"
  placeholder="Search..."
  @input="store.setSearchFilter(searchQuery)"
/>

<select v-model="selectedStatus" @change="store.setStatusFilter(selectedStatus)">
  <option value="">All</option>
  <option value="active">Active</option>
  <option value="inactive">Inactive</option>
</select>
```

---

## 📦 Component Library

### Pre-built Components

**LoadingSpinner.vue**
```vue
<LoadingSpinner />
<!-- Shows animated loading spinner -->
```

**EmptyState.vue**
```vue
<EmptyState 
  title="No items"
  description="Try adjusting your filters"
  icon="inbox"
/>
```

**Toast.vue** (Usage via composable)
```javascript
import { useToast } from '@/composables'

const toast = useToast()
toast.success('Operation successful!')
toast.error('Something went wrong')
toast.info('Information message')
```

**AppButton.vue**
```vue
<AppButton 
  variant="primary"
  size="lg"
  @click="handleClick"
>
  Click Me
</AppButton>
<!-- Variants: primary, secondary, danger -->
<!-- Sizes: sm, md, lg -->
```

**AppInput.vue**
```vue
<AppInput
  v-model="email"
  type="email"
  placeholder="Enter email"
  required
/>
```

**ConfirmDialog.vue**
```vue
<ConfirmDialog
  :is-open="showConfirm"
  title="Confirm Action"
  message="Are you sure?"
  @confirm="handleConfirm"
  @cancel="showConfirm = false"
/>
```

---

## 🎯 Best Practices

### ✅ DO
- Use `<script setup>` syntax for components
- Store complex logic in stores, not components
- Handle loading and error states
- Use proper TypeScript types
- Use Tailwind utility classes
- Keep components focused and reusable
- Add proper accessibility attributes
- Use semantic HTML

### ❌ DON'T
- Make API calls directly in components
- Store API data in component state when it should be in a store
- Use localStorage directly (use stores instead)
- Ignore error states
- Create duplicate code (use components)
- Use inline styles (use Tailwind)
- Skip loading states
- Use `var` (use `const`/`let`)

---

## 🔗 Environment Variables

### Available Variables
- `VITE_API_URL` - Backend API base URL (must include /api/v1)
- `VITE_APP_NAME` - Application display name

### Usage in Code
```javascript
// Access environment variables
const apiUrl = import.meta.env.VITE_API_URL
const appName = import.meta.env.VITE_APP_NAME

console.log(apiUrl) // http://localhost:8000/api/v1
console.log(appName) // BioVax Intelligence
```

### Important
- Variables MUST start with `VITE_` to be accessible in client code
- `.env.local` overrides `.env`
- Never commit sensitive data to .env
- Use .env.example for template

---

## 📊 Debugging

### Check Store State
```javascript
// In Vue DevTools (F12 → Pinia tab)
// View all store state, mutations, and actions
// Inspect individual store state
const { useAuthStore } = require('@/stores')
const authStore = useAuthStore()
console.log(authStore.user)
console.log(authStore.isLoggedIn)
```

### Check Network Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Make a request
4. Click request in list
5. Check Request/Response tabs

### Check Console Logs
```javascript
// In components/stores
console.log('Debug message:', data)
console.error('Error:', error)
console.warn('Warning:', issue)
```

### Common Issues

**"Cannot find module '@/stores'"**
- Solution: Make sure store is exported in `src/stores/index.js`

**"Axios 401 Unauthorized"**
- Solution: Check if token is in localStorage, if backend is returning 401 correctly

**"CORS error"**
- Solution: Backend not running or CORS not configured on backend

**"Store not reactive"**
- Solution: Always use `ref()` for state in stores, access with `.value` in actions

---

## 📚 File Templates

### Store Template
```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as service from '@/services/module.service'

export const useModuleStore = defineStore('module', () => {
  // State
  const items = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const itemCount = computed(() => items.value.length)

  // Actions
  const fetchItems = async () => {
    loading.value = true
    error.value = null
    try {
      items.value = await service.getItems()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { items, loading, error, itemCount, fetchItems }
})
```

### Service Template
```javascript
import axiosInstance from '@/core/http/axios'

export const getItems = async (params = {}) => {
  const { data } = await axiosInstance.get('/module', { params })
  return data
}
```

### View Template
```vue
<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Title</h1>
    <!-- Content here -->
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useModuleStore } from '@/stores'

const store = useModuleStore()

onMounted(async () => {
  await store.fetchItems()
})
</script>
```

---

## 🚨 Emergency Fixes

### App Won't Start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Stuck on Login Page
```javascript
// In browser console:
localStorage.clear()
location.reload()
```

### API Requests Failing
1. Check `.env.local` has correct `VITE_API_URL`
2. Verify backend is running: `curl http://localhost:8000/api/v1/health`
3. Check Network tab for request details
4. Check auth token: `localStorage.getItem('biovax_access_token')`

---

## 📞 Support

**For API endpoint documentation**: See backend README  
**For Pinia docs**: https://pinia.vuejs.org/  
**For Vue 3 docs**: https://vuejs.org/  
**For Tailwind docs**: https://tailwindcss.com/

---

**Last Updated**: 2026-06-20  
**Maintained By**: Development Team  
**Version**: 1.0.0
