/**
 * useCharts Composable
 * Handles chart configuration and utilities
 */

import { computed } from 'vue'
import type { ChartData } from '@/types'

export interface ApexChartOptions {
  chart: Record<string, any>
  colors?: string[]
  dataLabels?: Record<string, any>
  legend?: Record<string, any>
  plotOptions?: Record<string, any>
  stroke?: Record<string, any>
  tooltip?: Record<string, any>
  xaxis?: Record<string, any>
  yaxis?: Record<string, any>
  grid?: Record<string, any>
  states?: Record<string, any>
}

// Design tokens
const COLORS = {
  primary: '#1D4ED8',
  secondary: '#3B82F6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  gray: '#6B7280',
}

export function useCharts() {
  /**
   * Get line chart configuration
   */
  function getLineChartConfig(data: ChartData): ApexChartOptions {
    return {
      chart: {
        type: 'line',
        toolbar: { show: true },
        zoom: { enabled: true },
        sparkline: { enabled: false },
      },
      colors: data.series.map((s) => s.color || COLORS.primary),
      dataLabels: { enabled: false },
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      xaxis: {
        categories: data.categories,
        labels: {
          style: {
            fontSize: '12px',
            colors: COLORS.gray,
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            fontSize: '12px',
            colors: COLORS.gray,
          },
        },
      },
      grid: {
        borderColor: '#E5E7EB',
        strokeDashArray: 3,
      },
      legend: {
        position: 'top',
        fontSize: '12px',
      },
      tooltip: {
        theme: 'light',
      },
    }
  }

  /**
   * Get bar chart configuration
   */
  function getBarChartConfig(data: ChartData): ApexChartOptions {
    return {
      chart: {
        type: 'bar',
        toolbar: { show: true },
      },
      colors: data.series.map((s) => s.color || COLORS.primary),
      dataLabels: { enabled: false },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '60%',
          borderRadius: 4,
        },
      },
      xaxis: {
        categories: data.categories,
        labels: {
          style: {
            fontSize: '12px',
            colors: COLORS.gray,
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            fontSize: '12px',
            colors: COLORS.gray,
          },
        },
      },
      grid: {
        borderColor: '#E5E7EB',
        strokeDashArray: 3,
      },
      legend: {
        position: 'top',
        fontSize: '12px',
      },
      tooltip: {
        theme: 'light',
      },
    }
  }

  /**
   * Get donut chart configuration
   */
  function getDonutChartConfig(labels: string[], data: number[]): ApexChartOptions {
    return {
      chart: {
        type: 'donut',
      },
      colors: [
        '#EF4444', // red
        '#F97316', // orange
        '#10B981', // green
        '#3B82F6', // blue
        '#8B5CF6', // purple
      ],
      dataLabels: {
        enabled: true,
        formatter: (val) => `${Math.round(val)}%`,
      },
      legend: {
        position: 'bottom',
        fontSize: '12px',
      },
      plotOptions: {
        pie: {
          donut: {
            size: '75%',
          },
        },
      },
      tooltip: {
        theme: 'light',
      },
    }
  }

  /**
   * Format chart series data
   */
  function formatSeriesData(
    data: ChartData
  ): Array<{
    name: string
    data: number[]
  }> {
    return data.series.map((s) => ({
      name: s.name,
      data: s.data,
    }))
  }

  /**
   * Get color palette
   */
  function getColorPalette(): string[] {
    return [
      COLORS.primary,
      COLORS.success,
      COLORS.warning,
      COLORS.danger,
      COLORS.secondary,
    ]
  }

  /**
   * Safely get color by index
   */
  function getColorByIndex(index: number): string {
    const palette = getColorPalette()
    return palette[index % palette.length]
  }

  return {
    COLORS,
    getLineChartConfig,
    getBarChartConfig,
    getDonutChartConfig,
    formatSeriesData,
    getColorPalette,
    getColorByIndex,
  }
}
