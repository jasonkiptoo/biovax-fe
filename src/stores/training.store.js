import { defineStore } from 'pinia'
import trainingService from '@/services/training.service'

/**
 * Training Store
 * Manages training courses, enrollment, and certificates
 */
export const useTrainingStore = defineStore('training', {
  state: () => {
    return {
      courses: [],
      userCourses: [],
      certificates: [],
      currentCourse: null,
      loading: false,
      error: null,
    }
  },

  getters: {
    getAllCourses: (state) => state.courses,

    getUserCourses: (state) => state.userCourses,

    getCertificates: (state) => state.certificates,

    getCourseCount: (state) => state.courses.length,

    isLoading: (state) => state.loading,

    errorMessage: (state) => state.error,

    getCurrentCourse: (state) => state.currentCourse,
  },

  actions: {
    /**
     * Fetch all courses
     */
    async fetchCourses() {
      this.loading = true
      this.error = null

      try {
        const response = await trainingService.getCourses()
        this.courses = response.data || response || []
        return this.courses
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch courses'
        this.courses = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch user's courses
     */
    async fetchUserCourses() {
      this.loading = true
      this.error = null

      try {
        const response = await trainingService.getUserCourses()
        this.userCourses = response.data || response || []
        return this.userCourses
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch user courses'
        this.userCourses = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch certificates
     */
    async fetchCertificates() {
      this.loading = true
      this.error = null

      try {
        const response = await trainingService.getCertificates()
        this.certificates = response.data || response || []
        return this.certificates
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch certificates'
        this.certificates = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Enroll in course
     */
    async enrollCourse(courseId) {
      this.loading = true
      this.error = null

      try {
        const response = await trainingService.enrollCourse(courseId)
        // Refresh user courses
        await this.fetchUserCourses()
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to enroll'
        throw error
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
