import { defineStore } from 'pinia'
import researchService from '@/services/research.service'

/**
 * Research Store
 * Manages research projects and publications
 */
export const useResearchStore = defineStore('research', {
  state: () => {
    return {
      projects: [],
      publications: [],
      currentProject: null,
      loading: false,
      error: null,
    }
  },

  getters: {
    getAllProjects: (state) => state.projects,

    getPublications: (state) => state.publications,

    getProjectCount: (state) => state.projects.length,

    getPublicationCount: (state) => state.publications.length,

    isLoading: (state) => state.loading,

    errorMessage: (state) => state.error,

    getCurrentProject: (state) => state.currentProject,
  },

  actions: {
    /**
     * Fetch research projects
     */
    async fetchProjects() {
      this.loading = true
      this.error = null

      try {
        const response = await researchService.getProjects()
        this.projects = response.data || response || []
        return this.projects
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch projects'
        this.projects = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch publications
     */
    async fetchPublications() {
      this.loading = true
      this.error = null

      try {
        const response = await researchService.getPublications()
        this.publications = response.data || response || []
        return this.publications
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch publications'
        this.publications = []
      } finally {
        this.loading = false
      }
    },

    /**
     * Get project details
     */
    async getProjectDetails(projectId) {
      this.loading = true
      this.error = null

      try {
        const response = await researchService.getProjectById(projectId)
        this.currentProject = response
        return response
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch project'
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
