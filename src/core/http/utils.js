import { ERROR_MESSAGES, HTTP_STATUS } from './constants'

/**
 * HTTP Error Handler
 * Provides utilities for handling API errors consistently
 */

/**
 * Get user-friendly error message
 * @param {Error} error - Axios error object
 * @returns {string} - User-friendly error message
 */
export const getErrorMessage = (error) => {
  if (!error) {
    return ERROR_MESSAGES.UNKNOWN_ERROR
  }

  // Network error
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return ERROR_MESSAGES.TIMEOUT
    }
    return ERROR_MESSAGES.NETWORK_ERROR
  }

  // API response error
  const status = error.response?.status
  const message = error.response?.data?.message

  // Custom message from API
  if (message) {
    return message
  }

  // Status-based messages
  switch (status) {
    case HTTP_STATUS.BAD_REQUEST:
    case HTTP_STATUS.UNPROCESSABLE_ENTITY:
      return ERROR_MESSAGES.VALIDATION_ERROR
    case HTTP_STATUS.UNAUTHORIZED:
      return ERROR_MESSAGES.UNAUTHORIZED
    case HTTP_STATUS.FORBIDDEN:
      return ERROR_MESSAGES.FORBIDDEN
    case HTTP_STATUS.NOT_FOUND:
      return ERROR_MESSAGES.NOT_FOUND
    case HTTP_STATUS.TOO_MANY_REQUESTS:
      return 'Too many requests. Please try again later.'
    case HTTP_STATUS.INTERNAL_SERVER_ERROR:
    case HTTP_STATUS.BAD_GATEWAY:
    case HTTP_STATUS.SERVICE_UNAVAILABLE:
    case HTTP_STATUS.GATEWAY_TIMEOUT:
      return ERROR_MESSAGES.SERVER_ERROR
    default:
      return ERROR_MESSAGES.UNKNOWN_ERROR
  }
}

/**
 * Get validation errors from API response
 * @param {Error} error - Axios error object
 * @returns {Object} - Validation errors by field
 */
export const getValidationErrors = (error) => {
  const errors = error.response?.data?.errors
  return errors || {}
}

/**
 * Check if error is validation error
 * @param {Error} error - Axios error object
 * @returns {boolean}
 */
export const isValidationError = (error) => {
  return error.response?.status === HTTP_STATUS.UNPROCESSABLE_ENTITY
}

/**
 * Check if error is authentication error
 * @param {Error} error - Axios error object
 * @returns {boolean}
 */
export const isAuthError = (error) => {
  return error.response?.status === HTTP_STATUS.UNAUTHORIZED
}

/**
 * Check if error is network error
 * @param {Error} error - Axios error object
 * @returns {boolean}
 */
export const isNetworkError = (error) => {
  return !error.response
}

/**
 * Format API response
 * @param {Object} response - Axios response object
 * @returns {any} - Response data
 */
export const formatResponse = (response) => {
  return response.data || response
}

/**
 * Extract error details from API response
 * @param {Error} error - Axios error object
 * @returns {Object} - Error details
 */
export const extractErrorDetails = (error) => {
  return {
    message: getErrorMessage(error),
    status: error.response?.status,
    errors: getValidationErrors(error),
    isValidation: isValidationError(error),
    isAuth: isAuthError(error),
    isNetwork: isNetworkError(error),
  }
}

/**
 * Build query string from params
 * @param {Object} params - Query parameters
 * @returns {string} - Query string
 */
export const buildQueryString = (params) => {
  if (!params || typeof params !== 'object') {
    return ''
  }

  const queryParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((v) => queryParams.append(key, v))
      } else {
        queryParams.append(key, value)
      }
    }
  })

  return queryParams.toString()
}

export default {
  getErrorMessage,
  getValidationErrors,
  isValidationError,
  isAuthError,
  isNetworkError,
  formatResponse,
  extractErrorDetails,
  buildQueryString,
}
