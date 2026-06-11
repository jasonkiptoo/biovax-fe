/**
 * Alerts Types
 */

export type AlertSeverity = 'high' | 'medium' | 'low'
export type AlertCategory = 'availability' | 'coverage' | 'misinformation' | 'supply'

export interface Alert {
  id: string
  title: string
  description: string
  severity: AlertSeverity
  category: AlertCategory
  timestamp: Date
  region?: string
  actionRequired?: boolean
}

export interface AlertsState {
  alerts: Alert[]
  loading: boolean
  error: string | null
}
