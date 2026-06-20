import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Centered loading spinner used for page/section loading states. */
export function Spinner({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-12', className)}>
      <Loader2 className="h-7 w-7 animate-spin text-brand-500" />
      {label && <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>}
    </div>
  );
}

/** Skeleton block for content placeholders. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800',
        className,
      )}
    />
  );
}
