/**
 * useMetrics Composable
 * Handles metric calculations and formatting
 */

import { computed } from 'vue'
import type { Metric } from '@/types'

export function useMetrics() {
  /**
   * Format metric value
   */
  function formatMetricValue(value: string | number): string {
    if (typeof value === 'string') return value

    if (value >= 1000000) {
      return (value / 1000000).toFixed(2) + 'M'
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'K'
    }
    return value.toString()
  }

  /**
   * Calculate trend percentage
   */
  function calculateTrendPercentage(current: number, previous: number): number {
    if (previous === 0) return 0
    return ((current - previous) / previous) * 100
  }

  /**
   * Get trend label with direction
   */
  function getTrendLabel(trend: number): string {
    if (trend > 0) return `↑ ${Math.abs(trend)}%`
    if (trend < 0) return `↓ ${Math.abs(trend)}%`
    return '→ 0%'
  }

  /**
   * Get trend color based on severity
   */
  function getTrendColor(trend: number, isPositiveGood: boolean = true): string {
    if (isPositiveGood) {
      if (trend > 0) return 'text-green-500'
      if (trend < 0) return 'text-red-500'
    } else {
      if (trend < 0) return 'text-green-500'
      if (trend > 0) return 'text-red-500'
    }
    return 'text-gray-500'
  }

  /**
   * Compare two metrics and return the best performer
   */
  function getBestPerformer(metrics: Metric[]): Metric | null {
    if (!metrics.length) return null
    return metrics.reduce((prev, current) =>
      current.trend > prev.trend ? current : prev
    )
  }

  /**
   * Compare two metrics and return the worst performer
   */
  function getWorstPerformer(metrics: Metric[]): Metric | null {
    if (!metrics.length) return null
    return metrics.reduce((prev, current) =>
      current.trend < prev.trend ? current : prev
    )
  }

  return {
    formatMetricValue,
    calculateTrendPercentage,
    getTrendLabel,
    getTrendColor,
    getBestPerformer,
    getWorstPerformer,
  }
}
