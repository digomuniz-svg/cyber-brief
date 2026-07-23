import { RssSource } from './types'

export const RSS_SOURCES: RssSource[] = [
  { name: 'The Hacker News', url: 'https://thehackernews.com/feeds/posts/default', category: 'general' },
  { name: 'BleepingComputer', url: 'https://www.bleepingcomputer.com/feed/', category: 'general' },
  { name: 'Krebs on Security', url: 'https://krebsonsecurity.com/feed/', category: 'security' },
  { name: 'SecurityWeek', url: 'https://www.securityweek.com/feed/', category: 'security' },
  { name: 'PortSwigger Research', url: 'https://portswigger.net/research/rss', category: 'research' },
  { name: 'Dark Reading', url: 'https://www.darkreading.com/rss.xml', category: 'general' },
  { name: 'CSO Online', url: 'https://www.csoonline.com/feed/', category: 'management' },
  { name: 'SANS ISC', url: 'https://isc.sans.edu/rssfeed.xml', category: 'threats' },
  { name: 'Talos Intelligence', url: 'https://blog.talosintelligence.com/feeds/posts/default', category: 'threats' },
  { name: 'Schneier on Security', url: 'https://www.schneier.com/feed/', category: 'security' },
]

export const CATEGORIES = [
  { slug: 'vulnerability', name: 'Vulnerabilities', description: 'CVEs, patches, and zero-days' },
  { slug: 'breach', name: 'Breaches', description: 'Data breaches and leak incidents' },
  { slug: 'malware', name: 'Malware', description: 'New malware strains and campaigns' },
  { slug: 'threats', name: 'Threat Intelligence', description: 'Threat actors and APT groups' },
  { slug: 'research', name: 'Research', description: 'Academic and industry security research' },
  { slug: 'management', name: 'Security Management', description: 'Compliance, risk, and governance' },
  { slug: 'general', name: 'General News', description: 'Other cybersecurity news' },
]

export const SITE_CONFIG = {
  name: 'Cyber Brief',
  tagline: 'Your daily cybersecurity briefing — curated by AI',
  description: 'Cyber Brief aggregates the latest cybersecurity news from top sources, summarizes them with AI, and delivers concise briefings. Stay informed about vulnerabilities, breaches, malware, and threat intelligence.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://cyberbrief.vercel.app',
  social: {
    linkedin: 'https://linkedin.com/company/rocyberbrief',
    x: 'https://x.com/rocyberbrief',
    x_follow: 'https://x.com/rocyberbrief',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@cyberbrief.com',
  },
}
