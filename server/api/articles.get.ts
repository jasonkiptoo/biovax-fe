import { defineEventHandler, getQuery } from 'h3'
import { getArticles } from '../utils/db'
import type { ApiResponse, PaginatedResponse } from '../../types'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const page = parseInt(query.page as string) || 1
  const limit = parseInt(query.limit as string) || 12
  const categoryId = query.categoryId as string
  const offset = (page - 1) * limit

  const { items, total } = getArticles(limit, offset, categoryId)

  const response: ApiResponse<PaginatedResponse<any>> = {
    success: true,
    data: {
      items,
      total,
      page,
      limit,
      hasMore: offset + limit < total,
    },
    timestamp: new Date().toISOString(),
  }

  return response
})
