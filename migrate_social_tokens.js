const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey)

const sql = fs.readFileSync(path.join(process.cwd(), 'docs', 'schema.sql'), 'utf8')

async function main() {
  // Check if social_tokens already exists
  const { data: existing } = await supabase
    .from('social_tokens')
    .select('service')
    .limit(1)
    .maybeSingle()

  if (existing) {
    console.log('social_tokens table already exists')
    return
  }

  // Extract just the social_tokens creation SQL
  const socialTokensSQL = sql.slice(sql.indexOf('-- Social tokens'))

  console.log('Creating social_tokens table...')

  // Execute via Supabase management API
  const projectRef = supabaseUrl.match(/https:\/\/(.+)\.supabase\.co/)?.[1]
  if (!projectRef) {
    console.error('Could not extract project ref from URL:', supabaseUrl)
    return
  }

  const managementUrl = `https://api.supabase.com/v1/projects/${projectRef}/sql`
  const managementKey = process.env.SUPABASE_SERVICE_KEY

  const res = await fetch(managementUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${managementKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: socialTokensSQL }),
  })

  if (res.ok) {
    console.log('social_tokens table created successfully!')
  } else {
    const err = await res.text()
    console.error('Failed to create table:', err)
  }
}

main().catch(console.error)