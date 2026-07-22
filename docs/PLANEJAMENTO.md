# InfoSec Daily — Planejamento

> Blog automatizado de Segurança da Informação em inglês.
> Agrega notícias de fontes confiáveis, resume com IA e publica automaticamente.

---

## Stack

| Tecnologia | Uso |
|---|---|
| **Next.js 15** (App Router) | Blog SSR + SEO |
| **Supabase** | PostgreSQL + Storage |
| **OpenAI API** | Summarization + tradução para inglês |
| **Vercel** | Hosting + Cron Jobs |
| **RSS-parser** | Coleta de feeds |
| **AdSense** | Monetização |

## Fontes RSS (Cyber Security)

| Fonte | RSS |
|---|---|
| The Hacker News | `https://thehackernews.com/feeds/posts/default` |
| BleepingComputer | `https://www.bleepingcomputer.com/feed/` |
| KrebsOnSecurity | `https://krebsonsecurity.com/feed/` |
| SecurityWeek | `https://www.securityweek.com/feed/` |
| PortSwigger Research | `https://portswigger.net/research/rss` |
| Dark Reading | `https://www.darkreading.com/rss.xml` |
| CSO Online | `https://www.csoonline.com/feed/` |
| NVD (CVEs) | `https://nvd.nist.gov/feeds/xml/cve/nvdcve-2.0.xml` |
| SANS ISC | `https://isc.sans.edu/rssfeed.xml` |
| Talos Intelligence | `https://blog.talosintelligence.com/feeds/posts/default` |

## Fluxo de Funcionamento

```
[Cron Job Vercel] a cada 4 horas
       ↓
  Busca RSS das 10+ fontes
       ↓
  Filtra artigos das últimas 24h
       ↓
  Para cada artigo NÃO duplicado:
       ↓
  [OpenAI API] → Resume em inglês (2-3 parágrafos)
       ↓
  Salva no Supabase (title, summary, source_url, source_name, category, published_at)
       ↓
  Next.js ISR → Revalida página inicial + categoria
       ↓
  Visitante → vê artigo → AdSense → receita
```

## Modelo de Dados

```sql
articles
├── id UUID PK
├── title TEXT NOT NULL
├── slug TEXT UNIQUE NOT NULL
├── summary TEXT NOT NULL (resumo gerado pela IA)
├── source_url TEXT NOT NULL (link original)
├── source_name TEXT NOT NULL (ex: "The Hacker News")
├── category TEXT (vulnerability, breach, malware, event, etc.)
├── tags TEXT[]
├── image_url TEXT
├── views INTEGER DEFAULT 0
├── published_at TIMESTAMPTZ
├── created_at TIMESTAMPTZ DEFAULT now()
└── updated_at TIMESTAMPTZ DEFAULT now()

categories
├── id UUID PK
├── name TEXT UNIQUE
├── slug TEXT UNIQUE
└── description TEXT

subscribers (futuro - newsletter)
├── id UUID PK
├── email TEXT UNIQUE
├── created_at TIMESTAMPTZ
```

## Estimativa de Custo Mensal

| Item | Custo |
|---|---|
| Vercel (Hobby) | Grátis |
| Supabase (Free) | Grátis (500MB) |
| OpenAI API (~300 artigos/mês) | ~US$ 3-5 |
| Google AdSense | Receita |
| Domínio (infosecdaily.com) | ~US$ 12/ano |
| **Total estimado** | **~US$ 5/mês** |

## Próximos Passos

1. Criar Next.js project + configurar
2. Setup Supabase schema
3. Criar cron job de agregação RSS + OpenAI
4. Criar páginas (home, artigo, categoria, sobre)
5. Integrar AdSense
6. SEO (sitemap, robots, meta tags)
7. Deploy Vercel
