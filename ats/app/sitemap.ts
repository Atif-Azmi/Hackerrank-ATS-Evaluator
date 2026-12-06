import type { MetadataRoute } from 'next';

const BASE = 'https://hackerrank-ats-evaluator.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/hackerrank-ats-resume-checker', priority: 0.95, changeFrequency: 'monthly' as const },
    { path: '/ats-score-checker', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/what-is-a-good-ats-score', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/ats-friendly-resume-format', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/how-ats-works', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/how-the-score-works', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/jakes-resume-converter-guide', priority: 0.85, changeFrequency: 'monthly' as const },
  ];

  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
