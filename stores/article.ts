import { defineStore } from 'pinia'
import type { Article, Category, Author, PaginatedResponse } from '~/types'

// Sample data
const SAMPLE_CATEGORIES: Category[] = [
  { id: '1', name: 'Politics', slug: 'politics', description: 'Political news and analysis', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', name: 'Health', slug: 'health', description: 'Health and medical updates', createdAt: new Date(), updatedAt: new Date() },
  { id: '3', name: 'Budget', slug: 'budget', description: 'County budget news', createdAt: new Date(), updatedAt: new Date() },
  { id: '4', name: 'Business', slug: 'business', description: 'Business and economy', createdAt: new Date(), updatedAt: new Date() },
  { id: '5', name: 'Education', slug: 'education', description: 'Education sector news', createdAt: new Date(), updatedAt: new Date() },
  { id: '6', name: 'Community', slug: 'community', description: 'Community stories', createdAt: new Date(), updatedAt: new Date() },
  { id: '7', name: 'Agriculture', slug: 'agriculture', description: 'Agriculture and farming', createdAt: new Date(), updatedAt: new Date() },
  { id: '8', name: 'Sports', slug: 'sports', description: 'Sports and recreation', createdAt: new Date(), updatedAt: new Date() },
]

const SAMPLE_AUTHORS: Author[] = [
  { id: '1', name: 'Via Bett Manuel KE', email: 'via@baringoonline.com', bio: 'Political correspondent', verified: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', name: 'Dr. Sarah Kipchoge', email: 'sarah@baringoonline.com', bio: 'Health and wellness expert', verified: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '3', name: 'James Kiplagat', email: 'james@baringoonline.com', bio: 'Business analyst', verified: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '4', name: 'Emily Rotich', email: 'emily@baringoonline.com', bio: 'Environmental correspondent', verified: true, createdAt: new Date(), updatedAt: new Date() },
]

const SAMPLE_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Has Kamket Jumped Off the 5G Political Bandwagon?',
    slug: 'kamket-5g-political-bandwagon',
    excerpt: 'Recently, William Kamket, the MP for Tiaty Constituency, appears to be undergoing political soul-searching — spotted spending time with former nemesis Joseph Makilap in what analysts are calling a decisive shift ahead of 2027.',
    content: 'Recently, William Kamket, the MP for Tiaty Constituency, appears to be undergoing political soul-searching — spotted spending time with former nemesis Joseph Makilap in what analysts are calling a decisive shift ahead of 2027. The move has raised eyebrows among political watchers who say this could signal a major realignment in Rift Valley politics.',
    category: SAMPLE_CATEGORIES[0],
    categoryId: '1',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: true,
    image: 'https://via.placeholder.com/1200x600?text=Politics',
    imageCaption: 'Kamket in campaign trail image',
    status: 'published',
    viewCount: 2340,
    readTime: 5,
    createdAt: new Date('2026-06-02'),
    updatedAt: new Date('2026-06-02'),
    publishedAt: new Date('2026-06-02'),
  },
  {
    id: '2',
    title: 'From Per Diems to Patients: Why Baringo Must Rewrite Its Budget',
    slug: 'baringo-budget-health-crisis',
    excerpt: 'An analysis of how the county budget prioritizes administrative costs over critical health spending, leaving patients to suffer.',
    content: 'An in-depth analysis of how the county budget allocation has consistently prioritized administrative costs and per diems over critical health infrastructure and patient care. Health facilities across the county are crumbling while expensive vehicles are purchased.',
    category: SAMPLE_CATEGORIES[2],
    categoryId: '3',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: true,
    image: 'https://via.placeholder.com/1200x600?text=Budget',
    imageCaption: 'County treasury buildings',
    status: 'published',
    viewCount: 1890,
    readTime: 7,
    createdAt: new Date('2026-06-01'),
    updatedAt: new Date('2026-06-01'),
    publishedAt: new Date('2026-06-01'),
  },
  {
    id: '3',
    title: 'Ngetich Enters Mogotio Race, Unsettling Kiborek\'s Ambitions',
    slug: 'ngetich-mogotio-race-kiborek',
    excerpt: 'Hillary Ngetich announces parliamentary bid for Mogotio seat, throwing a wrench into what was considered a straightforward race for incumbent Kiborek.',
    content: 'Hillary Ngetich has announced his entry into the Mogotio parliamentary race, marking a significant shift in the political landscape. Political analysts say this move could split the opposition vote and change the dynamics of the 2027 election.',
    category: SAMPLE_CATEGORIES[0],
    categoryId: '1',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: true,
    image: 'https://via.placeholder.com/1200x600?text=Politics+Race',
    imageCaption: 'Mogotio constituency map',
    status: 'published',
    viewCount: 1567,
    readTime: 4,
    createdAt: new Date('2026-05-31'),
    updatedAt: new Date('2026-05-31'),
    publishedAt: new Date('2026-05-31'),
  },
  {
    id: '4',
    title: '5G Formation Shows Cracks as Key Allies Drift',
    slug: '5g-formation-cracks-allies',
    excerpt: 'The once-united 5G political formation is showing signs of strain as key members reportedly distance themselves from leadership.',
    content: 'Sources within the 5G formation say internal disagreements over strategy and resource sharing are causing the alliance to fracture. Several key members have been spotted in meetings with rival camps, suggesting a major political realignment may be imminent.',
    category: SAMPLE_CATEGORIES[0],
    categoryId: '1',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Political+Formation',
    imageCaption: 'Political rally image',
    status: 'published',
    viewCount: 1234,
    readTime: 6,
    createdAt: new Date('2026-05-30'),
    updatedAt: new Date('2026-05-30'),
    publishedAt: new Date('2026-05-30'),
  },
  {
    id: '5',
    title: 'Farmers Receive Free Certified Seeds Ahead of Planting Season',
    slug: 'farmers-free-seeds-planting',
    excerpt: 'County government distributes certified seeds to over 5,000 farming families in what officials call a game-changer for food security.',
    content: 'The county government has launched a major initiative to distribute certified drought-resistant seeds to over 5,000 farming families across Baringo County. Officials say this move is critical for ensuring food security in the region and improving agricultural productivity.',
    category: SAMPLE_CATEGORIES[6],
    categoryId: '7',
    author: SAMPLE_AUTHORS[1],
    authorId: '2',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Agriculture',
    imageCaption: 'Farmers receiving seeds',
    status: 'published',
    viewCount: 892,
    readTime: 4,
    createdAt: new Date('2026-05-29'),
    updatedAt: new Date('2026-05-29'),
    publishedAt: new Date('2026-05-29'),
  },
  {
    id: '6',
    title: 'County Spends KSh 317M on Travel — Less Goes to Hospitals',
    slug: 'county-travel-spending-hospitals',
    excerpt: 'A damning audit reveals the county spent KSh 317 million on travel and accommodation while hospital budgets remain critically underfunded.',
    content: 'An independent audit has revealed shocking disparities in county spending, with officials traveling extensively at the taxpayers\' expense while critical health facilities lack basic supplies and equipment. The report has sparked calls for accountability and budget reforms.',
    category: SAMPLE_CATEGORIES[2],
    categoryId: '3',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Budget+Audit',
    imageCaption: 'County office building',
    status: 'published',
    viewCount: 2100,
    readTime: 8,
    createdAt: new Date('2026-05-28'),
    updatedAt: new Date('2026-05-28'),
    publishedAt: new Date('2026-05-28'),
  },
  {
    id: '7',
    title: 'Baringo United FC Qualify for National League Playoffs',
    slug: 'baringo-united-fc-playoffs',
    excerpt: 'In a thrilling finale, Baringo United secured their spot in the national league playoffs with a stunning 3-1 victory over Lake Side FC.',
    content: 'Baringo United Football Club has secured a place in the national league playoffs after an impressive victory over Lake Side FC. The team has shown remarkable improvement this season and coaches believe they have a genuine shot at winning the championship.',
    category: SAMPLE_CATEGORIES[7],
    categoryId: '8',
    author: SAMPLE_AUTHORS[2],
    authorId: '3',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Sports',
    imageCaption: 'Baringo United celebrating',
    status: 'published',
    viewCount: 1456,
    readTime: 3,
    createdAt: new Date('2026-05-27'),
    updatedAt: new Date('2026-05-27'),
    publishedAt: new Date('2026-05-27'),
  },
  {
    id: '8',
    title: 'Free Medical Camp This Weekend at Kabarnet Stadium',
    slug: 'free-medical-camp-kabarnet',
    excerpt: 'A mobile clinic will provide free health screening and treatment to residents at Kabarnet Stadium on Saturday and Sunday.',
    content: 'The county health department in partnership with international NGOs will hold a free medical camp at Kabarnet Stadium this weekend. Services will include health screening, treatment for common ailments, and health education sessions.',
    category: SAMPLE_CATEGORIES[1],
    categoryId: '2',
    author: SAMPLE_AUTHORS[1],
    authorId: '2',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Health',
    imageCaption: 'Medical camp setup',
    status: 'published',
    viewCount: 743,
    readTime: 2,
    createdAt: new Date('2026-05-26'),
    updatedAt: new Date('2026-05-26'),
    publishedAt: new Date('2026-05-26'),
  },
  {
    id: '9',
    title: 'Lake Baringo Water Levels Rise for First Time in a Decade',
    slug: 'lake-baringo-water-levels-rise',
    excerpt: 'After years of decline, Lake Baringo\'s water levels have risen significantly following improved water conservation efforts and rainfall.',
    content: 'Environmental experts say this is a positive sign for the region\'s ecosystem. The rise in water levels will have significant implications for local fishing communities and tourism in the area.',
    category: SAMPLE_CATEGORIES[6],
    categoryId: '7',
    author: SAMPLE_AUTHORS[3],
    authorId: '4',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Environment',
    imageCaption: 'Lake Baringo landscape',
    status: 'published',
    viewCount: 1123,
    readTime: 5,
    createdAt: new Date('2026-05-25'),
    updatedAt: new Date('2026-05-25'),
    publishedAt: new Date('2026-05-25'),
  },
  {
    id: '10',
    title: '15 New Classrooms to Be Built in Baringo North Schools',
    slug: 'new-classrooms-baringo-north',
    excerpt: 'A major infrastructure development programme aims to improve learning facilities across the county\'s northern region.',
    content: 'The county education department has announced plans to construct 15 new classrooms in Baringo North schools. The project, funded by the county government and development partners, is expected to ease overcrowding and improve learning outcomes.',
    category: SAMPLE_CATEGORIES[4],
    categoryId: '5',
    author: SAMPLE_AUTHORS[2],
    authorId: '3',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Education',
    imageCaption: 'School construction site',
    status: 'published',
    viewCount: 892,
    readTime: 4,
    createdAt: new Date('2026-05-24'),
    updatedAt: new Date('2026-05-24'),
    publishedAt: new Date('2026-05-24'),
  },
  {
    id: '11',
    title: 'County Records 420 New Cancer Cases Annually, Oncology Unit Urged',
    slug: 'cancer-cases-oncology-unit',
    excerpt: 'Health officials call for dedicated oncology services as cancer rates continue to climb in Baringo County.',
    content: 'New data from the county health department reveals alarming cancer statistics, with 420 new cases recorded annually. Medical professionals are calling for the establishment of a dedicated oncology unit and specialist services to handle the growing caseload.',
    category: SAMPLE_CATEGORIES[1],
    categoryId: '2',
    author: SAMPLE_AUTHORS[1],
    authorId: '2',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Health+Crisis',
    imageCaption: 'Hospital ward',
    status: 'published',
    viewCount: 1567,
    readTime: 6,
    createdAt: new Date('2026-05-23'),
    updatedAt: new Date('2026-05-23'),
    publishedAt: new Date('2026-05-23'),
  },
  {
    id: '12',
    title: 'Police Recover Stolen Livestock in Mogotio, Three Suspects Held',
    slug: 'police-recover-livestock-mogotio',
    excerpt: 'Over 200 head of cattle recovered in coordinated police operation; suspects being questioned.',
    content: 'Police in Mogotio have recovered over 200 head of cattle believed to have been stolen from local pastoralists. Three suspects have been arrested and are assisting police with investigations into a suspected livestock rustling ring.',
    category: SAMPLE_CATEGORIES[5],
    categoryId: '6',
    author: SAMPLE_AUTHORS[0],
    authorId: '1',
    featured: false,
    image: 'https://via.placeholder.com/1200x600?text=Security',
    imageCaption: 'Police officers',
    status: 'published',
    viewCount: 1034,
    readTime: 3,
    createdAt: new Date('2026-05-22'),
    updatedAt: new Date('2026-05-22'),
    publishedAt: new Date('2026-05-22'),
  },
]

interface ArticleState {
  articles: Article[]
  categories: Category[]
  authors: Author[]
  currentArticle: Article | null
  loading: boolean
  error: string | null
  pagination: {
    page: number
    limit: number
    total: number
  }
}

export const useArticleStore = defineStore('article', {
  state: (): ArticleState => ({
    articles: SAMPLE_ARTICLES,
    categories: SAMPLE_CATEGORIES,
    authors: SAMPLE_AUTHORS,
    currentArticle: null,
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: 12,
      total: SAMPLE_ARTICLES.length,
    },
  }),

  getters: {
    getArticles: (state) => state.articles,
    getCategories: (state) => state.categories,
    getAuthors: (state) => state.authors,
    getCurrentArticle: (state) => state.currentArticle,
    isLoading: (state) => state.loading,
    getError: (state) => state.error,
    getPagination: (state) => state.pagination,
    getFeaturedArticles: (state) =>
      state.articles.filter((a) => a.featured && a.status === 'published'),
    getArticlesByCategory: (state) => (categoryId: string) =>
      state.articles.filter((a) => a.categoryId === categoryId && a.status === 'published'),
  },

  actions: {
    async fetchArticles(page = 1, categoryId?: string) {
      this.loading = true
      this.error = null
      try {
        const query = new URLSearchParams({
          page: page.toString(),
          limit: this.pagination.limit.toString(),
        })
        if (categoryId) query.append('categoryId', categoryId)

        const response = await $fetch<{ data: PaginatedResponse<Article> }>(
          `/api/articles?${query}`
        )
        this.articles = response.data.items
        this.pagination = {
          page: response.data.page,
          limit: response.data.limit,
          total: response.data.total,
        }
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to fetch articles'
      } finally {
        this.loading = false
      }
    },

    async fetchArticleBySlug(slug: string) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ data: Article }>(`/api/articles/${slug}`)
        this.currentArticle = response.data
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to fetch article'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        const response = await $fetch<{ data: Category[] }>('/api/categories')
        this.categories = response.data
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to fetch categories'
      }
    },

    async fetchAuthors() {
      try {
        const response = await $fetch<{ data: Author[] }>('/api/authors')
        this.authors = response.data
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Failed to fetch authors'
      }
    },

    setCurrentArticle(article: Article | null) {
      this.currentArticle = article
    },

    clearError() {
      this.error = null
    },
  },
})
