import { useState } from 'react';
import { Moon, Sun, Database, Trash2, Sparkles, Info } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import { buildSampleTransactions } from '@/utils/sampleData';
import { CURRENCY } from '@/utils/constants';

/** Settings page: theme, data management (seed / clear), and app info. */
export function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { transactions, clearAll, importTransactions } = useApp();
  const { notify } = useToast();

  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmSeed, setConfirmSeed] = useState(false);

  const handleSeed = async () => {
    await importTransactions(buildSampleTransactions());
    notify('Sample data loaded', 'success');
    setConfirmSeed(false);
  };

  const handleClear = async () => {
    await clearAll();
    notify('All transactions cleared', 'success');
    setConfirmClear(false);
  };

  return (
    <div className="space-y-6">
      {/* Appearance */}
      <Card>
        <CardHeader title="Appearance" subtitle="Customise how the app looks" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Theme</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Currently using {theme} mode
            </p>
          </div>
          <Button variant="outline" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Switch to {theme === 'dark' ? 'light' : 'dark'}
          </Button>
        </div>
      </Card>

      {/* Data management */}
      <Card>
        <CardHeader
          title={
            <span className="flex items-center gap-2">
              <Database className="h-4 w-4 text-brand-500" /> Data Management
            </span>
          }
          subtitle="Your data lives in this browser's localStorage"
        />
        <div className="space-y-3">
          <div className="flex flex-col gap-3 rounded-lg border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Load sample data
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Replace your data with a realistic demo set to explore the app.
              </p>
            </div>
            <Button variant="outline" onClick={() => setConfirmSeed(true)}>
              <Sparkles className="h-4 w-4" />
              Load samples
            </Button>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-red-100 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-red-900/40">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Clear all data
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Permanently delete all {transactions.length} transactions.
              </p>
            </div>
            <Button variant="danger" onClick={() => setConfirmClear(true)}>
              <Trash2 className="h-4 w-4" />
              Clear data
            </Button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card>
        <CardHeader
          title={
            <span className="flex items-center gap-2">
              <Info className="h-4 w-4 text-brand-500" /> About
            </span>
          }
        />
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <dt className="text-slate-500 dark:text-slate-400">Version</dt>
          <dd className="text-right text-slate-900 dark:text-slate-100">1.0.0</dd>
          <dt className="text-slate-500 dark:text-slate-400">Currency</dt>
          <dd className="text-right">
            <Badge>{CURRENCY.code} ({CURRENCY.symbol})</Badge>
          </dd>
          <dt className="text-slate-500 dark:text-slate-400">Storage</dt>
          <dd className="text-right text-slate-900 dark:text-slate-100">Browser localStorage</dd>
        </dl>
      </Card>

      <ConfirmDialog
        open={confirmSeed}
        title="Load sample data?"
        message="This will replace ALL of your current transactions with a demo data set. Continue?"
        confirmLabel="Load samples"
        onConfirm={handleSeed}
        onCancel={() => setConfirmSeed(false)}
      />
      <ConfirmDialog
        open={confirmClear}
        title="Clear all data?"
        message="This permanently deletes every transaction. This action cannot be undone."
        confirmLabel="Delete everything"
        destructive
        onConfirm={handleClear}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
}
