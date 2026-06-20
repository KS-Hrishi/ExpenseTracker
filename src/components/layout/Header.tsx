import { Menu, Moon, Sun, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';
import { NAV_ITEMS, type Page } from './navigation';

interface HeaderProps {
  current: Page;
  onOpenMenu: () => void;
  onQuickAdd: () => void;
}

/** Top bar: page title, theme toggle, quick-add button, mobile menu trigger. */
export function Header({ current, onOpenMenu, onQuickAdd }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const title = NAV_ITEMS.find((n) => n.id === current)?.label ?? 'Dashboard';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
        onClick={onOpenMenu}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        <Button onClick={onQuickAdd} className="hidden sm:inline-flex">
          <Plus className="h-4 w-4" />
          Add Transaction
        </Button>
        <Button onClick={onQuickAdd} size="icon" className="sm:hidden" aria-label="Add transaction">
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
