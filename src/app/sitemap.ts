import type { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/queries/portfolio';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arpit-dalal-portfolio.vercel.app';
  const projects = await getAllProjects();

  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/lab`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((p) => ({
      url: `${base}/work/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
