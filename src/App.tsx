import { useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { AppProvider, useApp } from '@/context/AppContext';
import { UIProvider } from '@/context/UIContext';
import { Layout } from '@/components/layout/Layout';
import { Spinner } from '@/components/ui/Spinner';
import type { Page } from '@/components/layout/navigation';
import { DashboardPage } from '@/pages/DashboardPage';
import { TransactionsPage } from '@/pages/TransactionsPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { BudgetPage } from '@/pages/BudgetPage';
import { CalendarPage } from '@/pages/CalendarPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';

/**
 * Internal router. We use a tiny page-state switch instead of react-router to
 * keep the dependency surface small; swapping in a real router later only
 * touches this component.
 */
function AppShell() {
  const { loading } = useApp();
  const [page, setPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <DashboardPage onNavigate={setPage} />;
      case 'transactions':
        return <TransactionsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'budget':
        return <BudgetPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={setPage} />;
    }
  };

  return (
    <Layout current={page} onNavigate={setPage}>
      {loading ? <Spinner label="Loading your finances…" /> : renderPage()}
    </Layout>
  );
}

/**
 * Provider composition order matters:
 *  Theme  → ToastProvider → AppProvider (data) → UIProvider (modals need data + toast)
 */
export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppProvider>
          <UIProvider>
            <AppShell />
          </UIProvider>
        </AppProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
