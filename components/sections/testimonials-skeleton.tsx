import { Skeleton } from '@/components/ui/skeleton';

export function TestimonialsSkeleton() {
  return (
    <section className="py-20 lg:py-28 border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="mx-auto max-w-3xl text-center space-y-4 flex flex-col items-center">
          <Skeleton className="h-6 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-10 w-4/5 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-5 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Filter Pills Skeleton */}
        <div className="mt-10 flex justify-center gap-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-9 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>

        {/* Masonry Grid Skeleton */}
        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="break-inside-avoid rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 bg-white dark:bg-zinc-900"
            >
              <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
                <Skeleton className="h-5 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded" />
                <Skeleton className="h-4 w-5/6 bg-zinc-200 dark:bg-zinc-800 rounded" />
                <Skeleton className="h-4 w-4/6 bg-zinc-200 dark:bg-zinc-800 rounded" />
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <Skeleton className="h-3 w-16 bg-zinc-200 dark:bg-zinc-800 rounded" />
                  </div>
                </div>
                <Skeleton className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}