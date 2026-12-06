import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const bots = [
    '*',
    'Googlebot',
    'Bingbot',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'PerplexityBot',
    'Google-Extended',
  ];

  return {
    rules: bots.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: '/api/',
    })),
    sitemap: 'https://hackerrank-ats-evaluator.vercel.app/sitemap.xml',
  };
}
