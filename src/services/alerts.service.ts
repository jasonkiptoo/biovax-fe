/**
 * Alerts Service
 * Handles alerts-related API calls
 */

import axios from 'axios'
import type { Alert } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class AlertsService {
  /**
   * Fetch all alerts
   */
  async fetchAlerts(filters?: Record<string, any>): Promise<Alert[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/alerts`, { params: filters })
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching alerts:', error)
      return this.getMockAlerts()
    }
  }

  /**
   * Fetch high priority alerts only
   */
  async fetchHighPriorityAlerts(): Promise<Alert[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/alerts?severity=high`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching high priority alerts:', error)
      return this.getMockAlerts().filter((a) => a.severity === 'high')
    }
  }

  /**
   * Dismiss an alert
   */
  async dismissAlert(alertId: string): Promise<void> {
    try {
      await axios.put(`${API_BASE_URL}/alerts/${alertId}/dismiss`)
    } catch (error) {
      console.error('Error dismissing alert:', error)
    }
  }

  /**
   * Mock data generator
   */
  private getMockAlerts(): Alert[] {
    return [
      {
        id: '1',
        title: 'Slide in misinformation in Northern Region',
        description:
          'Social media data shows a spike in vaccine hesitancy misinformation in Northern Region',
        severity: 'high',
        category: 'misinformation',
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        region: 'Northern Region',
        actionRequired: true,
      },
      {
        id: '2',
        title: 'Low stock of BCG vaccine in 5 districts',
        description: 'Insufficient stock levels reported in Southern Africa region',
        severity: 'medium',
        category: 'supply',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        region: 'Southern Africa',
        actionRequired: false,
      },
      {
        id: '3',
        title: 'Dip in uptake among 18-35 age group in West Africa',
        description:
          'Vaccination uptake decreased 7% among young adults in West Africa',
        severity: 'medium',
        category: 'coverage',
        timestamp: new Date(Date.now() - 1 * 60 * 1000),
        region: 'West Africa',
        actionRequired: false,
      },
      {
        id: '4',
        title: 'Increase in adverse event reports in Central Africa',
        description: 'Post-vaccination adverse event reports increased 15% compared to baseline',
        severity: 'low',
        category: 'availability',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        region: 'Central Africa',
        actionRequired: false,
      },
    ]
  }
}

export const alertsService = new AlertsService()
