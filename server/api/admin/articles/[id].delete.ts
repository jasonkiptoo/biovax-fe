import { defineEventHandler, getRouterParam, createError } from 'h3'
import { deleteArticle } from '../../../utils/db'
import type { ApiResponse } from '../../../../types'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID is required',
    })
  }

  const deleted = deleteArticle(id)

  if (!deleted) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found',
    })
  }

  const response: ApiResponse<null> = {
    success: true,
    message: 'Article deleted successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
