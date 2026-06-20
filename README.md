# 💰 Expense Tracker

A modern, production-ready **personal finance management** web app. Track income and expenses, set budgets, visualise spending with charts, and export reports — all stored locally in your browser, with no backend required.

Built with **React 18 + TypeScript + Vite + Tailwind CSS**, a clean service/context architecture, and full dark-mode support.

---

## ✨ Features

### Dashboard
- Total **Income**, **Expenses**, **Balance** and **Savings Rate** summary cards (with icons + colour coding)
- **Rearrangeable widgets** — enter *Customize* mode and reorder cards; the layout persists across reloads
- Recent Transactions widget, Budget widget, Financial Insights, Monthly Comparison, Top Categories, and charts

### Transactions
- **Add / Edit / Delete** transactions with full form validation
- Types: **Income** & **Expense**
- Fields: amount, category, description, date, type
- **Income categories:** Salary, Freelancing, Business, Investment, Other
- **Expense categories:** Food, Transportation, Shopping, Entertainment, Bills, Healthcare, Education, Travel, Other

### Analytics
- Monthly expense bar chart
- Income vs Expense comparison chart
- Category-wise expense **donut chart**
- Spending **trend** (area) chart
- Top spending categories

### Filters & Search
- Search by description / category
- Filter by type, category and **date range**
- Sort by **amount** or **date** (asc/desc)

### Budget Management
- Set a **monthly budget**
- Track utilisation with a live progress bar
- **Warning** at 80% used, **alert** when exceeded
- Shows remaining (or over-budget) amount

### Reports
- Monthly (or all-time) report summary
- Download transactions as **CSV**
- Export a formatted **PDF** report (lazy-loaded so it never bloats the initial bundle)

### Extras
- **Expense calendar** view — daily spend at a glance, click a day to drill in
- Quick-Add floating button (mobile)
- **Dark mode** with system-preference detection and no flash on load
- Toast notifications, loading states, empty states, smooth animations
- Fully **responsive** (mobile / tablet / desktop)
- One-click **sample data** and **clear all data** in Settings

---

## 🧱 Tech Stack

| Concern            | Choice                                   |
| ------------------ | ---------------------------------------- |
| Framework          | React 18 + TypeScript                    |
| Build tool         | Vite 5                                   |
| Styling            | Tailwind CSS 3 (class-based dark mode)   |
| Charts             | Recharts                                 |
| Icons              | lucide-react                             |
| Dates              | date-fns                                 |
| PDF / CSV export   | jsPDF + jspdf-autotable / native Blob    |
| State management   | React Context API + `useReducer`         |
| Persistence        | `localStorage` (via a service layer)     |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** and npm

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev
```

### Other scripts

```bash
npm run build      # Type-check (tsc -b) + production build to /dist
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint
npm run type-check # Type-check without emitting
```

> **Tip:** Open **Settings → Load sample data** to populate the app with a
> realistic demo dataset and explore every feature instantly.

---

## 📁 Project Structure

```
ExpenseTracker/
├── index.html                 # Entry HTML (pre-paint theme script)
├── vite.config.ts             # Vite config (aliases, vendor chunking)
├── tailwind.config.js         # Theme tokens, colours, animations
├── tsconfig*.json             # TypeScript config
└── src/
    ├── main.tsx               # React entry point
    ├── App.tsx                # Provider composition + lightweight router
    ├── index.css              # Tailwind layers + global styles
    │
    ├── types/                 # All TypeScript interfaces & domain types
    │   └── index.ts
    │
    ├── utils/                 # Pure helpers (no React)
    │   ├── constants.ts       # Categories, colours, icons, storage keys
    │   ├── calculations.ts    # Summaries, aggregates, budget math
    │   ├── format.ts          # Currency / date / percent formatting
    │   ├── validation.ts      # Transaction form validation
    │   ├── csv.ts             # CSV generation + download
    │   ├── pdf.ts             # PDF report (dynamically imported)
    │   ├── sampleData.ts      # Demo dataset generator
    │   ├── id.ts              # Unique id helper
    │   └── cn.ts              # classNames helper
    │
    ├── services/              # Persistence / CRUD layer
    │   ├── storage.ts         # Type-safe localStorage wrapper
    │   ├── transactionService.ts
    │   └── budgetService.ts
    │
    ├── context/               # App-wide state (Context API)
    │   ├── AppContext.tsx     # Transactions + budget store (useReducer)
    │   ├── ThemeContext.tsx   # Light/dark theme
    │   ├── ToastContext.tsx   # Toast notifications
    │   └── UIContext.tsx      # Shared transaction modal + delete confirm
    │
    ├── hooks/                 # Reusable hooks
    │   ├── useFinancials.ts        # Derived dashboard/analytics figures
    │   ├── useFilteredTransactions.ts
    │   └── useLocalStorage.ts
    │
    ├── charts/                # Recharts components + shared theme/tooltip
    │   ├── MonthlyExpenseChart.tsx
    │   ├── IncomeExpenseChart.tsx
    │   ├── CategoryPieChart.tsx
    │   ├── TrendChart.tsx
    │   ├── ChartTheme.ts
    │   └── ChartTooltip.tsx
    │
    ├── components/
    │   ├── ui/                # Reusable primitives (Button, Card, Modal,
    │   │                      #   Input, Select, Toast, Badge, EmptyState,
    │   │                      #   Spinner, ConfirmDialog)
    │   ├── layout/            # Sidebar, Header, Layout, QuickAddButton, nav
    │   ├── dashboard/         # Dashboard widgets
    │   ├── transactions/      # Form, list, item, filters
    │   ├── budget/            # BudgetManager
    │   ├── reports/           # Reports
    │   └── calendar/          # ExpenseCalendar
    │
    └── pages/                 # One component per top-level view
        ├── DashboardPage.tsx
        ├── TransactionsPage.tsx
        ├── AnalyticsPage.tsx
        ├── BudgetPage.tsx
        ├── CalendarPage.tsx
        ├── ReportsPage.tsx
        └── SettingsPage.tsx
```

---

## 🏛️ Architecture Notes

- **Clean layering.** Components never touch `localStorage` directly. UI →
  Context (state) → Service (CRUD) → `storage` (persistence). Swapping in a
  REST/GraphQL backend later means editing only the `services/` folder — the
  service methods are already `async`.
- **Single source of truth for types** in `src/types`, shared everywhere.
- **Derived data is memoised** in `useFinancials`, so heavy aggregations only
  recompute when transactions or the budget change.
- **Theme is applied before first paint** via an inline script in `index.html`,
  avoiding a flash of the wrong theme.
- **Code-splitting:** the PDF stack (jsPDF + html2canvas) is dynamically
  imported only when a user exports a report, and vendor libraries are chunked
  for better caching.

---

## 🔌 Future Backend Integration

Because all reads/writes funnel through the service layer, connecting a real
API is straightforward:

1. Implement the same method signatures in `transactionService` /
   `budgetService` using `fetch`/`axios`.
2. Keep the return shapes identical (they already return `Promise`s).
3. No component or context changes required.

---

## 📦 Data & Privacy

All data lives in your browser's `localStorage` under the `expense-tracker:*`
keys. Nothing is sent anywhere. Use **Reports → Download CSV** to keep backups,
and **Settings → Clear all data** to wipe everything.

---

## 📝 License

MIT — free to use, modify and distribute.
