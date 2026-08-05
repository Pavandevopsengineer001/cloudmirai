import { Skeleton } from '@/components/ui/skeleton';

export function ProcessSkeleton() {
  return (
    <section className="py-20 lg:py-28 border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="mx-auto max-w-3xl text-center space-y-4 flex flex-col items-center">
          <Skeleton className="h-6 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-10 w-4/5 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-5 w-3/5 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Stepper Dots Skeleton */}
        <div className="mt-16 hidden lg:flex justify-between px-12 max-w-5xl mx-auto">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Skeleton className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-3 w-14 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          ))}
        </div>

        {/* Process Cards Skeleton */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 bg-white dark:bg-zinc-900"
            >
              <Skeleton className="h-10 w-10 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-6 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-800 pt-4" />
            </div>
          ))}
        </div>

        {/* Bottom Panel Skeleton */}
        <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 bg-white dark:bg-zinc-900 flex justify-between items-center">
          <div className="space-y-2 w-1/2">
            <Skeleton className="h-5 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-7 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <Skeleton className="h-11 w-44 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </section>
  );
}