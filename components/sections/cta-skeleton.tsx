import { Skeleton } from '@/components/ui/skeleton';

export function CTASkeleton() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 px-6 py-16 sm:px-16 lg:py-20 text-center space-y-6 flex flex-col items-center">
          
          {/* Badge Skeleton */}
          <Skeleton className="h-6 w-44 rounded-full bg-zinc-800" />

          {/* Headline Skeleton */}
          <Skeleton className="h-12 w-4/5 max-w-2xl rounded-xl bg-zinc-800" />

          {/* Subtitle Skeleton */}
          <Skeleton className="h-6 w-3/5 max-w-xl rounded bg-zinc-800" />

          {/* Topic Chips Skeleton */}
          <div className="pt-2 space-y-3 flex flex-col items-center">
            <Skeleton className="h-3 w-36 rounded bg-zinc-800" />
            <div className="flex flex-wrap justify-center gap-2">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-8 w-32 rounded-xl bg-zinc-800" />
              ))}
            </div>
          </div>

          {/* Action Buttons Skeleton */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Skeleton className="h-12 w-64 rounded-xl bg-zinc-800" />
            <Skeleton className="h-12 w-44 rounded-xl bg-zinc-800" />
          </div>

          {/* Trust Signals Footer Skeleton */}
          <div className="pt-6 w-full border-t border-zinc-800/80 flex flex-wrap justify-center gap-6">
            <Skeleton className="h-4 w-32 rounded bg-zinc-800" />
            <Skeleton className="h-4 w-36 rounded bg-zinc-800" />
            <Skeleton className="h-4 w-40 rounded bg-zinc-800" />
          </div>

        </div>
      </div>
    </section>
  );
}