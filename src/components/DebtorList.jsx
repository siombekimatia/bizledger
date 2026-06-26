import React from 'react';
import { useLedger } from '../context/LedgerContext';
import { CheckCircle2, User, Search, Download } from 'lucide-react';

export default function DebtorList() {
  const { transactions, markAsPaid, filter, setFilter, searchQuery, setSearchQuery, exportToCSV } = useLedger();

  // Multi-tier search and status filtering logic
  const filteredTransactions = transactions.filter(tx => {
    const matchesFilter = 
      filter === 'ALL' || 
      (filter === 'DEBT' && tx.type === 'CREDIT' && tx.status === 'PENDING') || 
      (filter === 'PAID' && tx.status === 'PAID');

    const matchesSearch = tx.customer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col">
      {/* Header Controls Block */}
      <div className="p-5 border-b border-gray-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-white">Accounts & Statement Registry</h3>
            <p className="text-xs text-gray-400">Manage real-time micro-lending states</p>
          </div>
          
          <button 
            onClick={exportToCSV}
            className="flex items-center justify-center gap-2 px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-xs font-semibold text-gray-200 hover:bg-gray-750 transition-colors self-start sm:self-auto"
          >
            <Download size={14} /> Export CSV
          </button>
        </div>

        {/* Search Input Bar + Filter Buttons */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={15} />
            <input 
              type="text" 
              placeholder="Search customer entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-500/50"
            />
          </div>
          
          <div className="flex bg-gray-950 p-1 rounded-lg border border-gray-850 self-start">
            {['ALL', 'DEBT', 'PAID'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-[11px] font-bold rounded-md transition-colors ${filter === f ? 'bg-gray-800 text-emerald-400 shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                {f === 'DEBT' ? 'Active Debts' : f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-gray-400 min-w-[600px]">
          <thead className="bg-gray-950 text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-800">
            <tr>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Customer Reference</th>
              <th className="px-6 py-3">Classification</th>
              <th className="px-6 py-3">Value</th>
              <th className="px-6 py-3 text-right">Settlement Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-850">
            {filteredTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-850/20 transition-colors">
                <td className="px-6 py-4 font-mono text-[11px] text-gray-400">
                  {new Date(tx.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 flex items-center gap-2 font-semibold text-white">
                  <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center text-gray-400">
                    <User size={10} />
                  </div>
                  {tx.customer}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${tx.type === 'CASH' || tx.status === 'PAID' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'}`}>
                    {tx.status === 'PAID' ? 'Paid Cash' : tx.type === 'CREDIT' ? 'On Credit (Debt)' : 'Immediate Cash'}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-gray-200 font-semibold">
                  KES {tx.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right">
                  {tx.type === 'CREDIT' && tx.status === 'PENDING' ? (
                    <button
                      onClick={() => markAsPaid(tx.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-2 py-1 rounded border border-emerald-500/20 transition-colors"
                    >
                      <CheckCircle2 size={12} /> Settle Account
                    </button>
                  ) : (
                    <span className="text-[11px] text-gray-500 italic font-medium">Cleared</span>
                  )}
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-12 text-gray-500 italic">
                  No records matching criteria inside this viewport module.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}