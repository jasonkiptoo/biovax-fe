import { defineEventHandler, readBody } from 'h3'
import { createBreakingNews } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.title || !body.content) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title and content are required',
    })
  }

  const breakingNews = createBreakingNews(body)

  const response: ApiResponse<any> = {
    success: true,
    data: breakingNews,
    message: 'Breaking news created successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
