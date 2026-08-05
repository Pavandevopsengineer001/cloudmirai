import { Skeleton } from '@/components/ui/skeleton';

export function ContactFormSkeleton() {
  return (
    <div className="space-y-6">
      {/* Name + Email Skeleton */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>

      {/* Company + Role Skeleton */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>

      {/* Service Pills Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-36 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="flex flex-wrap gap-2 pt-1">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-8 w-28 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
          ))}
        </div>
      </div>

      {/* Textarea Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-40 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <Skeleton className="h-28 w-full bg-zinc-200 dark:bg-zinc-800 rounded-2xl" />
      </div>

      {/* Submit Button Skeleton */}
      <div className="pt-2 flex justify-between items-center">
        <Skeleton className="h-12 w-52 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        <Skeleton className="h-4 w-36 bg-zinc-200 dark:bg-zinc-800 rounded" />
      </div>
    </div>
  );
}