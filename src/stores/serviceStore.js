import { defineStore } from 'pinia'
import * as servicesApi from '../api/services'
import { getStorageItem, setStorageItem } from '../utils/storage'

/**
 * Services Store
 * Manages available services and caching
 */
export const useServiceStore = defineStore('service', {
  state: () => ({
    services: [],
    loading: false,
    error: null,
    isCached: false,
  }),

  getters: {
    /**
     * Get all services
     */
    getAllServices: (state) => state.services,

    /**
     * Get service by ID
     */
    getServiceById: (state) => (id) => {
      return state.services.find((service) => service.id === id)
    },

    /**
     * Get services with discount
     */
    getDiscountedServices: (state) => {
      return state.services.filter((service) => service.discount > 0)
    },

    /**
     * Check if data is cached
     */
    isDataCached: (state) => state.isCached,
  },

  actions: {
    /**
     * Fetch services from API
     */
    async fetchServices() {
      this.loading = true
      this.error = null
      this.isCached = false

      try {
        const response = await servicesApi.getServices()
        console.log('Services API response:', response)

        
        // Handle different response formats
        // let data = response.data.items
        // if (data && typeof data === 'object') {
        //   // If response has nested data property, use that
        //   if (data.data && Array.isArray(data.data)) {
        //     data = data.data
        //   } else if (data.items && Array.isArray(data.items)) {
        //     data = data.items
        //   } else if (!Array.isArray(data)) {
        //     // If it's an object but not array, try to find array in it
        //     data = Object.values(data).find((val) => Array.isArray(val)) || []
        //   }
        // }
        this.services = response.data.items
        // Map API fields to app fields
        // this.services = (Array.isArray(data) ? data : []).map((service) => ({
        //   id: service.id,
        //   name: service.serviceName || service.name || 'Service',
        //   description: service.description || `Get ${service.serviceName || service.name}`,
        //   price: service.pricing || service.price || 0,
        //   originalPrice: service.pricing || service.price || 0, // Keep original for API calls
        //   discountPercent: service.discountPercent || 0,
        //   discount: service.discountPercent 
        //     ? (service.pricing || service.price || 0) * (service.discountPercent / 100)
        //     : 0,
        // }))

        // Cache services
        setStorageItem('services', JSON.stringify(this.services))
        this.isCached = false
      } catch (err) {
        console.error('Services fetch error:', err)
        this.error = err.message || 'Failed to fetch services'
        // Try to load from cache
        this.loadFromCache()
        throw err // Re-throw so component knows it failed
      } finally {
        this.loading = false
      }
    },

    /**
     * Load services from cache
     */
    loadFromCache() {
      const cached = getStorageItem('services')
      if (cached) {
        this.services = JSON.parse(cached)
        this.isCached = true
      }
    },

    /**
     * Clear error message
     */
    clearError() {
      this.error = null
    },
  },
})
