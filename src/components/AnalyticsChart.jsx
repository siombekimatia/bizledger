import React from 'react';
import { useLedger } from '../context/LedgerContext';

export default function AnalyticsChart() {
  const { transactions } = useLedger();

  const creditTx = transactions.filter(t => t.type === 'CREDIT' && t.status === 'PENDING');
  const cashTx = transactions.filter(t => t.type === 'CASH');

  const maxCount = Math.max(creditTx.length, cashTx.length, 1);
  const creditHeight = (creditTx.length / maxCount) * 100;
  const cashHeight = (cashTx.length / maxCount) * 100;

  return (
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h3 class="text-sm font-bold text-white mb-1">Volume Balance Analytics</h3>
      <p class="text-[11px] text-gray-400 mb-6">Distribution ratio of transaction metrics</p>
      
      <div class="h-28 flex items-end justify-center gap-12 border-b border-gray-800 pb-2">
        <div class="w-12 flex flex-col items-center gap-2">
          <div style={{ height: `${cashHeight}px` }} class="w-full bg-emerald-500 rounded-t min-h-[8px] transition-all duration-500"></div>
          <span class="text-[10px] font-mono text-gray-400">{cashTx.length} items</span>
        </div>
        <div class="w-12 flex flex-col items-center gap-2">
          <div style={{ height: `${creditHeight}px` }} class="w-full bg-amber-500 rounded-t min-h-[8px] transition-all duration-500"></div>
          <span class="text-[10px] font-mono text-gray-400">{creditTx.length} debts</span>
        </div>
      </div>
      <div class="flex justify-center gap-12 text-[11px] font-semibold mt-2 text-center">
        <span class="w-12 text-emerald-400">Cash Flow</span>
        <span class="w-12 text-amber-400">Credit Risk</span>
      </div>
    </div>
  );
}