import { Skeleton } from '@/components/ui/skeleton';

export function FAQSkeleton() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="mx-auto max-w-2xl text-center space-y-4 flex flex-col items-center">
          <Skeleton className="h-6 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-10 w-4/5 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-5 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Search Bar Skeleton */}
        <div className="mt-10 max-w-xl mx-auto">
          <Skeleton className="h-12 w-full rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Category Pills Skeleton */}
        <div className="mt-6 flex justify-center gap-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>

        {/* Accordion Skeleton */}
        <div className="mt-10 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-zinc-900"
            >
              <Skeleton className="h-6 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          ))}
        </div>

        {/* Bottom CTA Skeleton */}
        <div className="mt-14 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 bg-zinc-50 dark:bg-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="space-y-2 w-full sm:w-2/3">
            <Skeleton className="h-4 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-6 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <Skeleton className="h-11 w-44 rounded-xl bg-zinc-200 dark:bg-zinc-800 shrink-0" />
        </div>

      </div>
    </section>
  );
}