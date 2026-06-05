import type { Article, Category, Author, BreakingNews, OpinionPost, TopStory, HeroSection } from '~/types'

const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36)

const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

// In-memory database (for demo purposes - replace with real DB)
let db = {
  articles: [] as Article[],
  categories: [] as Category[],
  authors: [] as Author[],
  breakingNews: [] as BreakingNews[],
  opinions: [] as OpinionPost[],
  topStories: [] as TopStory[],
  heroSections: [] as HeroSection[],
}

export const initializeDb = () => {
  // Initialize sample data
  const sampleCategories: Category[] = [
    { id: generateId(), name: 'Politics', slug: 'politics', color: '#c0392b', createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Health', slug: 'health', color: '#e74c3c', createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Budget', slug: 'budget', color: '#c9972b', createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Business', slug: 'business', color: '#27ae60', createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Education', slug: 'education', color: '#2980b9', createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Community', slug: 'community', color: '#8e44ad', createdAt: new Date(), updatedAt: new Date() },
  ]

  const sampleAuthors: Author[] = [
    { id: generateId(), name: 'Via Bett Manuel KE', email: 'via@baringoonline.com', bio: 'Political correspondent', verified: true, createdAt: new Date(), updatedAt: new Date() },
    { id: generateId(), name: 'Dr. Cheptinga K. Philip', email: 'cheptinga@baringoonline.com', bio: 'Health analyst', verified: true, createdAt: new Date(), updatedAt: new Date() },
  ]

  db.categories = sampleCategories
  db.authors = sampleAuthors
}

// Category operations
export const createCategory = (data: any): Category => {
  const category: Category = {
    id: generateId(),
    name: data.name,
    slug: generateSlug(data.name),
    description: data.description,
    color: data.color,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.categories.push(category)
  return category
}

export const getCategories = (): Category[] => db.categories

export const getCategoryById = (id: string): Category | undefined => {
  return db.categories.find(c => c.id === id)
}

// Author operations
export const createAuthor = (data: any): Author => {
  const author: Author = {
    id: generateId(),
    name: data.name,
    email: data.email,
    bio: data.bio,
    avatar: data.avatar,
    verified: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.authors.push(author)
  return author
}

export const getAuthors = (): Author[] => db.authors

export const getAuthorById = (id: string): Author | undefined => {
  return db.authors.find(a => a.id === id)
}

// Article operations
export const createArticle = (data: any): Article => {
  const slug = generateSlug(data.title)
  const article: Article = {
    id: generateId(),
    title: data.title,
    slug,
    excerpt: data.excerpt,
    content: data.content,
    categoryId: data.categoryId,
    category: getCategoryById(data.categoryId)!,
    authorId: data.authorId,
    author: getAuthorById(data.authorId)!,
    featured: data.featured || false,
    image: data.image,
    imageCaption: data.imageCaption,
    status: data.status || 'draft',
    viewCount: 0,
    readTime: Math.ceil(data.content.split(' ').length / 200),
    createdAt: new Date(),
    updatedAt: new Date(),
    publishedAt: data.status === 'published' ? new Date() : undefined,
  }
  db.articles.push(article)
  return article
}

export const getArticles = (limit = 12, offset = 0, categoryId?: string): { items: Article[]; total: number } => {
  let filtered = db.articles.filter(a => a.status === 'published')
  if (categoryId) {
    filtered = filtered.filter(a => a.categoryId === categoryId)
  }
  const sorted = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  return {
    items: sorted.slice(offset, offset + limit),
    total: sorted.length,
  }
}

export const getArticleBySlug = (slug: string): Article | undefined => {
  const article = db.articles.find(a => a.slug === slug)
  if (article) {
    article.viewCount++
  }
  return article
}

export const getArticleById = (id: string): Article | undefined => {
  return db.articles.find(a => a.id === id)
}

export const updateArticle = (id: string, data: any): Article | null => {
  const article = getArticleById(id)
  if (!article) return null
  
  Object.assign(article, {
    ...data,
    updatedAt: new Date(),
    publishedAt: data.status === 'published' && !article.publishedAt ? new Date() : article.publishedAt,
  })
  return article
}

export const deleteArticle = (id: string): boolean => {
  const index = db.articles.findIndex(a => a.id === id)
  if (index >= 0) {
    db.articles.splice(index, 1)
    return true
  }
  return false
}

export const getFeaturedArticles = (): Article[] => {
  return db.articles
    .filter(a => a.featured && a.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6)
}

// Breaking News operations
export const createBreakingNews = (data: any): BreakingNews => {
  const breakingNews: BreakingNews = {
    id: generateId(),
    title: data.title,
    content: data.content,
    icon: data.icon,
    active: true,
    expiresAt: data.expiresAt ? new Date(data.expiresAt) : undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.breakingNews.push(breakingNews)
  return breakingNews
}

export const getBreakingNews = (): BreakingNews[] => {
  return db.breakingNews
    .filter(b => b.active && (!b.expiresAt || new Date(b.expiresAt) > new Date()))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

// Opinion operations
export const createOpinion = (data: any): OpinionPost => {
  const opinion: OpinionPost = {
    id: generateId(),
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    authorId: data.authorId,
    author: getAuthorById(data.authorId)!,
    avatar: data.avatar,
    status: data.status || 'draft',
    createdAt: new Date(),
    updatedAt: new Date(),
    publishedAt: data.status === 'published' ? new Date() : undefined,
  }
  db.opinions.push(opinion)
  return opinion
}

export const getOpinions = (): OpinionPost[] => {
  return db.opinions
    .filter(o => o.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

// Initialize database on module load
initializeDb()

