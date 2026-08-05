import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-semibold', className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="7" fill="url(#cm-grad)" />
        <path
          d="M8 18.5C8 16.0147 10.0147 14 12.5 14C13.8123 14 14.9923 14.5633 15.8123 15.4633C16.6123 13.4633 18.6123 12 21 12C23.9853 12 26.5 14.5147 26.5 17.5"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          transform="translate(-3 -1)"
        />
        <path
          d="M8 14C8 11.5147 10.0147 9.5 12.5 9.5C14.5 9.5 16.2 10.8 16.8 12.6"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
          transform="translate(-3 0)"
        />
        <defs>
          <linearGradient id="cm-grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-lg tracking-tight">CloudMirai</span>
    </span>
  );
}
