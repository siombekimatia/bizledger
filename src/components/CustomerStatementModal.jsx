import React from 'react';
import { useLedger } from '../context/LedgerContext';
import { X, FileText, Calendar, Check, AlertCircle } from 'lucide-react';

export default function CustomerStatementModal() {
  const { selectedCustomer, setSelectedCustomer, transactions, markAsPaid } = useLedger();

  if (!selectedCustomer) return null;

  const customerTx = transactions.filter(
    t => t.customer.toLowerCase() === selectedCustomer.toLowerCase()
  );

  const pendingDebts = customerTx.filter(t => t.status === 'PENDING');
  const settledPayments = customerTx.filter(t => t.status === 'PAID');
  
  const totalOwed = pendingDebts.reduce((sum, t) => sum + t.amount, 0);
  const totalPaid = settledPayments.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div class="fixed inset-0 bg-gray-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-xl overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div class="p-6 border-b border-gray-800 flex items-center justify-between bg-gray-950/40">
          <div class="flex items-center gap-2.5">
            <FileText class="text-emerald-500" size={20} />
            <div>
              <h3 class="text-base font-bold text-white">Account Statement Profile</h3>
              <p class="text-xs text-gray-400">Customer Reference: {selectedCustomer}</p>
            </div>
          </div>
          <button 
            onClick={() => setSelectedCustomer(null)}
            class="text-gray-400 hover:text-white p-1 bg-gray-800 rounded-md transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Statement Financial Summary */}
        <div class="p-6 grid grid-cols-2 gap-4 bg-gray-950/20 border-b border-gray-800">
          <div class="bg-gray-950 border border-gray-850 p-4 rounded-lg">
            <span class="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Total Outstanding Debt</span>
            <span class="text-xl font-bold font-mono text-amber-400">KES {totalOwed.toLocaleString()}</span>
          </div>
          <div class="bg-gray-950 border border-gray-850 p-4 rounded-lg">
            <span class="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Total Lifetime Settled</span>
            <span class="text-xl font-bold font-mono text-emerald-400">KES {totalPaid.toLocaleString()}</span>
          </div>
        </div>

        {/* Ledger Timeline */}
        <div class="p-6 space-y-4">
          <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Transaction Ledger History</h4>
          <div class="max-h-48 overflow-y-auto space-y-2.5 pr-1">
            {customerTx.map((tx) => (
              <div key={tx.id} class="flex items-center justify-between bg-gray-950 border border-gray-850 p-3 rounded-lg text-xs">
                <div class="flex items-center gap-3">
                  <div class={`p-1.5 rounded-md ${tx.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    {tx.status === 'PENDING' ? <AlertCircle size={14} /> : <Check size={14} />}
                  </div>
                  <div>
                    <div class="font-semibold text-white">KES {tx.amount.toLocaleString()} ({tx.type})</div>
                    <div class="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                      <Calendar size={10} /> {tx.date}
                    </div>
                  </div>
                </div>
                
                {tx.status === 'PENDING' && (
                  <button
                    onClick={() => markAsPaid(tx.id)}
                    class="bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-600 hover:text-white px-2.5 py-1 rounded text-[10px] font-bold transition-all"
                  >
                    Clear This Debt
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div class="p-4 bg-gray-950 border-t border-gray-800 flex justify-end">
          <button
            onClick={() => setSelectedCustomer(null)}
            class="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-xs font-semibold transition-colors"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
}