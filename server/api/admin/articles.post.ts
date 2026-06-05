import { defineEventHandler, readBody } from 'h3'
import { createArticle } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.title || !body.excerpt || !body.content || !body.categoryId || !body.authorId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields',
    })
  }

  const article = createArticle(body)

  const response: ApiResponse<any> = {
    success: true,
    data: article,
    message: 'Article created successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
