import { createApp } from 'vue'
import { createPinia } from 'pinia'
import VueApexCharts from 'vue3-apexcharts'
import App from './App.vue'
import router from './router'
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
 * Mount app
 */
app.mount('#app')