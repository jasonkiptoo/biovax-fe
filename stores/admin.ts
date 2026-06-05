import { defineStore } from 'pinia'
import type { Article, Category, Author, BreakingNews, OpinionPost } from '~/types'

interface AdminState {
  articles: Article[]
  categories: Category[]
  authors: Author[]
  breakingNews: BreakingNews[]
  opinions: OpinionPost[]
  loading: boolean
  error: string | null
  success: string | null
}

export const useAdminStore = defineStore('admin', {
  state: (): AdminState => ({
    articles: [],
    categories: [],
    authors: [],
    breakingNews: [],
    opinions: [],
    loading: false,
    error: null,
    success: null,
  }),

  getters: {
    isLoading: (state) => state.loading,
    getError: (state) => state.error,
    getSuccess: (state) => state.success,
  },

  actions: {
    async createArticle(data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch('/api/admin/articles', {
          method: 'POST',
          body: data,
        })
        this.success = 'Article created successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to create article'
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateArticle(id: string, data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch(`/api/admin/articles/${id}`, {
          method: 'PUT',
          body: data,
        })
        this.success = 'Article updated successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to update article'
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteArticle(id: string) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        await $fetch(`/api/admin/articles/${id}`, { method: 'DELETE' })
        this.success = 'Article deleted successfully'
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to delete article'
        throw err
      } finally {
        this.loading = false
      }
    },

    async createBreakingNews(data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch('/api/admin/breaking-news', {
          method: 'POST',
          body: data,
        })
        this.success = 'Breaking news created successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to create breaking news'
        throw err
      } finally {
        this.loading = false
      }
    },

    async createOpinion(data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch('/api/admin/opinions', {
          method: 'POST',
          body: data,
        })
        this.success = 'Opinion post created successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to create opinion'
        throw err
      } finally {
        this.loading = false
      }
    },

    async createCategory(data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch('/api/admin/categories', {
          method: 'POST',
          body: data,
        })
        this.success = 'Category created successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to create category'
        throw err
      } finally {
        this.loading = false
      }
    },

    async createAuthor(data: any) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const response = await $fetch('/api/admin/authors', {
          method: 'POST',
          body: data,
        })
        this.success = 'Author created successfully'
        return response
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to create author'
        throw err
      } finally {
        this.loading = false
      }
    },

    clearMessages() {
      this.error = null
      this.success = null
    },
  },
})
