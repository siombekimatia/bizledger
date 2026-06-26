import React from 'react';
import Sidebar from './components/Sidebar';
import KPIBlock from './components/KPIBlock';
import TransactionForm from './components/TransactionForm';
import AnalyticsChart from './components/AnalyticsChart';
import DebtorList from './components/DebtorList';
import CustomerMatrix from './components/CustomerMatrix';
import CustomerStatementModal from './components/CustomerStatementModal';
import { useLedger } from './context/LedgerContext';
import { Wallet, ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';

export default function App() {
  const { transactions, currentView } = useLedger();

  const totalCash = transactions.filter(t => t.type === 'CASH').reduce((sum, t) => sum + t.amount, 0);
  const totalCredit = transactions.filter(t => t.type === 'CREDIT' && t.status === 'PENDING').reduce((sum, t) => sum + t.amount, 0);
  const aggregateSales = totalCash + totalCredit;

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-gray-800 bg-gray-900/40 px-4 sm:px-8 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-white">Merchant Ledger Console</h1>
            <p className="text-[10px] sm:text-xs text-gray-400">Offline-first local balance sheets</p>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-0.5 sm:py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] sm:text-xs font-mono">
            <ShieldCheck size={12} className="sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Local Cache Synced</span>
          </div>
        </header>

        {/* Adding pb-24 padding at bottom ensures floating navbar doesn't cover anything on smartphones */}
        <main className="p-4 sm:p-8 space-y-6 sm:space-y-8 flex-1 pb-24 md:pb-8">
          {/* Financial Scorecards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <KPIBlock title="Total Volume" value={`KES ${aggregateSales.toLocaleString()}`} icon={Wallet} color="text-blue-400" />
            <KPIBlock title="Cash Received" value={`KES ${totalCash.toLocaleString()}`} icon={ArrowUpRight} color="text-emerald-400" />
            <KPIBlock title="Outstanding Credit" value={`KES ${totalCredit.toLocaleString()}`} icon={Clock} color="text-amber-400" className="sm:col-span-2 lg:col-span-1" />
          </div>

          {/* Conditional Layout Switching Engine */}
          {currentView === 'TRANSACTIONS' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="space-y-6 sm:space-y-8 lg:col-span-1">
                <TransactionForm />
                <AnalyticsChart />
              </div>
              <div className="lg:col-span-2">
                <DebtorList />
              </div>
            </div>
          ) : (
            <CustomerMatrix />
          )}
        </main>
      </div>

      <CustomerStatementModal />
    </div>
  );
}