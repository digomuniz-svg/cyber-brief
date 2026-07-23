import Parser from 'rss-parser'
import { RSS_SOURCES } from './constants'
import { summarizeArticle } from './groq'
import { getSupabaseAdmin } from './supabase'

const parser = new Parser({
  headers: {
    'User-Agent': 'CyberBrief/1.0 (+https://cyber-brief-ten.vercel.app)',
    'Accept': 'application/rss+xml, application/xml, text/xml, application/atom+xml',
  },
})

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .slice(0, 200)
}


export async function fetchAndProcessArticles(limit: number = 10): Promise<{
  inserted: number
  skipped: number
  errors: string[]
  sources_processed: number
  items_found: number
  articles: { id: string; title: string; slug: string; summary: string; category: string; tags: string[]; source_url: string; source_name: string }[]
}> {
  let inserted = 0
  let skipped = 0
  const errors: string[] = []
  let sourcesProcessed = 0
  let totalItems = 0
  const articles: { id: string; title: string; slug: string; summary: string; category: string; tags: string[]; source_url: string; source_name: string }[] = []

  const admin = getSupabaseAdmin()
  if (!admin) {
    return { inserted, skipped, errors: ['Supabase not configured'], sources_processed: 0, items_found: 0, articles: [] }
  }

  for (const source of RSS_SOURCES) {
    try {
      const feed = await parser.parseURL(source.url)
      const items = (feed.items || []).slice(0, limit)
      totalItems += items.length

      if (items.length === 0) {
        errors.push(`${source.name}: 0 items found`)
        continue
      }

      sourcesProcessed++

      for (const item of items) {
        const title = item.title || 'Untitled'
        const link = item.link || ''
        const content = item.contentSnippet || item.content || ''

        if (!content) {
          errors.push(`${source.name}: empty content for "${title}"`)
          skipped++
          continue
        }

        const { data: existing } = await admin
          .from('articles')
          .select('id')
          .or(`source_url.eq.${link},title.eq.${title.replace(/'/g, "''")}`)
          .maybeSingle()

        if (existing) {
          skipped++
          continue
        }

        let summarized: { summary: string; category: string; tags: string[] }
        try {
          summarized = await summarizeArticle(title, content, source.name)
        } catch (sumErr) {
          errors.push(`${source.name}: Gemini error for "${title.slice(0, 50)}": ${String(sumErr).slice(0, 150)}`)
          skipped++
          continue
        }

        const slug = slugify(title)

        const { data: slugCheck } = await admin
          .from('articles')
          .select('slug')
          .eq('slug', slug)
          .maybeSingle()

        const finalSlug = slugCheck ? `${slug}-${Date.now()}` : slug

        const pubDate = item.pubDate || item.isoDate || new Date().toISOString()

        const { data: insertedArticle, error: insertErr } = await admin.from('articles').insert({
          title,
          slug: finalSlug,
          summary: summarized.summary,
          source_url: link,
          source_name: source.name,
          category: summarized.category,
          tags: summarized.tags,
          image_url: item.enclosure?.url || null,
          published_at: pubDate,
        }).select('id, title, slug, summary, category, tags, source_url, source_name').single()

        if (insertErr) {
          errors.push(`${source.name}: insert error for "${title.slice(0, 50)}": ${insertErr.message}`)
          skipped++
          continue
        }

        if (insertedArticle) {
          articles.push(insertedArticle)
        }
        inserted++
      }
    } catch (error) {
      errors.push(`${source.name}: ${String(error).slice(0, 200)}`)
    }
  }

  return { inserted, skipped, errors, sources_processed: sourcesProcessed, items_found: totalItems, articles }
}
