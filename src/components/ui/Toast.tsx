import { createPortal } from 'react-dom';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import type { Toast as ToastModel, ToastVariant } from '@/types';
import { cn } from '@/utils/cn';

const variantConfig: Record<
  ToastVariant,
  { icon: typeof Info; classes: string; iconColor: string }
> = {
  success: {
    icon: CheckCircle2,
    classes: 'border-green-200 dark:border-green-900',
    iconColor: 'text-green-500',
  },
  error: {
    icon: AlertCircle,
    classes: 'border-red-200 dark:border-red-900',
    iconColor: 'text-red-500',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'border-amber-200 dark:border-amber-900',
    iconColor: 'text-amber-500',
  },
  info: {
    icon: Info,
    classes: 'border-blue-200 dark:border-blue-900',
    iconColor: 'text-blue-500',
  },
};

interface ToastContainerProps {
  toasts: ToastModel[];
  onDismiss: (id: string) => void;
}

/** Fixed, stacked toast notifications rendered into a portal. */
export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const { icon: Icon, classes, iconColor } = variantConfig[toast.variant];
        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'flex items-start gap-3 rounded-xl border bg-white p-4 shadow-lg animate-slide-in-right',
              'dark:bg-slate-800',
              classes,
            )}
          >
            <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', iconColor)} />
            <p className="flex-1 text-sm text-slate-700 dark:text-slate-200">
              {toast.message}
            </p>
            <button
              onClick={() => onDismiss(toast.id)}
              className="rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>,
    document.body,
  );
}
