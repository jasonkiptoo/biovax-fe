/**
 * Dashboard Service
 * Handles all dashboard-related API calls
 */

import axios from 'axios'
import type { Metric, ChartData, RegionalData, VaccineData, DemographicData } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class DashboardService {
  /**
   * Fetch all metrics
   */
  async fetchMetrics(): Promise<Metric[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/metrics`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching metrics:', error)
      // Return mock data for development
      return this.getMockMetrics()
    }
  }

  /**
   * Fetch chart data
   */
  async fetchChartData(chartType: string): Promise<ChartData> {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/charts/${chartType}`)
      return response.data.data
    } catch (error) {
      console.error(`Error fetching chart ${chartType}:`, error)
      return this.getMockChartData(chartType)
    }
  }

  /**
   * Fetch regional data
   */
  async fetchRegionalData(): Promise<RegionalData[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/regional`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching regional data:', error)
      return this.getMockRegionalData()
    }
  }

  /**
   * Fetch vaccine availability data
   */
  async fetchVaccineData(): Promise<VaccineData[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/vaccines`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching vaccine data:', error)
      return this.getMockVaccineData()
    }
  }

  /**
   * Fetch demographic data
   */
  async fetchDemographicData(): Promise<DemographicData[]> {
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/demographics`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching demographic data:', error)
      return this.getMockDemographicData()
    }
  }

  /**
   * Mock data generators for development
   */
  private getMockMetrics(): Metric[] {
    return [
      {
        title: 'Vaccine Availability',
        value: '78%',
        icon: 'vials',
        trend: 6,
        trendLabel: 'vs last 30 days',
        lastUpdated: new Date().toISOString(),
        color: 'primary',
      },
      {
        title: 'Uptake (Full Vaccination)',
        value: '61%',
        icon: 'users',
        trend: 5,
        trendLabel: 'vs last 30 days',
        lastUpdated: new Date().toISOString(),
        color: 'success',
      },
      {
        title: 'Total Doses Administered',
        value: '2.45M',
        icon: 'trending-up',
        trend: 12,
        trendLabel: 'vs last 30 days',
        lastUpdated: new Date().toISOString(),
        color: 'primary',
      },
      {
        title: 'Active Alerts',
        value: '12',
        icon: 'alert-circle',
        trend: -3,
        trendLabel: 'vs last 30 days',
        lastUpdated: new Date().toISOString(),
        color: 'danger',
      },
      {
        title: 'Top User Queries',
        value: '24.8K',
        icon: 'help-circle',
        trend: 8,
        trendLabel: 'vs last 30 days',
        lastUpdated: new Date().toISOString(),
        color: 'warning',
      },
    ]
  }

  private getMockChartData(chartType: string): ChartData {
    if (chartType === 'uptakeOverTime') {
      return {
        categories: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
        series: [
          {
            name: 'Full Vaccination Rate (%)',
            data: [35, 45, 52, 58, 65, 72],
            color: '#10B981',
          },
          {
            name: 'First Dose Coverage (%)',
            data: [45, 55, 62, 68, 75, 82],
            color: '#3B82F6',
          },
        ],
      }
    }
    if (chartType === 'demographics') {
      return {
        categories: ['0-5 years', '6-17 years', '18-35 years', '36-59 years', '60+ years'],
        series: [
          {
            name: 'Vaccination Coverage (%)',
            data: [64, 58, 61, 66, 81],
            color: '#3B82F6',
          },
        ],
      }
    }
    return {
      categories: [],
      series: [],
    }
  }

  private getMockRegionalData(): RegionalData[] {
    return [
      { region: 'East Africa', availability: 85, trend: 6 },
      { region: 'West Africa', availability: 78, trend: 3 },
      { region: 'Southern Africa', availability: 68, trend: 2 },
      { region: 'Central Africa', availability: 45, trend: -2 },
      { region: 'North Africa', availability: 67, trend: 4 },
    ]
  }

  private getMockVaccineData(): VaccineData[] {
    return [
      { name: 'COVID-19', availability: 82, stockStatus: 'Adequate' },
      { name: 'Measles', availability: 70, stockStatus: 'Adequate' },
      { name: 'HPV', availability: 43, stockStatus: 'Moderate' },
      { name: 'BCG', availability: 45, stockStatus: 'Low' },
      { name: 'Polio (OPV)', availability: 88, stockStatus: 'Adequate' },
    ]
  }

  private getMockDemographicData(): DemographicData[] {
    return [
      { ageGroup: '0-5 years', percentage: 54, color: '#3B82F6' },
      { ageGroup: '6-17 years', percentage: 58, color: '#06B6D4' },
      { ageGroup: '18-35 years', percentage: 61, color: '#8B5CF6' },
      { ageGroup: '36-59 years', percentage: 66, color: '#EC4899' },
      { ageGroup: '60+ years', percentage: 81, color: '#F59E0B' },
    ]
  }
}

export const dashboardService = new DashboardService()
