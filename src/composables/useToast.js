import { ref } from 'vue'

// Toast state
const toasts = ref([])
let toastId = 0

/**
 * Toast composable for displaying notifications
 * @returns {object} Toast functions
 */
export const useToast = () => {
  /**
   * Show success toast
   * @param {string} message - Toast message
   * @param {number} duration - Duration in ms (default 3000)
   */
  const success = (message, duration = 3000) => {
    addToast(message, 'success', duration)
  }

  /**
   * Show error toast
   * @param {string} message - Toast message
   * @param {number} duration - Duration in ms (default 3000)
   */
  const error = (message, duration = 4000) => {
    addToast(message, 'error', duration)
  }

  /**
   * Show info toast
   * @param {string} message - Toast message
   * @param {number} duration - Duration in ms (default 3000)
   */
  const info = (message, duration = 3000) => {
    addToast(message, 'info', duration)
  }

  /**
   * Show warning toast
   * @param {string} message - Toast message
   * @param {number} duration - Duration in ms (default 3000)
   */
  const warning = (message, duration = 3000) => {
    addToast(message, 'warning', duration)
  }

  /**
   * Add toast to list and auto-remove after duration
   */
  const addToast = (message, type, duration) => {
    const id = toastId++
    const toast = { id, message, type }
    toasts.value.push(toast)

    setTimeout(() => {
      removeToast(id)
    }, duration)
  }

  /**
   * Remove toast by ID
   */
  const removeToast = (id) => {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  /**
   * Clear all toasts
   */
  const clearAll = () => {
    toasts.value = []
  }

  return {
    toasts,
    success,
    error,
    info,
    warning,
    removeToast,
    clearAll,
  }
}
