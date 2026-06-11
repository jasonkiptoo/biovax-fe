import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import LoginView from '../views/LoginView.vue'
import DashboardPage from '../views/DashboardPage.vue'

/**
 * Routes configuration for BioVax Intelligence Dashboard
 */
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { requiresAuth: false, title: 'Login - BioVax Intelligence' },
  },
  {
    path: '/',
    name: 'Overview',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Overview - BioVax Intelligence' },
  },
  {
    path: '/availability',
    name: 'Availability',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Vaccine Availability - BioVax Intelligence' },
  },
  {
    path: '/coverage',
    name: 'Coverage',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Update & Coverage - BioVax Intelligence' },
  },
  {
    path: '/geographic',
    name: 'Geographic',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Geographic View - BioVax Intelligence' },
  },
  {
    path: '/alerts',
    name: 'Alerts',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Alerts & Signals - BioVax Intelligence' },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: DashboardPage,
    meta: { requiresAuth: false, title: 'Settings - BioVax Intelligence' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

/**
 * Create router instance
 */
const router = createRouter({
  history: createWebHistory(),
  routes,
})

/**
 * Navigation guard - Check authentication and update page title
 */
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // Update page title
  if (to.meta.title) {
    document.title = to.meta.title
  } else {
    document.title = 'BioVax Intelligence'
  }

  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    // Redirect to login if not authenticated
    next('/login')
  } else if (to.path === '/login' && authStore.isLoggedIn) {
    // Redirect to dashboard if already logged in
    next('/')
  } else {
    next()
  }
})

export default router
