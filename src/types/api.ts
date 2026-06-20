/**
 * API Response Types
 */

export interface ApiResponse<T = any> {
  status: string
  message?: string
  data?: T
  error?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T = any> {
  items: T[]
  pagination: {
    currentPage: number
    totalPages: number
    limit: number
    total: number
  }
}

/**
 * Authentication Types
 */

export interface User {
  id: string
  email: string
  name: string
  role: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterPayload extends AuthCredentials {
  name: string
  confirmPassword: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface RefreshTokenPayload {
  refreshToken: string
}

/**
 * Dashboard Types
 */

export interface Metric {
  id: string
  title: string
  value: number | string
  unit?: string
  trend?: number
  trendLabel?: string
  color?: string
  icon?: string
}

export interface ChartData {
  label: string
  value: number
}

export interface Alert {
  id: string
  title: string
  message: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  category: string
  createdAt: string
  dismissedAt?: string
}

export interface RegionalData {
  region: string
  value: number
  percentage?: number
}

export interface ActivitySummary {
  date: string
  activeUsers: number
  newUsers: number
  totalInteractions: number
}

/**
 * AI Types
 */

export interface Classification {
  id: string
  content: string
  classification: string
  confidence: number
  createdAt: string
}

export interface Misinformation {
  id: string
  content: string
  source: string
  severity: 'low' | 'medium' | 'high'
  detectedAt: string
}

export interface ClassifyRequest {
  content: string
  contentType?: string
}

export interface ClassifyResponse {
  classification: string
  confidence: number
  details?: any
}

/**
 * Public Health Types
 */

export interface Facility {
  id: string
  name: string
  type: string
  region: string
  location: {
    latitude: number
    longitude: number
  }
  vaccinesAvailable: string[]
  capacity: number
  currentStock: number
}

export interface CoverageData {
  region: string
  coverage: number
  population: number
  vaccinated: number
  target: number
}

export interface Vaccine {
  id: string
  name: string
  type: string
  manufacturer: string
  dose: string
  batch: string
  expiryDate: string
  quantity: number
}

/**
 * Knowledge Hub Types
 */

export interface Article {
  id: string
  title: string
  content: string
  author: string
  category: string
  tags: string[]
  published: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface CreateArticlePayload {
  title: string
  content: string
  category: string
  tags: string[]
}

/**
 * Operations Types
 */

export interface CHW {
  id: string
  name: string
  email: string
  phone: string
  region: string
  facility: string
  status: 'active' | 'inactive' | 'on-leave'
  lastSeen: string
}

export interface Task {
  id: string
  title: string
  description: string
  assignedTo: string
  status: 'pending' | 'in-progress' | 'completed'
  dueDate: string
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
}

/**
 * Training Types
 */

export interface Course {
  id: string
  title: string
  description: string
  duration: number
  provider: string
  level: 'beginner' | 'intermediate' | 'advanced'
  createdAt: string
}

export interface EnrollmentPayload {
  courseId: string
  userId: string
}

export interface Certificate {
  id: string
  courseId: string
  userId: string
  issuedAt: string
  expiresAt?: string
}

/**
 * Research Types
 */

export interface Project {
  id: string
  title: string
  description: string
  principal_investigator: string
  status: 'active' | 'completed' | 'planned'
  startDate: string
  endDate?: string
}

export interface Publication {
  id: string
  title: string
  authors: string[]
  journal: string
  publishedAt: string
  url?: string
}

/**
 * Interoperability Types
 */

export interface FHIRSyncPayload {
  resourceType: string
  data: any[]
}

export interface DHIS2Status {
  isConnected: boolean
  lastSync: string
  recordsSync: number
  status: 'healthy' | 'degraded' | 'offline'
}

/**
 * Error Response Types
 */

export interface ErrorResponse {
  status: string
  message: string
  error: string
  errors?: Record<string, string[]>
  timestamp?: string
}

/**
 * Query Parameters
 */

export interface PaginationParams {
  page?: number
  limit?: number
}

export interface AlertsFilterParams extends PaginationParams {
  severity?: 'low' | 'medium' | 'high' | 'critical'
  category?: string
  startDate?: string
  endDate?: string
}
