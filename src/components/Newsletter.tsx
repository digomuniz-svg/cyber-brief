'use client'

import { useState, FormEvent } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(data.message)
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error)
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong')
    }
  }

  return (
    <section className="rounded-xl border border-[#00d4ff]/20 bg-[#0d0d1a] p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-lg">📬</span>
        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#00d4ff]">
          Weekly Briefing
        </h3>
      </div>
      <p className="mb-4 text-sm text-zinc-500">
        Get the top cybersecurity stories delivered to your inbox every week.
      </p>

      {status === 'success' ? (
        <p className="text-sm text-[#00ff41]">✓ {message}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-sm text-zinc-300 placeholder-zinc-600 outline-none focus:border-[#00d4ff]/50 transition-colors"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="shrink-0 rounded-lg bg-[#00d4ff]/10 border border-[#00d4ff]/30 px-4 py-2 text-sm font-medium text-[#00d4ff] transition-all hover:bg-[#00d4ff]/20 disabled:opacity-50"
          >
            {status === 'loading' ? '...' : 'Subscribe'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-2 text-xs text-red-400">{message}</p>
      )}
    </section>
  )
}
