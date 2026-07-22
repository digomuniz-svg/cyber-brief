'use client'

import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants'

export function Header() {
  return (
    <header className="border-b border-[#00ff41]/10 bg-[#0a0a0f]/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-lg font-bold tracking-wider text-[#00ff41] cyber-glitch">
            {SITE_CONFIG.name}
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-xs uppercase tracking-widest">
          <Link
            href="/"
            className="rounded px-3 py-1.5 text-zinc-500 transition-all hover:text-[#00ff41] hover:bg-[#00ff41]/5"
          >
            Home
          </Link>
          <Link
            href="/category/vulnerability"
            className="rounded px-3 py-1.5 text-zinc-500 transition-all hover:text-[#00ff41] hover:bg-[#00ff41]/5"
          >
            Vulns
          </Link>
          <Link
            href="/category/breach"
            className="rounded px-3 py-1.5 text-zinc-500 transition-all hover:text-[#00ff41] hover:bg-[#00ff41]/5"
          >
            Breaches
          </Link>
          <Link
            href="/category/malware"
            className="rounded px-3 py-1.5 text-zinc-500 transition-all hover:text-[#00ff41] hover:bg-[#00ff41]/5"
          >
            Malware
          </Link>
          <Link
            href="/about"
            className="rounded px-3 py-1.5 text-zinc-500 transition-all hover:text-[#00ff41] hover:bg-[#00ff41]/5"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  )
}
