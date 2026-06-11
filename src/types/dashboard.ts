/**
 * Dashboard Types
 */

export interface Metric {
  title: string
  value: string | number
  icon: string
  trend: number
  trendLabel: string
  lastUpdated: string
  color: 'primary' | 'success' | 'warning' | 'danger'
}

export interface ChartData {
  categories: string[]
  series: Array<{
    name: string
    data: number[]
    color?: string
  }>
}

export interface RegionalData {
  region: string
  availability: number
  trend: number
}

export interface VaccineData {
  name: string
  availability: number
  stockStatus: 'Adequate' | 'Moderate' | 'Low'
}

export interface DemographicData {
  ageGroup: string
  percentage: number
  color?: string
}

export interface DashboardState {
  metrics: Metric[]
  charts: Record<string, ChartData>
  regionalData: RegionalData[]
  vaccineData: VaccineData[]
  demographicData: DemographicData[]
  loading: boolean
  error: string | null
  lastUpdated: Date | null
}
