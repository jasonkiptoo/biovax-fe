/**
 * LocalStorage utility functions
 * Provides type-safe access to localStorage
 */

/**
 * Get item from localStorage
 * @param {string} key - Storage key
 * @returns {string | null} Stored value or null
 */
export const getStorageItem = (key) => {
  try {
    return localStorage.getItem(key)
  } catch (error) {
    console.error(`Error reading from storage: ${key}`, error)
    return null
  }
}

/**
 * Set item in localStorage
 * @param {string} key - Storage key
 * @param {string} value - Value to store
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch (error) {
    console.error(`Error writing to storage: ${key}`, error)
  }
}

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing from storage: ${key}`, error)
  }
}

/**
 * Clear all localStorage
 */
export const clearStorage = () => {
  try {
    localStorage.clear()
  } catch (error) {
    console.error('Error clearing storage', error)
  }
}
