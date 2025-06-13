import { AppTheme } from '@/types';

export const THEMES: AppTheme[] = [
  {
    id: 'light',
    name: 'Light',
    colors: {
      primary: '#10B981',
      secondary: '#3B82F6',
      accent: '#F59E0B',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      text: '#1F2937',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      income: '#10B981',
      expense: '#EF4444',
    },
  },
  {
    id: 'dark',
    name: 'Dark',
    colors: {
      primary: '#10B981',
      secondary: '#3B82F6',
      accent: '#F59E0B',
      background: '#111827',
      surface: '#1F2937',
      text: '#F9FAFB',
      textSecondary: '#9CA3AF',
      border: '#374151',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      income: '#34D399',
      expense: '#F87171',
    },
  },
  {
    id: 'purple',
    name: 'Purple',
    colors: {
      primary: '#8B5CF6',
      secondary: '#06B6D4',
      accent: '#F59E0B',
      background: '#FAFAFA',
      surface: '#F3F4F6',
      text: '#1F2937',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      income: '#10B981',
      expense: '#EF4444',
    },
  },
];

export const DEFAULT_THEME = THEMES[0];