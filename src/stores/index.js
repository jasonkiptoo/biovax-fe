/**
 * Pinia Stores - Production API Integration
 * Exports all stores for state management
 */

// Authentication
export { useAuthStore } from './auth.store'

// Dashboard
export { useDashboardStore } from './dashboard.store'

// Alerts
export { useAlertsStore } from './alerts.store'

// AI
export { useAIStore } from './ai.store'

// Public Health
export { usePublicHealthStore } from './publicHealth.store'

// Knowledge Hub
export { useKnowledgeHubStore } from './knowledgeHub.store'

// Operations
export { useOperationsStore } from './operations.store'

// Users Management
export { useUsersStore } from './users.store'

// Training
export { useTrainingStore } from './training.store'

// Research
export { useResearchStore } from './research.store'

// Interoperability
export { useInteroperabilityStore } from './interoperability.store'

// Filters
export { useFiltersStore } from './filters.store'

// New modules
export { useWhatsAppStore } from './whatsapp.store'
export { useSMSStore } from './sms.store'
export { useUSSDStore } from './ussd.store'
export { useCitizenEngagementStore } from './citizenEngagement.store'
export { useAdminStore } from './admin.store'
export { useProfileStore } from './profile.store'
export { useThemeStore } from './theme.store'