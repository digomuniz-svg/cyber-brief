export interface Article {
  id: string
  title: string
  slug: string
  summary: string
  source_url: string
  source_name: string
  category: string
  tags: string[]
  image_url: string | null
  views: number
  published_at: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
}

export interface RssSource {
  name: string
  url: string
  category: string
}
