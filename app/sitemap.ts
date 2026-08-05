import type { MetadataRoute } from 'next';
import { blogPosts } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://cloudmirai.com';
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/industries',
    '/staffing',
    '/careers',
    '/blog',
    '/contact',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
