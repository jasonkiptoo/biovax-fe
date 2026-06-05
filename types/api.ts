/**
 * API Response Types
 */

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface CreateArticleDto {
  title: string
  excerpt: string
  content: string
  categoryId: string
  authorId: string
  image?: string
  imageCaption?: string
  featured?: boolean
  status?: 'draft' | 'published'
}

export interface UpdateArticleDto extends Partial<CreateArticleDto> {
  id: string
}

export interface CreateAuthorDto {
  name: string
  email: string
  bio?: string
  avatar?: string
}

export interface CreateCategoryDto {
  name: string
  description?: string
  color?: string
}

export interface CreateBreakingNewsDto {
  title: string
  content: string
  icon?: string
  expiresAt?: string
}

export interface CreateOpinionDto {
  title: string
  excerpt: string
  content: string
  authorId: string
  avatar?: string
  status?: 'draft' | 'published'
}
