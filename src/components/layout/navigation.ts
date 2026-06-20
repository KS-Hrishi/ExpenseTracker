import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Wallet,
  CalendarDays,
  FileText,
  Settings,
  type LucideIcon,
} from 'lucide-react';

/** All top-level pages of the app. */
export type Page =
  | 'dashboard'
  | 'transactions'
  | 'analytics'
  | 'budget'
  | 'calendar'
  | 'reports'
  | 'settings';

export interface NavItem {
  id: Page;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];
