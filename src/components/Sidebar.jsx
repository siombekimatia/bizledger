import React from 'react';
import { Landmark, Receipt, Users, Trash2 } from 'lucide-react';
import { useLedger } from '../context/LedgerContext';

export default function Sidebar() {
  const { clearLedger, currentView, setCurrentView } = useLedger();

  return (
    <>
      {/* Desktop Sidebar Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col justify-between p-4 shrink-0">
        <div className="space-y-6">
          <div className="h-12 flex items-center px-2 gap-2 border-b border-gray-800">
            <Landmark className="text-emerald-500" size={24} />
            <span className="font-extrabold text-white tracking-tight">BIZ<span className="text-emerald-500">LEDGER</span></span>
          </div>
          <nav className="space-y-1">
            <button 
              onClick={() => setCurrentView('TRANSACTIONS')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'TRANSACTIONS' ? 'bg-emerald-500/10 text-emerald-400' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              <Receipt size={18} /> Transactions
            </button>
            <button 
              onClick={() => setCurrentView('CUSTOMERS')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'CUSTOMERS' ? 'bg-emerald-500/10 text-emerald-400' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              <Users size={18} /> Customer Matrix
            </button>
          </nav>
        </div>
        <button 
          onClick={clearLedger}
          className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-red-950/30 text-red-400 border border-red-900/40 rounded-lg hover:bg-red-900/20 transition-colors"
        >
          <Trash2 size={14} /> Wipe Local Books
        </button>
      </aside>

      {/* Floating Bottom Mobile Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-gray-900 border-t border-gray-800 px-6 flex items-center justify-around z-50 shadow-2xl backdrop-blur-md bg-opacity-95">
        <button 
          onClick={() => setCurrentView('TRANSACTIONS')}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${currentView === 'TRANSACTIONS' ? 'text-emerald-400' : 'text-gray-400'}`}
        >
          <Receipt size={20} />
          <span>Ledger</span>
        </button>
        <button 
          onClick={() => setCurrentView('CUSTOMERS')}
          className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${currentView === 'CUSTOMERS' ? 'text-emerald-400' : 'text-gray-400'}`}
        >
          <Users size={20} />
          <span>Matrix</span>
        </button>
        <button 
          onClick={clearLedger}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-red-400/80"
        >
          <Trash2 size={20} />
          <span>Wipe</span>
        </button>
      </nav>
    </>
  );
}