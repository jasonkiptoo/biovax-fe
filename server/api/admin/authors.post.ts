import { defineEventHandler, readBody } from 'h3'
import { createAuthor } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and email are required',
    })
  }

  const author = createAuthor(body)

  const response: ApiResponse<any> = {
    success: true,
    data: author,
    message: 'Author created successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
