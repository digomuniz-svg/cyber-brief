const GROQ_API_KEY = process.env.GROQ_API_KEY || ''

export async function summarizeArticle(title: string, content: string, sourceName: string): Promise<{
  summary: string
  category: string
  tags: string[]
}> {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are a cybersecurity news curator. Always respond with valid JSON only, no markdown.',
        },
        {
          role: 'user',
          content: `Summarize this article for a technical audience.

Title: "${title}"
Source: ${sourceName}
Content: ${content.slice(0, 5000)}

Return JSON: { "summary": "2-3 paragraph summary in English", "category": "vulnerability|breach|malware|threats|research|management|general", "tags": ["tag1", "tag2", "tag3"] }`,
        },
      ],
      temperature: 0.3,
      max_tokens: 1024,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Groq API ${response.status}: ${errorText.slice(0, 200)}`)
  }

  const data = await response.json()
  const text = data.choices?.[0]?.message?.content || ''

  try {
    const parsed = JSON.parse(text)
    return {
      summary: parsed.summary || '',
      category: parsed.category || 'general',
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
    }
  } catch {
    return {
      summary: text,
      category: 'general',
      tags: [],
    }
  }
}
