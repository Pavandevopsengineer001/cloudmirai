import { Skeleton } from '@/components/ui/skeleton';

export function LogoCloudSkeleton() {
  return (
    <section className="py-14 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Skeleton */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <Skeleton className="h-6 w-44 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <Skeleton className="h-4 w-72 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Marquee Pill Bar Skeleton */}
        <div className="mt-10 flex justify-center gap-4 overflow-hidden py-4">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Skeleton
              key={i}
              className="h-11 w-32 shrink-0 rounded-2xl bg-zinc-200 dark:bg-zinc-800"
            />
          ))}
        </div>
      </div>
    </section>
  );
}