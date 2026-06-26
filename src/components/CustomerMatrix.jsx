import React from 'react';
import { useLedger } from '../context/LedgerContext';
import { User, FileText, ChevronRight } from 'lucide-react';

export default function CustomerMatrix() {
  const { transactions, setSelectedCustomer } = useLedger();

  // Aggregate stats per unique customer name
  const customerSummary = transactions.reduce((acc, tx) => {
    const name = tx.customer;
    if (!acc[name]) {
      acc[name] = { name, totalTransactions: 0, totalOwed: 0, totalPaid: 0 };
    }
    
    acc[name].totalTransactions += 1;
    if (tx.type === 'CREDIT' && tx.status === 'PENDING') {
      acc[name].totalOwed += tx.amount;
    } else if (tx.status === 'PAID') {
      acc[name].totalPaid += tx.amount;
    }
    return acc;
  }, {});

  const customers = Object.values(customerSummary);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="p-5 border-b border-gray-800">
        <h3 className="text-sm font-bold text-white">Aggregated Customer Matrix</h3>
        <p className="text-xs text-gray-400">Consolidated overview of lifetime transaction records and accounts</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-gray-400">
          <thead className="bg-gray-950 text-[10px] uppercase tracking-wider text-gray-500 border-b border-gray-800">
            <tr>
              <th className="px-6 py-3">Customer Entity</th>
              <th className="px-6 py-3">Frequency</th>
              <th className="px-6 py-3">Total Settled (CASH)</th>
              <th className="px-6 py-3">Active Risk (DEBT)</th>
              <th className="px-6 py-3 text-right">Statements</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-850">
            {customers.map((c) => (
              <tr key={c.name} className="hover:bg-gray-850/30 transition-colors">
                <td className="px-6 py-4 flex items-center gap-2.5 font-semibold text-white">
                  <div className="w-7 h-7 rounded-full bg-gray-850 flex items-center justify-center text-gray-400 border border-gray-800">
                    <User size={14} />
                  </div>
                  {c.name}
                </td>
                <td className="px-6 py-4 font-mono">{c.totalTransactions} entries</td>
                <td className="px-6 py-4 font-mono text-emerald-400 font-semibold">KES {c.totalPaid.toLocaleString()}</td>
                <td className="px-6 py-4 font-mono text-amber-400 font-semibold">KES {c.totalOwed.toLocaleString()}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => setSelectedCustomer(c.name)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/5 px-2 py-1 rounded border border-emerald-500/10"
                  >
                    <FileText size={12} /> View Dossier <ChevronRight size={12} />
                  </button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-12 text-gray-500 italic">No registered user metrics present. Record a transaction to instantiate data matrices.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}