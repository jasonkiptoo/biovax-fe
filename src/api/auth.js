import api from './axios'

/**
 * Authentication API endpoints
 */

/**
 * Register a new user
 * @param {Object} data - User registration data
 * @param {string} data.name - Full name
 * @param {string} data.email - Email address
 * @param {string} data.phoneNumber - Phone number
 * @param {string} data.password - Password
 * @returns {Promise} Registration response
 */
export const registerUser = (data) => {
  // Map form fields to API field names
  const payload = {
    fullName: data.name,
    email: data.email,
    msisdn: data.phoneNumber,
    credentials: data.password,
  }
  return api.post('/user/register', payload)
}

/**
 * Login user
 * @param {Object} data - Login credentials
 * @param {string} data.email - Email address
 * @param {string} data.password - Password
 * @returns {Promise} Login response with token
 */
export const loginUser = (data) => {
  return api.post('/access/login', data)
}

export default {
  registerUser,
  loginUser,
}
