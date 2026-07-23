interface ArticleData {
  id: string
  title: string
  slug: string
  summary: string
  category: string
  tags: string[]
  source_url: string
  source_name: string
}

const GROQ_API_KEY = process.env.GROQ_API_KEY || ''

const X_CLIENT_ID = process.env.X_CLIENT_ID || ''
const X_CLIENT_SECRET = process.env.X_CLIENT_SECRET || ''
const X_REFRESH_TOKEN = process.env.X_REFRESH_TOKEN || ''

const LINKEDIN_TOKEN = process.env.LINKEDIN_ACCESS_TOKEN || ''

async function generateSocialPost(article: ArticleData): Promise<{ x: string; linkedin: string }> {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content:
            'You are a cybersecurity social media manager. Generate engaging posts from article data. Respond with valid JSON only.',
        },
        {
          role: 'user',
          content: `Generate social media posts for this cybersecurity article.

Title: "${article.title}"
Category: ${article.category}
Tags: ${article.tags.join(', ')}
Summary: ${article.summary.slice(0, 500)}
URL: ${article.source_url}

Return JSON format:
{
  "x": "Post for X/Twitter (max 250 chars, include relevant emoji, include the URL)",
  "linkedin": "Post for LinkedIn (2-3 short paragraphs with emojis, include URL at the end)"
}`,
        },
      ],
      temperature: 0.4,
      max_tokens: 512,
    }),
  })

  if (!response.ok) {
    throw new Error(`Groq API ${response.status}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content || ''

  try {
    const parsed = JSON.parse(text)
    return {
      x: parsed.x || article.title,
      linkedin: parsed.linkedin || article.summary,
    }
  } catch {
    return {
      x: `🔐 ${article.title} ${article.source_url}`,
      linkedin: `🔐 **${article.title}**\n\n${article.summary.slice(0, 400)}\n\n${article.source_url}`,
    }
  }
}

async function getStoredRefreshToken(): Promise<string | null> {
  const { getSupabaseAdmin } = await import('./supabase')
  const admin = getSupabaseAdmin()
  if (!admin) return null

  const { data } = await admin.from('social_tokens').select('refresh_token').eq('service', 'x').maybeSingle()
  return data?.refresh_token || null
}

async function saveRefreshToken(token: string): Promise<void> {
  const { getSupabaseAdmin } = await import('./supabase')
  const admin = getSupabaseAdmin()
  if (!admin) return

  await admin.from('social_tokens').upsert(
    { service: 'x', refresh_token: token, updated_at: new Date().toISOString() },
    { onConflict: 'service' }
  )
}

export async function postToX(text: string): Promise<boolean> {
  if (!X_CLIENT_ID || !X_CLIENT_SECRET) {
    console.log('[social] X OAuth 2.0 credentials not configured — skipping')
    return false
  }

  try {
    let refreshToken = await getStoredRefreshToken() || X_REFRESH_TOKEN

    if (!refreshToken) {
      console.log('[social] No X refresh token available')
      return false
    }

    const { TwitterApi } = await import('twitter-api-v2')

    const oauth2Client = new TwitterApi({
      clientId: X_CLIENT_ID,
      clientSecret: X_CLIENT_SECRET,
    })

    const oauth2User = await oauth2Client.refreshOAuth2Token(refreshToken)

    if (oauth2User.refreshToken) {
      await saveRefreshToken(oauth2User.refreshToken)
    }

    const tweet = await oauth2User.client.v2.tweet(text)
    console.log('[social] Posted to X successfully:', tweet.data.id)
    return true
  } catch (error: any) {
    if (error?.data?.detail === 'credits depleted') {
      console.log('[social] X API credits depleted for this month')
    } else {
      console.error('[social] Failed to post to X:', error)
    }
    return false
  }
}

export async function postToLinkedIn(text: string): Promise<boolean> {
  if (!LINKEDIN_TOKEN) {
    console.log('[social] LinkedIn credentials not configured — skipping')
    return false
  }

  try {
    const userResponse = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${LINKEDIN_TOKEN}` },
    })
    if (!userResponse.ok) {
      console.error('[social] Failed to get LinkedIn user info')
      return false
    }
    const userData = await userResponse.json()
    const personUrn = `urn:li:person:${userData.sub}`

    const response = await fetch('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${LINKEDIN_TOKEN}`,
        'Content-Type': 'application/json',
        'X-Restli-Protocol-Version': '2.0.0',
      },
      body: JSON.stringify({
        author: personUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: {
              text,
            },
            shareMediaCategory: 'NONE',
          },
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
        },
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('[social] LinkedIn API error:', err)
      return false
    }

    console.log('[social] Posted to LinkedIn successfully')
    return true
  } catch (error) {
    console.error('[social] Failed to post to LinkedIn:', error)
    return false
  }
}

export async function publishArticleToSocial(article: ArticleData): Promise<{ posted: boolean; x: boolean; linkedin: boolean }> {
  try {
    const posts = await generateSocialPost(article)
    const [xResult, liResult] = await Promise.allSettled([
      postToX(posts.x),
      postToLinkedIn(posts.linkedin),
    ])

    return {
      posted: xResult.status === 'fulfilled' || liResult.status === 'fulfilled',
      x: xResult.status === 'fulfilled' && xResult.value,
      linkedin: liResult.status === 'fulfilled' && liResult.value,
    }
  } catch (error) {
    console.error('[social] Failed to publish article:', error)
    return { posted: false, x: false, linkedin: false }
  }
}
