import { SITE_CONFIG } from '@/lib/constants'
import { BuyMeACoffee } from './BuyMeACoffee'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-[#00ff41]/10 bg-[#0a0a0f] mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <BuyMeACoffee />



          <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#0a66c2]/30 bg-[#0a66c2]/5 px-4 py-2 text-xs font-medium text-[#0a66c2] transition-all hover:bg-[#0a66c2]/10 hover:shadow-[0_0_10px_rgba(10,102,194,0.1)]"
          >
            ▶ Follow on LinkedIn
          </a>
          <a
            href={SITE_CONFIG.social.x}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-600/30 bg-zinc-600/5 px-4 py-2 text-xs font-medium text-zinc-400 transition-all hover:bg-zinc-600/10 hover:shadow-[0_0_10px_rgba(255,255,255,0.05)]"
          >
            𝕏 Follow on X
          </a>
          <a
            href={`mailto:${SITE_CONFIG.social.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#00d4ff]/30 bg-[#00d4ff]/5 px-4 py-2 text-xs font-medium text-[#00d4ff] transition-all hover:bg-[#00d4ff]/10 hover:shadow-[0_0_10px_rgba(0,212,255,0.1)]"
          >
            ✉ Send us an email
          </a>
          </div>

          <div className="matrix-divider mb-2 w-32" />
          <p className="text-sm font-semibold tracking-wider text-[#00ff41]">
            {SITE_CONFIG.name}
          </p>
          <p className="max-w-md text-xs leading-relaxed text-zinc-600">
            AI-powered cybersecurity news aggregation. All summaries are AI-generated.
            Always refer to the original source for full details.
          </p>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest text-zinc-700">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.name}</span>
            <span>/</span>
            <span>Powered by Groq AI</span>
          </div>
          <Link
            href="/privacy"
            className="text-[10px] uppercase tracking-widest text-zinc-600 hover:text-[#00d4ff] transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
