import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ProfileView from '../views/ProfileView.vue'
import UsersView from '../views/admin/UsersView.vue'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import ExecutiveOverviewDashboard from '../components/dashboard/ExecutiveOverviewDashboard.vue'
import CitizenEngagementDashboard from '../components/dashboard/CitizenEngagementDashboard.vue'
import KnowledgeHubDashboard from '../components/dashboard/KnowledgeHubDashboard.vue'
import AIIntelligenceDashboard from '../components/dashboard/AIIntelligenceDashboard.vue'
import PublicHealthAnalyticsDashboard from '../components/dashboard/PublicHealthAnalyticsDashboard.vue'
import OperationsDashboard from '../components/dashboard/OperationsDashboard.vue'
import InteroperabilityDashboard from '../components/dashboard/InteroperabilityDashboard.vue'
import WhatsAppDashboard from '../components/dashboard/WhatsAppDashboard.vue'
import SMSDashboard from '../components/dashboard/SMSDashboard.vue'
import USSDDashboard from '../components/dashboard/USSDDashboard.vue'
import AdminUsers from '../components/dashboard/AdminUsers.vue'
import ComingSoon from '../components/dashboard/ComingSoon.vue'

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
    path: '/register',
    name: 'Register',
    component: RegisterView,
    meta: { requiresAuth: false, title: 'Register - BioVax Intelligence' },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
    meta: { requiresAuth: true, title: 'My Profile - BioVax Intelligence' },
  },
  {
    path: '/',
    redirect: '/dashboard/executive-overview',
  },
  // Dashboard layout with nested routes
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'executive-overview',
        name: 'ExecutiveOverview',
        component: ExecutiveOverviewDashboard,
        meta: { title: 'Executive Overview - BioVax Intelligence' },
      },
      // Citizen Engagement
      {
        path: 'citizen-engagement',
        name: 'CitizenEngagement',
        component: CitizenEngagementDashboard,
        meta: { title: 'Citizen Engagement - BioVax Intelligence' },
      },
      {
        path: 'citizen-engagement/whatsapp',
        name: 'WhatsAppQueries',
        component: WhatsAppDashboard,
        meta: { title: 'WhatsApp Queries - BioVax Intelligence' },
      },
      {
        path: 'citizen-engagement/ussd',
        name: 'USSDAnalytics',
        component: USSDDashboard,
        meta: { title: 'USSD Analytics - BioVax Intelligence' },
      },
      {
        path: 'citizen-engagement/sms',
        name: 'SMSAnalytics',
        component: SMSDashboard,
        meta: { title: 'SMS Analytics - BioVax Intelligence' },
      },
      // Knowledge Hub
      {
        path: 'knowledge-hub',
        name: 'KnowledgeHub',
        component: KnowledgeHubDashboard,
        meta: { title: 'Knowledge Hub - BioVax Intelligence' },
      },
      {
        path: 'knowledge-hub/content',
        name: 'ContentManagement',
        component: ComingSoon,
        meta: { title: 'Content Management - BioVax Intelligence' },
      },
      {
        path: 'knowledge-hub/review',
        name: 'ReviewWorkflow',
        component: ComingSoon,
        meta: { title: 'Review Workflow - BioVax Intelligence' },
      },
      {
        path: 'knowledge-hub/multilingual',
        name: 'MultilingualContent',
        component: ComingSoon,
        meta: { title: 'Multilingual Content - BioVax Intelligence' },
      },
      // AI Intelligence
      {
        path: 'ai-intelligence',
        name: 'AIIntelligence',
        component: AIIntelligenceDashboard,
        meta: { title: 'AI Intelligence - BioVax Intelligence' },
      },
      {
        path: 'ai-intelligence/classification',
        name: 'ClassificationCenter',
        component: ComingSoon,
        meta: { title: 'Classification Center - BioVax Intelligence' },
      },
      {
        path: 'ai-intelligence/trends',
        name: 'MisinformationTrends',
        component: ComingSoon,
        meta: { title: 'Misinformation Trends - BioVax Intelligence' },
      },
      {
        path: 'ai-intelligence/governance',
        name: 'AIGovernance',
        component: ComingSoon,
        meta: { title: 'AI Governance - BioVax Intelligence' },
      },
      // Public Health Analytics
      {
        path: 'public-health',
        name: 'PublicHealthAnalytics',
        component: PublicHealthAnalyticsDashboard,
        meta: { title: 'Public Health Analytics - BioVax Intelligence' },
      },
      {
        path: 'public-health/coverage',
        name: 'CoverageAnalytics',
        component: ComingSoon,
        meta: { title: 'Coverage Analytics - BioVax Intelligence' },
      },
      {
        path: 'public-health/geographic',
        name: 'GeographicIntelligence',
        component: ComingSoon,
        meta: { title: 'Geographic Intelligence - BioVax Intelligence' },
      },
      {
        path: 'public-health/performance',
        name: 'VaccinePerformance',
        component: ComingSoon,
        meta: { title: 'Vaccine Performance - BioVax Intelligence' },
      },
      // Operations
      {
        path: 'operations',
        name: 'Operations',
        component: OperationsDashboard,
        meta: { title: 'Operations - BioVax Intelligence' },
      },
      {
        path: 'operations/chw',
        name: 'CHWOperations',
        component: ComingSoon,
        meta: { title: 'CHW Operations - BioVax Intelligence' },
      },
      {
        path: 'operations/alerts',
        name: 'AlertsSignals',
        component: ComingSoon,
        meta: { title: 'Alerts & Signals - BioVax Intelligence' },
      },
      {
        path: 'operations/adverse-events',
        name: 'AdverseEvents',
        component: ComingSoon,
        meta: { title: 'Adverse Events - BioVax Intelligence' },
      },
      // Interoperability
      {
        path: 'interoperability',
        name: 'Interoperability',
        component: InteroperabilityDashboard,
        meta: { title: 'Interoperability - BioVax Intelligence' },
      },
      {
        path: 'interoperability/fhir',
        name: 'FHIRExplorer',
        component: ComingSoon,
        meta: { title: 'FHIR Explorer - BioVax Intelligence' },
      },
      {
        path: 'interoperability/dhis2',
        name: 'DHIS2Sync',
        component: ComingSoon,
        meta: { title: 'DHIS2 Sync - BioVax Intelligence' },
      },
      {
        path: 'interoperability/openhim',
        name: 'OpenHIMExchange',
        component: ComingSoon,
        meta: { title: 'OpenHIM Exchange - BioVax Intelligence' },
      },
      // Administration
      {
        path: 'administration/users',
        name: 'AdminUsers',
        component: AdminUsers,
        meta: { title: 'User Management - BioVax Intelligence' },
      },
      {
        path: 'administration/roles',
        name: 'Roles',
        component: ComingSoon,
        meta: { title: 'Roles - BioVax Intelligence' },
      },
      {
        path: 'administration/audit-logs',
        name: 'AuditLogs',
        component: ComingSoon,
        meta: { title: 'Audit Logs - BioVax Intelligence' },
      },
      {
        path: 'profile',
        name: 'DashboardProfile',
        component: ProfileView,
        meta: { title: 'My Profile - BioVax Intelligence' },
      },
    ],
  },
  // Legacy routes for backwards compatibility
  {
    path: '/availability',
    redirect: '/dashboard/citizen-engagement',
  },
  {
    path: '/coverage',
    redirect: '/dashboard/public-health',
  },
  {
    path: '/geographic',
    redirect: '/dashboard/public-health/geographic',
  },
  {
    path: '/alerts',
    redirect: '/dashboard/operations/alerts',
  },
  {
    path: '/settings',
    redirect: '/dashboard/administration',
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard/executive-overview',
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
  // Default to true (protected) unless explicitly set to false
  const requiresAuth = to.meta.requiresAuth !== false

  // User is not authenticated and trying to access protected route
  if (requiresAuth && !authStore.isLoggedIn) {
    // Redirect to login with intended destination
    next({
      name: 'Login',
      query: { redirect: to.fullPath },
    })
  }
  // User is authenticated and trying to access login page
  else if (to.path === '/login' && authStore.isLoggedIn) {
    // Redirect to dashboard
    next('/dashboard/executive-overview')
  }
  // Allow navigation
  else {
    next()
  }
})

export default router
