import React, { createContext, useContext, ReactNode } from 'react';
import { Transaction, DashboardStats, DateFilter } from '@/types';
import { useAsyncStorage } from '@/hooks/useStorage';

interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getStats: (filter?: DateFilter) => DashboardStats;
  getFilteredTransactions: (filter?: DateFilter) => Transaction[];
  clearAllTransactions: () => void;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
  const { value: transactions, storeValue: setTransactions } = useAsyncStorage<Transaction[]>('transactions', []);

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTransactions([...transactions, newTransaction]);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const updatedTransactions = transactions.map(t => 
      t.id === id ? { ...t, ...updates } : t
    );
    setTransactions(updatedTransactions);
  };

  const deleteTransaction = (id: string) => {
    const filteredTransactions = transactions.filter(t => t.id !== id);
    setTransactions(filteredTransactions);
  };

  const getFilteredTransactions = (filter?: DateFilter): Transaction[] => {
    if (!filter) return transactions;

    const now = new Date();
    const filterDate = new Date();

    switch (filter) {
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    return transactions.filter(t => new Date(t.date) >= filterDate);
  };

  const getStats = (filter?: DateFilter): DashboardStats => {
    const filteredTransactions = getFilteredTransactions(filter);
    
    const totalIncome = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      profit: totalIncome - totalExpense,
      transactionCount: filteredTransactions.length,
    };
  };

  const clearAllTransactions = () => {
    setTransactions([]);
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      getStats,
      getFilteredTransactions,
      clearAllTransactions,
    }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}