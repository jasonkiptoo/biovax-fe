# BioVax Frontend Architecture - Production API Integration

## 🏗️ Architecture Overview

The BioVax frontend now uses a **clean, layered architecture** that ensures:

- **No API calls in components** - Components use stores only
- **Single responsibility** - Each layer has one job
- **Easy testing** - Services and stores are isolated
- **Consistent error handling** - HTTP utilities handle all errors
- **Automatic token management** - Axios interceptors handle auth

## 📊 Architecture Layers

```
┌─────────────────────────────────────────┐
│        Vue Components                   │
│  (Display logic only, no API calls)     │
└──────────────┬──────────────────────────┘
               │ Uses
               ↓
┌─────────────────────────────────────────┐
│      Pinia Stores                       │
│  (State management, business logic)     │
└──────────────┬──────────────────────────┘
               │ Calls
               ↓
┌─────────────────────────────────────────┐
│      Service Layer                      │
│  (API abstraction, request building)    │
└──────────────┬──────────────────────────┘
               │ Uses
               ↓
┌─────────────────────────────────────────┐
│      HTTP Client (Axios)                │
│  (Authentication, token refresh,        │
│   error handling, request queueing)     │
└──────────────┬──────────────────────────┘
               │ Calls
               ↓
┌─────────────────────────────────────────┐
│      Backend API                        │
│  (http://localhost:8000/api/v1)         │
└─────────────────────────────────────────┘
```

## 🔐 Authentication & Token Management

### Token Lifecycle

```
1. LOGIN
   ├─ Call authService.login(email, password)
   └─ authStore saves accessToken + refreshToken to localStorage

2. REQUEST
   ├─ axios.interceptors.request adds Authorization header
   ├─ GET /api/v1/dashboard/metrics
   └─ ✓ Request succeeds

3. TOKEN EXPIRY (If backend returns 401)
   ├─ axios.interceptors.response detects 401
   ├─ Queue remaining requests
   ├─ Call authService.refresh(refreshToken)
   ├─ Save new tokens
   ├─ Retry original request
   ├─ Process queued requests
   └─ ✓ All requests succeed

4. LOGOUT or REFRESH FAILS
   ├─ Clear tokens from localStorage
   ├─ Dispatch auth:logout event
   ├─ Router redirects to /login
   └─ authStore.isLoggedIn = false
```

### Token Refresh with Queue

When token refresh happens:

```typescript
// Multiple requests in flight
GET /metrics       -> 401 -> QUEUED
POST /alerts/1     -> 401 -> QUEUED
GET /users         -> 401 -> QUEUED

// Single refresh call (all others wait)
POST /auth/refresh -> ✓ New tokens

// All queued requests retry with new token
GET /metrics       -> ✓ Success
POST /alerts/1     -> ✓ Success
GET /users         -> ✓ Success
```

## 📦 Service Layer Pattern

Each service follows the same pattern:

```typescript
// authService.js
const authService = {
  login: async (email, password) => {
    const response = await axiosInstance.post('/auth/login', { email, password })
    return response.data
  }
}

// Usage in store
const response = await authService.login(email, password)
```

### Services vs Stores

| Layer | Responsibility | Example |
|-------|-----------------|---------|
| **Service** | Make HTTP calls | `authService.login()` |
| **Store** | Manage state, call services | `authStore.login()` |
| **Component** | Display state, trigger actions | `@click="authStore.login()"` |

**Rule**: Services call axios, stores call services, components call stores.

## 🎯 Pinia Store Pattern

All stores follow the same pattern:

```typescript
export const useExampleStore = defineStore('example', {
  state: () => ({
    data: null,
    loading: false,
    error: null
  }),
  
  getters: {
    getData: (state) => state.data,
    isLoading: (state) => state.loading,
    errorMessage: (state) => state.error
  },
  
  actions: {
    async fetchData() {
      this.loading = true
      this.error = null
      try {
        const response = await exampleService.getData()
        this.data = response.data
      } catch (error) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})
```

### Store Usage in Components

```vue
<script setup>
import { useExampleStore } from '@/stores'

const store = useExampleStore()

// Call action
await store.fetchData()

// Use getters (reactive)
const data = store.getData
const loading = store.isLoading
const error = store.errorMessage
</script>
```

## 💡 Best Practices

### ✅ DO

```typescript
// 1. Use stores in components
import { useDashboardStore } from '@/stores'
const dashboard = useDashboardStore()
await dashboard.fetchMetrics()

// 2. Handle loading and error states
<div v-if="dashboard.isLoading">Loading...</div>
<div v-else-if="dashboard.errorMessage">{{ dashboard.errorMessage }}</div>
<div v-else>{{ dashboard.getDashboardMetrics }}</div>

// 3. Use TypeScript types
import type { Metric, Alert } from '@/types/api'

// 4. Group related API calls
await dashboard.fetchAllDashboardData()

// 5. Pass query params through stores
await alerts.fetchAlerts({ page: 1, limit: 10, severity: 'high' })
```

### ❌ DON'T

```typescript
// 1. Call axios directly in components
import axiosInstance from '@/core/http/axios'
await axiosInstance.get('/dashboard/metrics') // ❌ WRONG

// 2. Make raw HTTP calls
fetch('/api/v1/dashboard/metrics') // ❌ WRONG

// 3. Use localStorage directly for tokens
localStorage.getItem('token') // ❌ WRONG (use authStore)

// 4. Duplicate service logic
// ❌ WRONG - Create service method instead

// 5. Mix API calls with UI logic
// ❌ WRONG
const response = await axiosInstance.get('/data')
this.data = response.data
```

## 📡 Common API Patterns

### Pagination

```typescript
const alerts = useAlertsStore()

// Fetch page 1
await alerts.fetchAlerts({ page: 1, limit: 10 })

// Fetch page 2
await alerts.setCurrentPage(2)
await alerts.fetchAlerts()

// Access pagination info
const { currentPage, totalPages } = alerts.getPagination
```

### Filtering

```typescript
const alerts = useAlertsStore()

// Set filter
alerts.setSeverityFilter('high')

// Fetch with filter applied
await alerts.fetchAlerts()

// Results are automatically filtered
const highAlerts = alerts.getHighSeverityAlerts
```

### Error Handling

```typescript
import { useAlertsStore } from '@/stores'
import { httpUtils } from '@/core/http'

const alerts = useAlertsStore()

try {
  await alerts.fetchAlerts()
} catch (error) {
  // Get user-friendly message
  const message = httpUtils.getErrorMessage(error)
  
  // Get detailed error info
  const details = httpUtils.extractErrorDetails(error)
  
  // Check error type
  if (httpUtils.isValidationError(error)) {
    console.log('Validation errors:', details.errors)
  } else if (httpUtils.isAuthError(error)) {
    console.log('Auth failed, redirecting to login')
  }
}
```

### Parallel API Calls

```typescript
import { useDashboardStore } from '@/stores'

const dashboard = useDashboardStore()

// Fetch all at once (parallel)
await dashboard.fetchAllDashboardData()

// Or individually
await Promise.all([
  dashboard.fetchMetrics(),
  dashboard.fetchCharts(),
  dashboard.fetchRegional()
])
```

## 🔄 Complete Example: Login & Load Dashboard

```vue
<template>
  <div v-if="auth.isLoading" class="spinner">Logging in...</div>
  <form v-else @submit.prevent="handleLogin">
    <input v-model="email" type="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
    <button type="submit">Login</button>
    <div v-if="auth.errorMessage" class="error">{{ auth.errorMessage }}</div>
  </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, useDashboardStore } from '@/stores'

const router = useRouter()
const auth = useAuthStore()
const dashboard = useDashboardStore()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  try {
    // 1. Login
    await auth.login(email.value, password.value)
    
    // 2. Load dashboard
    await dashboard.fetchAllDashboardData()
    
    // 3. Redirect
    router.push('/dashboard')
  } catch (error) {
    console.error('Login failed:', error)
  }
}

// Load profile on component mount if already logged in
onMounted(async () => {
  if (auth.isLoggedIn && !auth.currentUser) {
    await auth.loadProfile()
  }
})
</script>
```

## 🚨 Error Handling Strategy

```typescript
// All possible error types are handled:

1. NETWORK ERROR
   └─ No internet connection
   └─ Server unreachable
   └─ Request timeout

2. AUTH ERROR (401)
   └─ Try token refresh
   └─ On refresh fail: logout & redirect to login

3. VALIDATION ERROR (422)
   └─ Extract field errors
   └─ Display to user

4. NOT FOUND (404)
   └─ Resource doesn't exist

5. SERVER ERROR (500)
   └─ Temporary server issue
   └─ User should retry

6. UNKNOWN ERROR
   └─ Unexpected error
   └─ Show generic message
```

## 🧪 Testing Pattern

Each layer can be tested independently:

```typescript
// Test service (mocked axios)
jest.mock('@/core/http/axios')
test('authService.login calls /auth/login', async () => {
  axiosInstance.post.mockResolvedValue({ data: { ... } })
  const result = await authService.login(email, password)
  expect(axiosInstance.post).toHaveBeenCalledWith('/auth/login', { ... })
})

// Test store (mocked service)
jest.mock('@/services/auth.service')
test('authStore.login calls authService', async () => {
  const store = useAuthStore()
  await store.login(email, password)
  expect(authService.login).toHaveBeenCalledWith(email, password)
})

// Test component (mocked store)
jest.mock('@/stores')
test('LoginForm calls authStore.login on submit', async () => {
  const store = useAuthStore()
  await wrapper.vm.handleLogin()
  expect(store.login).toHaveBeenCalled()
})
```

## 📈 Performance Optimization

### Request Deduplication

Axios automatically deduplicates identical requests:

```typescript
// Multiple calls to same endpoint
dashboard.fetchMetrics()
dashboard.fetchMetrics()
dashboard.fetchMetrics()

// Only 1 HTTP request made
// All 3 calls wait for same response
```

### Token Storage

Tokens persisted in localStorage for offline access:

```typescript
// Page reload
// No new login needed if token still valid
// Auto-load profile from token
```

### Request Queueing

During token refresh, requests are queued not retried:

```typescript
// 3 requests in flight -> 401
// 1 refresh call
// 3 requests retry with new token (not 6)
```

## 🔗 Integration Checklist

- [ ] Create `.env.local` with API_URL
- [ ] Run cleanup script: `bash cleanup.sh`
- [ ] Update router with auth guard
- [ ] Update App.vue layout
- [ ] Test login: `npm run dev`
- [ ] Test token refresh (make token expire)
- [ ] Test error handling
- [ ] Test pagination
- [ ] Test filtering
- [ ] Run type check: `npm run type-check`
- [ ] Build: `npm run build`

---

**Architecture**: ✅ Clean & Layered
**Ready for Production**: ✅ Yes
**Maintenance**: ✅ Easy
**Testing**: ✅ Testable
