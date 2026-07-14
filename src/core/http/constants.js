/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
}

/**
 * API Base URL from environment
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://biovax-be.onrender.com/api/v1'

/**
 * Request timeout in milliseconds
 */
export const REQUEST_TIMEOUT = 30000

/**
 * Token storage keys
 */
export const TOKEN_KEYS = {
  ACCESS_TOKEN: 'biovax_access_token',
  REFRESH_TOKEN: 'biovax_refresh_token',
  USER: 'biovax_user',
}

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  // Auth
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGIN: '/auth/login',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_PROFILE: '/auth/profile',

  // Users
  USERS: '/users',
  USERS_BY_ID: '/users/:id',

  // Dashboard
  DASHBOARD_METRICS: '/dashboard/metrics',
  DASHBOARD_CHARTS: '/dashboard/charts',
  DASHBOARD_REGIONAL: '/dashboard/regional',
  DASHBOARD_ACTIVITY: '/dashboard/activity-summary',

  // Alerts
  ALERTS: '/alerts',
  ALERTS_DISMISS: '/alerts/:id/dismiss',

  // AI
  AI_CLASSIFICATIONS: '/ai/classifications',
  AI_MISINFORMATION: '/ai/misinformation',
  AI_CLASSIFY: '/ai/classify',

  // Public Health
  PUBLIC_HEALTH_FACILITIES: '/public-health/facilities',
  PUBLIC_HEALTH_COVERAGE: '/public-health/coverage',
  PUBLIC_HEALTH_VACCINES: '/public-health/vaccines',
  PUBLIC_HEALTH_REGIONAL: '/public-health/regional',

  // Knowledge Hub
  KNOWLEDGE_ARTICLES: '/knowledge/articles',
  KNOWLEDGE_ARTICLES_BY_ID: '/knowledge/articles/:id',

  // Interoperability
  INTEROP_FHIR_SYNC: '/interoperability/fhir/sync',
  INTEROP_DHIS2_STATUS: '/interoperability/dhis2/status',

  // Operations
  OPERATIONS_CHWS: '/operations/chws',
  OPERATIONS_TASKS: '/operations/tasks',
  OPERATIONS_ALERTS: '/operations/alerts',

  // Training
  TRAINING_COURSES: '/training/courses',
  TRAINING_ENROLL: '/training/enroll',
  TRAINING_CERTIFICATES: '/training/certificates',

  // Research
  RESEARCH_PROJECTS: '/research/projects',
  RESEARCH_PUBLICATIONS: '/research/publications',
}

/**
 * Error Messages
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNAUTHORIZED: 'Unauthorized. Please log in.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Validation error. Please check your input.',
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
}
