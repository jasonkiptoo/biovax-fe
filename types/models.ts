/**
 * Database Models & Types for Baringo Online
 */

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  color?: string
  createdAt: Date
  updatedAt: Date
}

export interface Author {
  id: string
  name: string
  email: string
  bio?: string
  avatar?: string
  verified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: Category
  categoryId: string
  author: Author
  authorId: string
  featured: boolean
  image?: string
  imageCaption?: string
  status: 'draft' | 'published' | 'archived'
  viewCount: number
  readTime: number // in minutes
  createdAt: Date
  updatedAt: Date
  publishedAt?: Date
}

export interface HeroSection {
  id: string
  article: Article
  articleId: string
  subtitle?: string
  priority: number
  createdAt: Date
  updatedAt: Date
}

export interface BreakingNews {
  id: string
  title: string
  content: string
  icon?: string
  active: boolean
  expiresAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface TopStory {
  id: string
  article: Article
  articleId: string
  priority: number
  createdAt: Date
  updatedAt: Date
}

export interface OpinionPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: Author
  authorId: string
  avatar?: string
  status: 'draft' | 'published' | 'archived'
  createdAt: Date
  updatedAt: Date
  publishedAt?: Date
}

export interface Newsletter {
  id: string
  email: string
  subscribedAt: Date
  unsubscribedAt?: Date
}

export interface SiteSettings {
  id: string
  key: string
  value: string
  updatedAt: Date
}
