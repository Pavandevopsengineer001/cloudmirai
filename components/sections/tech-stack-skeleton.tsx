import { Skeleton } from '@/components/ui/skeleton';

export function TechStackSkeleton() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="mx-auto max-w-2xl text-center space-y-4 flex flex-col items-center">
          <Skeleton className="h-6 w-44 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-10 w-4/5 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-5 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Filter Controls Skeleton */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <Skeleton key={i} className="h-8 w-20 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            ))}
          </div>
          <Skeleton className="h-11 w-full max-w-md rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Badges Grid Skeleton */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => (
            <Skeleton key={i} className="h-10 w-32 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          ))}
        </div>
      </div>
    </section>
  );
}