export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface AppTheme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    income: string;
    expense: string;
  };
}

export type DateFilter = 'week' | 'month' | 'year';

export interface DashboardStats {
  totalIncome: number;
  totalExpense: number;
  profit: number;
  transactionCount: number;
}