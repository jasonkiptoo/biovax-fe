import { defineEventHandler } from 'h3'
import { getAuthors } from '../utils/db'
import type { ApiResponse } from '../../types'

export default defineEventHandler(async (event) => {
  const authors = getAuthors()

  const response: ApiResponse<any> = {
    success: true,
    data: authors,
    timestamp: new Date().toISOString(),
  }

  return response
})
