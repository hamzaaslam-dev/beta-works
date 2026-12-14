import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  // AI answer engines are welcome: named explicitly so the intent is clear.
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/thanks' },
      { userAgent: ai, allow: '/', disallow: '/thanks' },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  }
}
