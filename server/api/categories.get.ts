import { defineEventHandler } from 'h3'
import { getCategories } from '../utils/db'
import type { ApiResponse } from '../../types'

export default defineEventHandler(async (event) => {
  const categories = getCategories()

  const response: ApiResponse<any> = {
    success: true,
    data: categories,
    timestamp: new Date().toISOString(),
  }

  return response
})
