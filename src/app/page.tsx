export const dynamic = 'force-dynamic'

import { supabase } from "@/lib/supabase";
import { ArticleCard } from "@/components/ArticleCard";
import { Newsletter } from "@/components/Newsletter";
import { Article } from "@/lib/types";
import { CATEGORIES, SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";

async function getLatestArticles(): Promise<Article[]> {
  if (!supabase) return [];
  const { data } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false })
    .limit(30);
  return (data as Article[]) || [];
}

const categoryIcons: Record<string, string> = {
  vulnerability: "🐛",
  breach: "🔓",
  malware: "🦠",
  threats: "👤",
  research: "🔬",
  management: "📋",
  general: "📡",
};

export default async function HomePage() {
  const articles = await getLatestArticles();
  const featured = articles[0];
  const latest = articles.slice(1, 13);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* Hero */}
      <section className="relative mb-10 overflow-hidden rounded-xl border border-[#00ff41]/20 bg-[#0d0d1a] p-8 text-center scan-line">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,255,65,0.08)_0%,_transparent_70%)]" />
        <div className="relative">
          <h1 className="cyber-glitch mb-2 text-5xl font-bold tracking-wider text-[#00ff41]">
            {SITE_CONFIG.name}
          </h1>
          <div className="matrix-divider mx-auto mb-4 w-48" />
          <p className="terminal-prompt mx-auto max-w-2xl text-lg text-zinc-400">
            {SITE_CONFIG.description}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-600">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00ff41] animate-pulse" />
            <span>LIVE FEED</span>
            <span className="text-zinc-700">|</span>
            <span>{articles.length} briefings available</span>
            <span className="text-zinc-700">|</span>
            <span>Updated every 4h</span>
          </div>
        </div>
      </section>

      {/* Breaking News Ticker */}
      {articles.length > 3 && (
        <section className="mb-8 overflow-hidden rounded border border-[#ff003c]/30 bg-[#1a0a0f] px-0 py-2">
          <div className="flex items-center gap-3">
            <span className="ml-3 shrink-0 rounded bg-[#ff003c] px-2 py-0.5 text-xs font-bold tracking-wider text-white uppercase">
              Breaking
            </span>
            <div className="overflow-hidden">
              <div className="ticker-track text-sm text-zinc-300">
                {articles.slice(0, 10).map((a, i) => (
                  <span key={a.id}>
                    <Link href={`/${a.slug}`} className="hover:text-[#00ff41] transition-colors">
                      {a.title}
                    </Link>
                    {i < 9 && <span className="mx-4 text-zinc-700">//</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Article */}
      {featured && (
        <section className="mb-10">
          <h2 className="terminal-prompt mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]">
            Featured Briefing
          </h2>
          <Link
            href={`/${featured.slug}`}
            className="neon-border cyber-card group relative block overflow-hidden rounded-xl bg-[#0d0d1a] p-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded border border-[#00ff41]/30 bg-[#00ff41]/10 px-2 py-0.5 text-xs font-medium text-[#00ff41]">
                    {featured.category}
                  </span>
                  <span className="text-xs text-zinc-600">{featured.source_name}</span>
                </div>
                <h3 className="mb-2 text-2xl font-bold leading-tight text-zinc-100 group-hover:text-[#00ff41] transition-colors">
                  {featured.title}
                </h3>
                <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {featured.summary}
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-[#00d4ff] group-hover:text-[#00ff41] transition-colors">
                  Read briefing →
                </span>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <span className="text-5xl opacity-20">📡</span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Latest News */}
      <section className="mb-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="terminal-prompt text-sm font-semibold uppercase tracking-[0.2em] text-[#00ff41]">
            Latest News
          </h2>
          <span className="text-xs text-zinc-600">{articles.length} articles</span>
        </div>

        {latest.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d1a] p-12 text-center">
            <p className="text-zinc-500">No articles yet. Processing first batch...</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="mb-10 max-w-md">
        <Newsletter />
      </section>

      {/* Categories */}
      <section className="mb-10">
        <div className="matrix-divider mb-6" />
        <h2 className="terminal-prompt mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#00d4ff]">
          Browse by Category
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="cyber-card group rounded-lg border border-zinc-800 bg-[#0d0d1a]/60 p-4 transition-all"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-lg">{categoryIcons[cat.slug] || "📄"}</span>
                <h3 className="font-semibold text-zinc-200 capitalize group-hover:text-[#00ff41] transition-colors">
                  {cat.name}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-zinc-500">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
