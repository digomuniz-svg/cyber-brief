import { NextResponse } from 'next/server'
import { fetchAndProcessArticles } from '@/lib/rss'
import { publishArticleToSocial } from '@/lib/social'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const maxDuration = 300

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')

  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const url = new URL(request.url)
  const limitParam = url.searchParams.get('limit')
  const limit = limitParam ? parseInt(limitParam, 10) : 10

  try {
    const result = await fetchAndProcessArticles(limit)

    const socialResults: { x: boolean; linkedin: boolean }[] = []
    let socialCount = 0
    for (const article of result.articles) {
      if (socialCount >= 3) break
      const socialResult = await publishArticleToSocial(article)
      socialResults.push(socialResult)
      if (socialResult.posted) {
        socialCount++
        await new Promise((r) => setTimeout(r, 2000))
      }
    }

    return NextResponse.json({
      success: true,
      inserted: result.inserted,
      skipped: result.skipped,
      errors: result.errors.slice(0, 20),
      sources_processed: result.sources_processed,
      items_found: result.items_found,
      social_posts: socialResults.length,
      limit,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Cron job failed:', error)
    return NextResponse.json(
      { error: 'Failed to process articles', message: String(error) },
      { status: 500 }
    )
  }
}
