import { SITE_CONFIG } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-[#00ff41]/10 bg-[#0a0a0f] mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 text-center">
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
        </div>
      </div>
    </footer>
  )
}
