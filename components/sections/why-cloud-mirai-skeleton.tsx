import { Skeleton } from '@/components/ui/skeleton';

export function WhyCloudMiraiSkeleton() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column Skeleton */}
          <div className="lg:col-span-5 space-y-6">
            <Skeleton className="h-6 w-36 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-12 w-4/5 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-20 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-32 w-full rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          </div>

          {/* Right Column Skeleton Grid */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 bg-zinc-50 dark:bg-zinc-900"
              >
                <div className="flex justify-between items-center">
                  <Skeleton className="h-11 w-11 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                  <Skeleton className="h-4 w-4 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                </div>
                <Skeleton className="h-6 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
                <Skeleton className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
                <Skeleton className="h-4 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}