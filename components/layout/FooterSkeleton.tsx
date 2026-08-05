import { Skeleton } from '@/components/ui/skeleton';

export function FooterSkeleton() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-950/80 py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand Info Skeleton */}
          <div className="lg:col-span-2 space-y-4">
            <Skeleton className="h-8 w-36 rounded-md bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-4 w-full max-w-sm rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="space-y-2.5 pt-2">
              <Skeleton className="h-4 w-48 rounded bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-4 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-4 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>

          {/* Company Links Skeleton */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-20 mb-4 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>

          {/* Service Links Skeleton */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-20 mb-4 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-32 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-28 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>

          {/* Newsletter Skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex gap-2">
              <Skeleton className="h-9 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-9 w-9 shrink-0 rounded-md bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <Skeleton className="h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
        </div>

        {/* Legal Footer Skeleton */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 sm:flex-row">
          <Skeleton className="h-3 w-64 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex gap-6">
            <Skeleton className="h-3 w-20 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
            <Skeleton className="h-3 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      </div>
    </footer>
  );
}