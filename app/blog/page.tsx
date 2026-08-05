import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { blogPosts } from '@/config/site';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on cloud engineering, DevOps, platform engineering, SRE, AI infrastructure, and FinOps from the CloudMirai team.',
  alternates: { canonical: 'https://cloudmirai.com/blog' },
};

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Insights on cloud, DevOps & AI"
        description="Practical, engineering-led perspectives on running reliable, cost-efficient cloud platforms."
      />

      <section className="py-20 lg:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-primary bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground">
              All
            </span>
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Featured */}
          <Link href={`/blog/${featured.slug}`} className="group mt-10 block">
            <article className="grid gap-8 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 lg:grid-cols-2 lg:items-center lg:p-8">
              <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 lg:h-56">
                <span className="text-sm font-semibold text-muted-foreground">{featured.category}</span>
              </div>
              <div>
                <span className="inline-block rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  Featured
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight group-hover:text-primary">
                  {featured.title}
                </h2>
                <p className="mt-3 text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{featured.date}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{featured.readingTime}</span>
                </div>
              </div>
            </article>
          </Link>

          {/* Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                  <div className="flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                    <span className="text-xs font-semibold text-muted-foreground">{post.category}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold group-hover:text-primary">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{post.date}</span>
                    <span className="flex items-center gap-1.5">
                      Read more
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
