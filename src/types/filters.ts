/**
 * Filters Types
 */

export interface DateRange {
  from: Date | null
  to: Date | null
  label: string
}

export interface FilterState {
  dateRange: DateRange
  selectedRegion: string | null
  selectedVaccine: string | null
}

export interface FilterOptions {
  regions: Array<{ label: string; value: string }>
  vaccines: Array<{ label: string; value: string }>
  dateRanges: DateRange[]
}
