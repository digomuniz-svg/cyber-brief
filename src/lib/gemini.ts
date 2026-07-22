const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''

async function callGemini(prompt: string): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Gemini API ${response.status}: ${errorText.slice(0, 200)}`)
  }

  const data = await response.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
}

export async function summarizeArticle(title: string, content: string, sourceName: string): Promise<{
  summary: string
  category: string
  tags: string[]
}> {
  const prompt = `You are a cybersecurity news curator. Summarize the following article for a technical audience.

Article title: "${title}"
Source: ${sourceName}
Content: ${content.slice(0, 5000)}

Return ONLY a JSON object with these fields:
1. "summary": A concise 2-3 paragraph summary in English highlighting the key facts, impact, and technical details.
2. "category": One of these exact values: "vulnerability", "breach", "malware", "threats", "research", "management", "general"
3. "tags": An array of 3-5 relevant tags (e.g., ["ransomware", "cve-2024-xxx", "microsoft"])

JSON:`

  const text = await callGemini(prompt)
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()

  try {
    const parsed = JSON.parse(cleaned)
    return {
      summary: parsed.summary || '',
      category: parsed.category || 'general',
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
    }
  } catch {
    return {
      summary: cleaned,
      category: 'general',
      tags: [],
    }
  }
}
