import axiosInstance from '@/core/http/axios'

/**
 * Interoperability Service
 * Handles FHIR and DHIS2 integration API calls
 */
const interoperabilityService = {
  /**
   * Sync FHIR data
   * @param {Object} payload - FHIR sync parameters
   * @returns {Promise}
   */
  syncFHIR: async (payload) => {
    try {
      const response = await axiosInstance.post('/interoperability/fhir/sync', payload)
      return response.data
    } catch (error) {
      throw error
    }
  },

  /**
   * Get DHIS2 status
   * @returns {Promise}
   */
  getDHIS2Status: async () => {
    try {
      const response = await axiosInstance.get('/interoperability/dhis2/status')
      return response.data
    } catch (error) {
      throw error
    }
  },
}

export default interoperabilityService
