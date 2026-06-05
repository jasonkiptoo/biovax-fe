import { defineEventHandler, readBody, getRouterParam, createError } from 'h3'
import { updateArticle } from '../../../utils/db'
import type { ApiResponse } from '../../../../types'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID is required',
    })
  }

  if (event.node.req.method === 'PUT') {
    const body = await readBody(event)
    const article = updateArticle(id, body)

    if (!article) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Article not found',
      })
    }

    const response: ApiResponse<any> = {
      success: true,
      data: article,
      message: 'Article updated successfully',
      timestamp: new Date().toISOString(),
    }

    return response
  } else if (event.node.req.method === 'DELETE') {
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
  }
})
