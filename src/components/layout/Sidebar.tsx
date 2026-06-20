import { Wallet, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { NAV_ITEMS, type Page } from './navigation';

interface SidebarProps {
  current: Page;
  onNavigate: (page: Page) => void;
  /** Mobile drawer open state. */
  open: boolean;
  onClose: () => void;
}

/** Left navigation rail. Fixed on desktop, slide-over drawer on mobile. */
export function Sidebar({ current, onNavigate, open, onClose }: SidebarProps) {
  const nav = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <div className="mb-6 flex items-center gap-2.5 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Wallet className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
            Expense Tracker
          </p>
          <p className="text-xs text-slate-400">Personal finance</p>
        </div>
        <button
          className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {NAV_ITEMS.map((item) => {
        const active = current === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              onClose();
            }}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-600/15 dark:text-brand-300'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800',
            )}
            aria-current={active ? 'page' : undefined}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </button>
        );
      })}

      <div className="mt-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
        <p className="font-medium text-slate-700 dark:text-slate-300">
          💡 Tip
        </p>
        <p className="mt-1">
          Your data is stored locally in your browser. Export it from Reports to
          keep a backup.
        </p>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
        {nav}
      </aside>

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={onClose}
        />
        <aside
          className={cn(
            'absolute left-0 top-0 h-full w-64 bg-white shadow-xl transition-transform dark:bg-slate-900',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          {nav}
        </aside>
      </div>
    </>
  );
}
