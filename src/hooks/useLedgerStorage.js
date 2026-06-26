import { useState, useEffect } from 'react';

export function useLedgerStorage() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('bizledger_txs');
    return saved ? JSON.parse(saved) : [
      { id: '1', customer: 'John Doe', amount: 1500, type: 'CREDIT', date: '2026-06-24', status: 'PENDING' },
      { id: '2', customer: 'Mama Mary', amount: 3200, type: 'CASH', date: '2026-06-25', status: 'PAID' },
      { id: '3', customer: 'Alice Kamau', amount: 850, type: 'CREDIT', date: '2026-06-26', status: 'PENDING' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('bizledger_txs', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [
      ...prev,
      { ...tx, id: crypto.randomUUID(), date: new Date().toISOString().split('T')[0] }
    ]);
  };

  const markAsPaid = (id) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: 'PAID', type: 'CASH' } : tx))
    );
  };

  const clearLedger = () => {
    localStorage.removeItem('bizledger_txs');
    setTransactions([]);
  };

  return { transactions, addTransaction, markAsPaid, clearLedger };
}