import { defineEventHandler } from 'h3'
import { getBreakingNews } from '../utils/db'
import type { ApiResponse } from '../../types'

export default defineEventHandler(async (event) => {
  const news = getBreakingNews()

  const response: ApiResponse<any> = {
    success: true,
    data: news,
    timestamp: new Date().toISOString(),
  }

  return response
})
