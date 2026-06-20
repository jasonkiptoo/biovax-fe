# BioVax Frontend API Integration - Quick Reference

## 📥 Common Imports

```typescript
// Stores
import { 
  useAuthStore,
  useDashboardStore,
  useAlertsStore,
  useAIStore,
  usePublicHealthStore,
  useKnowledgeHubStore,
  useOperationsStore
} from '@/stores'

// Types
import type {
  User,
  AuthResponse,
  Metric,
  Alert,
  Classification,
  Facility,
  Article,
  CHW,
  Task,
  Course
} from '@/types/api'

// HTTP Utilities
import { httpUtils } from '@/core/http'
import { API_ENDPOINTS } from '@/core/http/constants'

// Services (rarely needed in components)
import { authService } from '@/services'
```

## 🔐 Authentication

### Login
```typescript
const auth = useAuthStore()
await auth.login(email, password)
// ✓ Tokens stored in localStorage
// ✓ User profile loaded
```

### Check Authentication
```typescript
const auth = useAuthStore()
if (auth.isLoggedIn) {
  // User is authenticated
}
```

### Get Current User
```typescript
const auth = useAuthStore()
const user = auth.currentUser
```

### Logout
```typescript
const auth = useAuthStore()
await auth.logout()
// ✓ Tokens cleared
// ✓ Redirects to login (if router guard set)
```

## 📊 Dashboard

### Load Dashboard
```typescript
const dashboard = useDashboardStore()
await dashboard.fetchAllDashboardData()
```

### Load Individual Data
```typescript
await dashboard.fetchMetrics()
await dashboard.fetchCharts()
await dashboard.fetchRegional()
await dashboard.fetchActivitySummary()
```

### Access Data
```typescript
const metrics = dashboard.getDashboardMetrics
const charts = dashboard.getDashboardCharts
const regional = dashboard.getRegionalData
const activity = dashboard.getActivitySummary
```

## 🚨 Alerts

### Load Alerts
```typescript
const alerts = useAlertsStore()
await alerts.fetchAlerts()
```

### Load with Filters
```typescript
await alerts.fetchAlerts({
  page: 1,
  limit: 10,
  severity: 'high'
})
```

### Access Alerts
```typescript
const allAlerts = alerts.getAllAlerts
const highAlerts = alerts.getHighSeverityAlerts
const bySeverity = alerts.getAlertsBySeverity('high')
```

### Dismiss Alert
```typescript
await alerts.dismissAlert(alertId)
```

## 🧠 AI

### Get Classifications
```typescript
const ai = useAIStore()
await ai.fetchClassifications()
```

### Classify Content
```typescript
const result = await ai.classifyContent({
  content: 'Some text to classify',
  contentType: 'text'
})
```

## 🏥 Public Health

### Load All Public Health Data
```typescript
const ph = usePublicHealthStore()
await Promise.all([
  ph.fetchFacilities(),
  ph.fetchCoverage(),
  ph.fetchVaccines(),
  ph.fetchRegional()
])
```

## 📚 Knowledge Hub

### Get Articles
```typescript
const kb = useKnowledgeHubStore()
await kb.fetchArticles()
```

### Get Single Article
```typescript
await kb.fetchArticle(articleId)
```

### Create Article
```typescript
await kb.createArticle({
  title: 'Article Title',
  content: 'Article content',
  category: 'Vaccines',
  tags: ['vaccine', 'health']
})
```

## 👷 Operations

### Load Operations
```typescript
const ops = useOperationsStore()
await ops.fetchAllOperationsData()
```

### Get Pending Tasks
```typescript
const pending = ops.getPendingTasks
```

## ⚠️ Error Handling

### In Component
```typescript
try {
  await dashboard.fetchAllDashboardData()
} catch (error) {
  const message = httpUtils.getErrorMessage(error)
  console.error(message)
}
```

### In Template
```vue
<div v-if="dashboard.errorMessage" class="error">
  {{ dashboard.errorMessage }}
</div>
```

### Check Error Type
```typescript
import { httpUtils } from '@/core/http'

try {
  await api()
} catch (error) {
  if (httpUtils.isValidationError(error)) {
    const errors = httpUtils.getValidationErrors(error)
  } else if (httpUtils.isAuthError(error)) {
    // Handle auth error
  } else if (httpUtils.isNetworkError(error)) {
    // Handle network error
  }
}
```

## ⏳ Loading States

### In Template
```vue
<div v-if="dashboard.isLoading" class="spinner"></div>
<div v-else-if="dashboard.errorMessage" class="error"></div>
<div v-else class="content"></div>
```

## 📄 Pagination

### Set Page
```typescript
const alerts = useAlertsStore()
alerts.setCurrentPage(2)
await alerts.fetchAlerts()
```

### Set Limit
```typescript
alerts.setLimit(20)
await alerts.fetchAlerts()
```

### Get Pagination Info
```typescript
const { currentPage, totalPages, limit, total } = alerts.getPagination
```

## 🔍 Filters

### Set Filter
```typescript
const alerts = useAlertsStore()
alerts.setSeverityFilter('high')
await alerts.fetchAlerts()
```

## 🎯 Component Template Pattern

```vue
<template>
  <div v-if="store.isLoading">Loading...</div>
  <div v-else-if="store.errorMessage" class="error">
    {{ store.errorMessage }}
  </div>
  <div v-else>
    <!-- Your content here -->
  </div>
</template>

<script setup>
import { useXxxStore } from '@/stores'

const store = useXxxStore()

// Load on mount
import { onMounted } from 'vue'
onMounted(async () => {
  try {
    await store.fetch()
  } catch (error) {
    console.error(error)
  }
})
</script>
```

## 🚫 What NOT To Do

```typescript
// ❌ DON'T call axios directly
import axiosInstance from '@/core/http/axios'
await axiosInstance.get('/api/data')

// ❌ DON'T call services directly (use stores)
import { dashboardService } from '@/services'
await dashboardService.getMetrics()

// ❌ DON'T use fetch API
fetch('/api/data')

// ❌ DON'T manipulate tokens directly
localStorage.setItem('token', token)

// ❌ DON'T make API calls in store initialization
// Make them in actions only
```

## ✅ Best Practices

```typescript
// ✅ DO use stores in components
const dashboard = useDashboardStore()
await dashboard.fetchAllDashboardData()

// ✅ DO handle all states
if (isLoading) { /* ... */ }
if (errorMessage) { /* ... */ }
if (data) { /* ... */ }

// ✅ DO use TypeScript types
import type { Metric } from '@/types/api'
const metric: Metric = { ... }

// ✅ DO parallel load when possible
await Promise.all([
  dashboard.fetchMetrics(),
  alerts.fetchAlerts()
])

// ✅ DO clear error when retrying
store.clearError()
await store.fetch()
```

## 🔗 API Base URL

Set in `.env.local`:
```
VITE_API_URL=http://localhost:8000/api/v1
```

## 🧯 Troubleshooting

| Issue | Solution |
|-------|----------|
| 401 errors | Check refresh token, API_URL, backend status |
| CORS errors | Configure backend CORS headers |
| Types not resolving | Run `npm run type-check` |
| Tokens not persisting | Check localStorage enabled |
| Store not updating | Check you're using getters, not state directly |

## 📖 Documentation Files

- `API_INTEGRATION_GUIDE.md` - Full setup guide
- `ARCHITECTURE.md` - Architecture patterns
- `IMPLEMENTATION_COMPLETE.md` - What was created
- `src/components/examples/DashboardExample.vue` - Working example

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: Production Ready ✅
