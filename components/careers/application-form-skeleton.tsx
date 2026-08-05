import { Skeleton } from '@/components/ui/skeleton';

export function ApplicationFormSkeleton() {
  return (
    <div className="space-y-6">
      {/* Role Selection Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <Skeleton className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
      </div>

      {/* Name + Email Skeleton */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-28 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>

      {/* Phone + LinkedIn Skeleton */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <Skeleton className="h-11 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        </div>
      </div>

      {/* Resume Dropzone Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-36 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <Skeleton className="h-32 w-full bg-zinc-200 dark:bg-zinc-800 rounded-2xl" />
      </div>

      {/* Textarea Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-44 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <Skeleton className="h-28 w-full bg-zinc-200 dark:bg-zinc-800 rounded-2xl" />
      </div>

      {/* Submit Button Skeleton */}
      <div className="pt-2 flex justify-between items-center">
        <Skeleton className="h-12 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
        <Skeleton className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded" />
      </div>
    </div>
  );
}