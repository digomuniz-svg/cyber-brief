import { supabase } from "@/lib/supabase";
import { CATEGORIES, SITE_CONFIG } from "@/lib/constants";

export default async function sitemap() {
  let articleUrls: Array<{
    url: string;
    lastModified: Date;
    changeFrequency: "daily";
    priority: number;
  }> = [];

  if (supabase) {
    const { data: articles } = await supabase
      .from("articles")
      .select("slug, updated_at, published_at")
      .order("published_at", { ascending: false });

    if (articles) {
      articleUrls = articles.map(
        (article: { slug: string; updated_at: string | null; published_at: string }) => ({
          url: `${SITE_CONFIG.url}/${article.slug}`,
          lastModified: new Date(article.updated_at || article.published_at),
          changeFrequency: "daily" as const,
          priority: 0.8,
        })
      );
    }
  }

  const categoryUrls = CATEGORIES.map((cat) => ({
    url: `${SITE_CONFIG.url}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date(),
      changeFrequency: "hourly" as const,
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    },
    ...categoryUrls,
    ...articleUrls,
  ];
}
