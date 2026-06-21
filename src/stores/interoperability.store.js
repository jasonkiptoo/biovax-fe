import { defineStore } from 'pinia'
import interoperabilityService from '@/services/interoperability.service'

/**
 * Interoperability Store
 * Manages FHIR, DHIS2, and OpenHIM integrations
 */
export const useInteroperabilityStore = defineStore('interoperability', {
  state: () => {
    return {
      fhirSyncStatus: null,
      dhis2Status: null,
      openHIMStatus: null,
      syncHistory: [],
      loading: false,
      error: null,
    }
  },

  getters: {
    getFHIRStatus: (state) => state.fhirSyncStatus,

    getDHIS2Status: (state) => state.dhis2Status,

    getOpenHIMStatus: (state) => state.openHIMStatus,

    getSyncHistory: (state) => state.syncHistory,

    isLoading: (state) => state.loading,

    errorMessage: (state) => state.error,
  },

  actions: {
    /**
     * Sync FHIR data
     */
    async syncFHIR(payload) {
      this.loading = true
      this.error = null

      try {
        const response = await interoperabilityService.syncFHIR(payload)
        this.fhirSyncStatus = response.status
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'FHIR sync failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Get DHIS2 sync status
     */
    async fetchDHIS2Status() {
      this.loading = true
      this.error = null

      try {
        const response = await interoperabilityService.getDHIS2Status()
        this.dhis2Status = response
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch DHIS2 status'
        this.dhis2Status = null
      } finally {
        this.loading = false
      }
    },

    /**
     * Get OpenHIM status
     */
    async fetchOpenHIMStatus() {
      this.loading = true
      this.error = null

      try {
        const response = await interoperabilityService.getOpenHIMStatus()
        this.openHIMStatus = response
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch OpenHIM status'
        this.openHIMStatus = null
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },
  },
})
