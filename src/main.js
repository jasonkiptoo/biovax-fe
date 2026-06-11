import { createApp } from 'vue'
import { createPinia } from 'pinia'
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
 * Mount app
 */
app.mount('#app')
