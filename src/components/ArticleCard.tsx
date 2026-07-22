import Link from 'next/link'
import { Article } from '@/lib/types'

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const categoryConfig: Record<string, { border: string; bg: string; text: string; icon: string }> = {
    vulnerability: { border: 'border-red-900/50', bg: 'bg-red-900/20', text: 'text-red-400', icon: '🐛' },
    breach: { border: 'border-orange-900/50', bg: 'bg-orange-900/20', text: 'text-orange-400', icon: '🔓' },
    malware: { border: 'border-purple-900/50', bg: 'bg-purple-900/20', text: 'text-purple-400', icon: '🦠' },
    threats: { border: 'border-blue-900/50', bg: 'bg-blue-900/20', text: 'text-blue-400', icon: '👤' },
    research: { border: 'border-cyan-900/50', bg: 'bg-cyan-900/20', text: 'text-cyan-400', icon: '🔬' },
    management: { border: 'border-zinc-700', bg: 'bg-zinc-800/20', text: 'text-zinc-400', icon: '📋' },
    general: { border: 'border-zinc-700', bg: 'bg-zinc-800/20', text: 'text-zinc-400', icon: '📡' },
  }

  const cfg = categoryConfig[article.category] || categoryConfig.general

  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime()
    const hours = Math.floor(diff / 3600000)
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <article className={`cyber-card group rounded-lg border ${cfg.border} bg-[#0d0d1a]/80 p-5`}>
      <div className="mb-3 flex items-center gap-2">
        <span className={`rounded ${cfg.bg} ${cfg.text} flex items-center gap-1 border ${cfg.border} px-2 py-0.5 text-xs font-medium`}>
          {cfg.icon} {article.category}
        </span>
        <span className="text-xs text-zinc-600">{article.source_name}</span>
        <span className="text-xs text-zinc-600">{timeAgo(article.published_at)}</span>
      </div>

      <Link href={`/${article.slug}`}>
        <h2 className="mb-2 text-base font-bold leading-tight text-zinc-200 group-hover:text-[#00ff41] transition-colors">
          {article.title}
        </h2>
      </Link>

      <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-zinc-500">
        {article.summary}
      </p>

      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded bg-zinc-800/50 px-2 py-0.5 text-xs text-zinc-600 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
