import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/config/site';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { CTASection } from '@/components/sections/cta-section';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://cloudmirai.com/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  };
}

/**
 * Basic helper to render bold elements inside paragraph/list text block
 */
function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'CloudMirai' },
  };

  return (
    <>
      <article className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Navigation Back Link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Link>

          {/* Article Header Metadata */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg font-normal leading-relaxed text-muted-foreground sm:text-xl">
            {post.excerpt}
          </p>

          <div className="mt-6 border-b border-border pb-6">
            <p className="text-sm font-medium text-foreground">
              Written by <span className="text-primary">{post.author}</span>
            </p>
          </div>

          {/* Render Content Blocks */}
          <div className="mt-8 space-y-6 text-foreground/90">
            {post.content.split('\n\n').map((block, i) => {
              const trimmed = block.trim();

              // Heading H2
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={i} className="mt-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {trimmed.replace('## ', '')}
                  </h2>
                );
              }

              // Heading H3
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={i} className="mt-8 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {trimmed.replace('### ', '')}
                  </h3>
                );
              }

              // Bullet List Items
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                const listItems = trimmed.split('\n');
                return (
                  <ul key={i} className="my-4 space-y-2 list-disc pl-6 text-muted-foreground">
                    {listItems.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {renderFormattedText(item.replace(/^[-*]\s+/, ''))}
                      </li>
                    ))}
                  </ul>
                );
              }

              // Code Block
              if (trimmed.startsWith('```')) {
                const code = trimmed.replace(/```[a-z]*/g, '').trim();
                return (
                  <pre key={i} className="my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100 dark:bg-zinc-950">
                    <code>{code}</code>
                  </pre>
                );
              }

              // Default Paragraph
              return (
                <p key={i} className="leading-relaxed text-muted-foreground text-base sm:text-lg">
                  {renderFormattedText(trimmed)}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <CTASection />

      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}