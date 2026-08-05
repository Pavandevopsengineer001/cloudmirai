import { Skeleton } from '@/components/ui/skeleton';

export function HeroSkeleton() {
  return (
    <section className="bg-white dark:bg-zinc-950 py-16 sm:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Content Skeleton */}
        <div className="mx-auto max-w-4xl text-center space-y-6 flex flex-col items-center">
          <Skeleton className="h-7 w-64 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-14 w-full sm:w-4/5 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-12 w-3/4 max-w-2xl rounded-lg bg-zinc-200 dark:bg-zinc-800" />

          {/* Button CTAs Skeleton */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Skeleton className="h-12 w-56 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-12 w-52 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          </div>

          {/* Trust Badges Skeleton */}
          <div className="pt-2 flex justify-center gap-6">
            <Skeleton className="h-4 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-4 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>

        {/* Code Terminal Skeleton */}
        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 p-4 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
            <Skeleton className="h-4 w-32 bg-zinc-800 rounded" />
            <Skeleton className="h-6 w-48 bg-zinc-800 rounded" />
          </div>
          <Skeleton className="h-40 w-full bg-zinc-950/80 rounded-lg" />
        </div>

        {/* Stats Grid Skeleton */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800 rounded-2xl overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-zinc-950 p-6 flex flex-col items-center space-y-2">
              <Skeleton className="h-9 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
              <Skeleton className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}