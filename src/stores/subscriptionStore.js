import { defineStore } from 'pinia'
import * as subscriptionsApi from '../api/subscriptions'

/**
 * Subscriptions Store
 * Manages user subscriptions
 */
export const useSubscriptionStore = defineStore('subscription', {
  state: () => ({
    subscriptions: [],
    loading: false,
    error: null,
  }),

  getters: {
    /**
     * Get all subscriptions
     */
    getAllSubscriptions: (state) => state.subscriptions,

    /**
     * Get subscription count
     */
    getSubscriptionCount: (state) => state.subscriptions.length,

    /**
     * Get active subscriptions
     */
    getActiveSubscriptions: (state) => {
      return state.subscriptions.filter((sub) => sub.status === 'active')
    },
  },

  actions: {
    /**
     * Fetch user subscriptions
     */
    async fetchSubscriptions(email) {
      this.loading = true
      this.error = null

      try {
        const response = await subscriptionsApi.getUserSubscriptions(email)
        console.log('Subscriptions API response:', response)
        
        // Handle response even if status is 400 (API returns data with 400 status)
        let data = response.data
        if (data && typeof data === 'object') {
          // If response.data has nested data property, use that
          if (data.data && Array.isArray(data.data)) {
            data = data.data
          } else if (data.subscriptions && Array.isArray(data.subscriptions)) {
            data = data.subscriptions
          } else if (!Array.isArray(data)) {
            // If it's an object but not array, try to find array in it
            data = Object.values(data).find((val) => Array.isArray(val)) || []
          }
        }
        
        // Map API fields to app fields
        this.subscriptions = (Array.isArray(data) ? data : []).map((sub) => ({
          id: sub.id,
          serviceName: sub.serviceName || 'Service',
          price: sub.amountPaid || 0,
          status: sub.status || 'active',
          subscriberEmail: sub.subscriberEmail,
        }))
      } catch (err) {
        console.error('Subscriptions fetch error:', err)
        this.error = err.message || 'Failed to fetch subscriptions'
        // Don't throw - just set empty array so component can gracefully degrade
        this.subscriptions = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Subscribe to a service
     */
    async subscribe(subscriptionData) {
      this.loading = true
      this.error = null

      try {
        const response = await subscriptionsApi.subscribeToService(subscriptionData)
        
        // Add new subscription to list if successful
        if (response.data) {
          const sub = response.data
          // Map API fields if needed
          const newSub = {
            id: sub.id || Math.random(),
            serviceName: sub.serviceName || 'Service',
            price: sub.amountPaid || sub.price || 0,
            status: sub.status || 'active',
            subscriptionDate: sub.subscriptionDate || new Date().toISOString(),
            subscriberEmail: sub.subscriberEmail,
          }
          this.subscriptions.push(newSub)
        }
        
        return response.data
      } catch (err) {
        console.error('Subscription error:', err)
        
        // Check for duplicate subscription error
        const errorMessage = err.response?.data?.message || err.message || 'Failed to subscribe'
        
        // Check for common duplicate subscription patterns in API response
        if (
          err.response?.status === 409 || 
          errorMessage?.toLowerCase().includes('already') ||
          errorMessage?.toLowerCase().includes('duplicate') ||
          errorMessage?.toLowerCase().includes('exist')
        ) {
          this.error = 'You are already subscribed to this service'
        } else {
          this.error = errorMessage
        }
        
        throw err
      } finally {
        this.loading = false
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
