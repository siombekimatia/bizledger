import React, { createContext, useContext, useState } from 'react';
import { useLedgerStorage } from '../hooks/useLedgerStorage';

const LedgerContext = createContext();

export function LedgerProvider({ children }) {
  const { transactions, addTransaction, markAsPaid, clearLedger } = useLedgerStorage();
  const [filter, setFilter] = useState('ALL'); 
  const [selectedCustomer, setSelectedCustomer] = useState(null); 
  const [currentView, setCurrentView] = useState('TRANSACTIONS'); 
  const [searchQuery, setSearchQuery] = useState(''); // Text search filter state

  // CSV Generation Routine
  const exportToCSV = () => {
    if (transactions.length === 0) return alert("No ledger records available to export.");
    
    const headers = ['Date', 'Customer', 'Type', 'Amount (KES)', 'Status'];
    const rows = transactions.map(tx => [
      new Date(tx.date).toLocaleDateString(),
      `"${tx.customer.replace(/"/g, '""')}"`,
      tx.type,
      tx.amount,
      tx.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `BizLedger_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <LedgerContext.Provider value={{ 
      transactions, addTransaction, markAsPaid, clearLedger, 
      filter, setFilter, selectedCustomer, setSelectedCustomer,
      currentView, setCurrentView, searchQuery, setSearchQuery, exportToCSV
    }}>
      {children}
    </LedgerContext.Provider>
  );
}

export const useLedger = () => useContext(LedgerContext);