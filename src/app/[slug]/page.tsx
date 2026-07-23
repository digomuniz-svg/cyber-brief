import { supabase } from "@/lib/supabase";
import { Article } from "@/lib/types";
import { Newsletter } from "@/components/Newsletter";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getArticle(slug: string): Promise<Article | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();
  return data as Article | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Not Found" };
  return {
    title: article.title,
    description: article.summary.slice(0, 160),
    openGraph: {
      title: article.title,
      description: article.summary.slice(0, 160),
      type: "article",
      publishedTime: article.published_at,
      authors: [article.source_name],
    },
  };
}

const categoryConfig: Record<string, { border: string; bg: string; text: string; icon: string }> = {
  vulnerability: { border: 'border-red-900/50', bg: 'bg-red-900/20', text: 'text-red-400', icon: '🐛' },
  breach: { border: 'border-orange-900/50', bg: 'bg-orange-900/20', text: 'text-orange-400', icon: '🔓' },
  malware: { border: 'border-purple-900/50', bg: 'bg-purple-900/20', text: 'text-purple-400', icon: '🦠' },
  threats: { border: 'border-blue-900/50', bg: 'bg-blue-900/20', text: 'text-blue-400', icon: '👤' },
  research: { border: 'border-cyan-900/50', bg: 'bg-cyan-900/20', text: 'text-cyan-400', icon: '🔬' },
  management: { border: 'border-zinc-700', bg: 'bg-zinc-800/20', text: 'text-zinc-400', icon: '📋' },
  general: { border: 'border-zinc-700', bg: 'bg-zinc-800/20', text: 'text-zinc-400', icon: '📡' },
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const cfg = categoryConfig[article.category] || categoryConfig.general;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {/* Back link */}
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-zinc-600 hover:text-[#00ff41] transition-colors"
      >
        ← Back to briefings
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <span className={`rounded ${cfg.bg} ${cfg.text} flex items-center gap-1 border ${cfg.border} px-2.5 py-1 text-xs font-medium`}>
            {cfg.icon} {article.category}
          </span>
          <span className="text-xs text-zinc-600">{article.source_name}</span>
          <span className="text-xs text-zinc-600">
            {new Date(article.published_at).toLocaleDateString("en-US", {
              year: "numeric", month: "long", day: "numeric",
            })}
          </span>
        </div>

        <h1 className="text-3xl font-bold leading-tight text-zinc-100">
          {article.title}
        </h1>
      </div>

      <div className="matrix-divider mb-8" />

      {/* Summary */}
      <div className="mb-8 rounded-xl border border-[#00ff41]/10 bg-[#0d0d1a] p-6">
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-[#00ff41]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00ff41]" />
          AI-Generated Summary
        </div>
        <p className="text-base leading-relaxed text-zinc-300 whitespace-pre-line">
          {article.summary}
        </p>
      </div>

      {/* Tags */}
      {article.tags && article.tags.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-xs text-zinc-500 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Source */}
      <div className="mb-8 rounded-lg border border-zinc-800 bg-[#0d0d1a]/50 p-4">
        <p className="text-sm text-zinc-500">
          <span className="font-medium text-zinc-400">Source:</span>{" "}
          <a
            href={article.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00d4ff] hover:text-[#00ff41] underline underline-offset-2 transition-colors"
          >
            {article.source_name} ↗
          </a>
        </p>
        <p className="mt-1 text-xs text-zinc-700">
          This is an AI-generated summary. For complete details, read the original article.
        </p>
      </div>

      <div className="mb-10">
        <Newsletter />
      </div>

      <div className="flex justify-center">
        <Link
          href="/"
          className="rounded-lg border border-[#00ff41]/30 bg-[#00ff41]/5 px-6 py-2.5 text-sm font-medium text-[#00ff41] transition-all hover:bg-[#00ff41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.15)]"
        >
          ← Back to Briefings
        </Link>
      </div>
    </article>
  );
}
