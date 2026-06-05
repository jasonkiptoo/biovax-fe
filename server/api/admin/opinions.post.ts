import { defineEventHandler, readBody } from 'h3'
import { createOpinion } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.title || !body.excerpt || !body.content || !body.authorId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields',
    })
  }

  const opinion = createOpinion(body)

  const response: ApiResponse<any> = {
    success: true,
    data: opinion,
    message: 'Opinion created successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
