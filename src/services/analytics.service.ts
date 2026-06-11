/**
 * Analytics Service
 * Handles analytics and reporting API calls
 */

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

class AnalyticsService {
  /**
   * Export dashboard data
   */
  async exportDashboard(format: 'pdf' | 'csv' | 'xlsx'): Promise<Blob> {
    try {
      const response = await axios.get(`${API_BASE_URL}/analytics/export`, {
        params: { format },
        responseType: 'blob',
      })
      return response.data
    } catch (error) {
      console.error('Error exporting dashboard:', error)
      throw error
    }
  }

  /**
   * Get user queries data
   */
  async fetchUserQueries(): Promise<Array<{ query: string; volume: number }>> {
    try {
      const response = await axios.get(`${API_BASE_URL}/analytics/queries`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching user queries:', error)
      return this.getMockUserQueries()
    }
  }

  /**
   * Get misinformation data
   */
  async fetchMisinformation(): Promise<
    Array<{
      category: string
      count: number
      percentage: number
    }>
  > {
    try {
      const response = await axios.get(`${API_BASE_URL}/analytics/misinformation`)
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching misinformation data:', error)
      return this.getMockMisinformation()
    }
  }

  /**
   * Mock user queries
   */
  private getMockUserQueries(): Array<{ query: string; volume: number }> {
    return [
      { query: 'Is the vaccine safe?', volume: 5200 },
      { query: 'Where can I get vaccinated?', volume: 3900 },
      { query: 'What are the side effects?', volume: 3100 },
      { query: 'Can pregnant women take the vaccine?', volume: 2600 },
      { query: 'Do I still need vaccine after infection?', volume: 2200 },
    ]
  }

  /**
   * Mock misinformation data
   */
  private getMockMisinformation(): Array<{
    category: string
    count: number
    percentage: number
  }> {
    return [
      { category: 'Vaccine causes infertility', count: 42, percentage: 27 },
      { category: 'Microchip in vaccines', count: 33, percentage: 21 },
      { category: 'DNA modification myth', count: 30, percentage: 19 },
      { category: 'Natural immunity better', count: 27, percentage: 17 },
      { category: 'Others', count: 24, percentage: 15 },
    ]
  }
}

export const analyticsService = new AnalyticsService()
