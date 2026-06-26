import React, { useState } from 'react';
import { useLedger } from '../context/LedgerContext';
import { PlusCircle } from 'lucide-react';

export default function TransactionForm() {
  const { addTransaction } = useLedger();
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('CREDIT');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customer || !amount) return;
    addTransaction({
      customer,
      amount: parseFloat(amount),
      type,
      status: type === 'CREDIT' ? 'PENDING' : 'PAID'
    });
    setCustomer('');
    setAmount('');
  };

  return (
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 class="text-sm font-bold text-white mb-4">Record New Entry</h3>
      <form onSubmit={handleSubmit} class="space-y-4">
        <div>
          <label class="block text-[11px] font-medium text-gray-400 uppercase mb-1">Customer / Entity</label>
          <input 
            type="text" required value={customer} onChange={e => setCustomer(e.target.value)}
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="e.g. David Langat"
          />
        </div>
        <div>
          <label class="block text-[11px] font-medium text-gray-400 uppercase mb-1">Transaction Value (KES)</label>
          <input 
            type="number" required value={amount} onChange={e => setAmount(e.target.value)}
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="0.00"
          />
        </div>
        <div>
          <label class="block text-[11px] font-medium text-gray-400 uppercase mb-1">Bookkeeping Classification</label>
          <div class="grid grid-cols-2 gap-2 bg-gray-950 p-1 rounded-lg border border-gray-800">
            <button 
              type="button" onClick={() => setType('CREDIT')}
              class={`py-1.5 text-xs font-semibold rounded-md transition-colors ${type === 'CREDIT' ? 'bg-amber-600/20 text-amber-400 border border-amber-500/30' : 'text-gray-400'}`}
            >
              On Credit (Debt)
            </button>
            <button 
              type="button" onClick={() => setType('CASH')}
              class={`py-1.5 text-xs font-semibold rounded-md transition-colors ${type === 'CASH' ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'text-gray-400'}`}
            >
              Immediate Cash
            </button>
          </div>
        </div>
        <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-md">
          <PlusCircle size={14} /> Commit Entry to Ledger
        </button>
      </form>
    </div>
  );
}