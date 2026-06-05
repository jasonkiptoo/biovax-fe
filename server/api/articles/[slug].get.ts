import { defineEventHandler, getRouterParam, createError } from 'h3'
import { getArticleBySlug } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Slug is required',
    })
  }

  const article = getArticleBySlug(slug)

  if (!article) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Article not found',
    })
  }

  const response: ApiResponse<any> = {
    success: true,
    data: article,
    timestamp: new Date().toISOString(),
  }

  return response
})
