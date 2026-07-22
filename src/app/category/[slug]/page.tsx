import { supabase } from "@/lib/supabase";
import { Article } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";
import { CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getArticlesByCategory(slug: string): Promise<Article[]> {
  if (!supabase) return [];
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("category", slug)
    .order("published_at", { ascending: false })
    .limit(50);
  return (data as Article[]) || [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Not Found" };
  return {
    title: `${category.name} — Cyber Brief`,
    description: category.description,
  };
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

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const articles = await getArticlesByCategory(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-zinc-600 hover:text-[#00ff41] transition-colors"
        >
          ← All Briefings
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-2xl">{categoryIcons[slug] || "📄"}</span>
          <div>
            <h1 className="text-3xl font-bold text-zinc-100 capitalize">{category.name}</h1>
            <p className="mt-1 text-sm text-zinc-500">{category.description}</p>
          </div>
        </div>
        <div className="matrix-divider mt-4" />
      </div>

      {articles.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-[#0d0d1a] p-12 text-center">
          <p className="text-zinc-500">No articles in this category yet.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
