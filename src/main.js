import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VueApexCharts from 'vue3-apexcharts'
import App from './App.vue'
import router from './router'
import { useAuthStore, useThemeStore } from './stores'
import './style.css'

/**
 * Create Vue app instance
 */
const app = createApp(App)

/**
 * Create Pinia instance for state management
 */
const pinia = createPinia()

/**
 * Register Pinia and Router
 */
app.use(pinia)
app.use(router)

/**
 * Register ApexCharts
 */
app.use(VueApexCharts)
app.component('apexchart', VueApexCharts)

/**
 * Apply persisted theme as early as possible
 */
const themeStore = useThemeStore()
themeStore.initTheme()

/**
 * Setup authentication event listeners
 * Listen for logout events from axios interceptor
 */
window.addEventListener('auth:logout', async () => {
  const authStore = useAuthStore()
  authStore.clearAuth()
  router.push('/login')
})

/**
 * Mount app
 */
app.mount('#app')