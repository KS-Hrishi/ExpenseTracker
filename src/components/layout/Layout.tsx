import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { QuickAddButton } from './QuickAddButton';
import type { Page } from './navigation';
import { useUI } from '@/context/UIContext';

interface LayoutProps {
  current: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
}

/** App shell: sidebar + header + scrollable content area. */
export function Layout({ current, onNavigate, children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openAddTransaction } = useUI();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Sidebar
        current={current}
        onNavigate={onNavigate}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          current={current}
          onOpenMenu={() => setMenuOpen(true)}
          onQuickAdd={openAddTransaction}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-7xl animate-fade-in">{children}</div>
        </main>
      </div>

      <QuickAddButton />
    </div>
  );
}
