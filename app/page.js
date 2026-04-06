'use client';

import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BalanceTrendChart from './components/BalanceTrendChart';
import SpendingCategoryChart from './components/SpendingCategoryChart';
import TransactionsTable from './components/TransactionsTable';
import Insights from './components/Insights';
import AddTransactionForm from './components/AddTransactionForm';
import { useFinance } from './context/FinanceContext';

export default function Home() {
  const { darkMode } = useFinance();

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Header />
      <main className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <SummaryCards />
          <AddTransactionForm />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <BalanceTrendChart />
            <SpendingCategoryChart />
          </div>
          <Insights />
          <div className="mt-8">
            <TransactionsTable />
          </div>
        </div>
      </main>
      <footer className={`${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-800 text-gray-300'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm">
            © 2024 Finance Dashboard. A clean and interactive financial management interface.
          </p>
        </div>
      </footer>
    </div>
  );
}
