import { defineEventHandler, readBody } from 'h3'
import { createCategory } from '../../utils/db'
import type { ApiResponse } from '../../../types'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name is required',
    })
  }

  const category = createCategory(body)

  const response: ApiResponse<any> = {
    success: true,
    data: category,
    message: 'Category created successfully',
    timestamp: new Date().toISOString(),
  }

  return response
})
