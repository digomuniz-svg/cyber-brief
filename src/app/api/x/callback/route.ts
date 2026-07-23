import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  if (error) {
    return new Response(`<html><body><h1>Auth cancelled</h1><p>${error}</p></body></html>`, {
      headers: { 'content-type': 'text/html' },
    })
  }

  if (!code || !state) {
    return new Response('<html><body><h1>Missing code or state</h1></body></html>', {
      headers: { 'content-type': 'text/html' },
    })
  }

  const cookie = request.cookies.get('x_verifier')?.value
  if (!cookie) {
    return new Response('<html><body><h1>Session expired. Try again.</h1></body></html>', {
      headers: { 'content-type': 'text/html' },
    })
  }

  const [storedState, codeVerifier] = cookie.split(':')
  if (state !== storedState) {
    return new Response('<html><body><h1>State mismatch. Try again.</h1></body></html>', {
      headers: { 'content-type': 'text/html' },
    })
  }

  const clientId = process.env.X_CLIENT_ID
  const clientSecret = process.env.X_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    return new Response('<html><body><h1>Server not configured</h1></body></html>', {
      headers: { 'content-type': 'text/html' },
    })
  }

  try {
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64url')
    const body = new URLSearchParams({
      code,
      grant_type: 'authorization_code',
      client_id: clientId,
      redirect_uri: 'https://cyber-brief-ten.vercel.app/api/x/callback',
      code_verifier: codeVerifier,
    })

    const tokenRes = await fetch('https://api.x.com/2/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${basic}`,
      },
      body: body.toString(),
    })

    if (!tokenRes.ok) {
      const errText = await tokenRes.text()
      return new Response(`<html><body><h1>Token exchange failed</h1><pre>${errText}</pre></body></html>`, {
        headers: { 'content-type': 'text/html' },
      })
    }

    const data = await tokenRes.json()
    const refreshToken = data.refresh_token

    return new Response(
      `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>✓ Authorized</title>
<style>
body { background: #0d0d1a; color: #00ff41; font-family: monospace; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
.card { background: #0a0a0f; border: 1px solid #00ff41; border-radius: 8px; padding: 2rem; max-width: 600px; text-align: center; }
code { display: block; background: #1a1a2e; padding: 1rem; border-radius: 4px; word-break: break-all; font-size: 12px; margin: 1rem 0; color: #00d4ff; }
.btn { background: #00ff41; color: #000; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; font-family: monospace; font-weight: bold; }
.btn:hover { background: #00cc33; }
</style>
</head>
<body>
<div class="card">
<h1>✓ X Authorized</h1>
<p style="color:#888;font-size:14px;">Add this to Vercel as <strong>X_REFRESH_TOKEN</strong>:</p>
<code id="token">${refreshToken}</code>
<button class="btn" onclick="navigator.clipboard.writeText(document.getElementById('token').innerText)">Copy Token</button>
<p style="color:#666;font-size:12px;margin-top:1rem;">After adding to Vercel, redeploy.</p>
</div>
</body>
</html>`,
      { headers: { 'content-type': 'text/html' } }
    )
  } catch (err) {
    return new Response(`<html><body><h1>Error</h1><pre>${String(err)}</pre></body></html>`, {
      headers: { 'content-type': 'text/html' },
    })
  }
}
