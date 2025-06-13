import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { useTheme } from '@/contexts/ThemeContext';

interface StatsCardProps {
  title: string;
  amount: number;
  type?: 'income' | 'expense' | 'neutral';
  icon?: React.ReactNode;
}

export function StatsCard({
  title,
  amount,
  type = 'neutral',
  icon,
}: StatsCardProps) {
  const { theme } = useTheme();

  const getAmountColor = () => {
    switch (type) {
      case 'income':
        return theme.colors.income;
      case 'expense':
        return theme.colors.expense;
      default:
        return theme.colors.text;
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      marginVertical: 10,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    title: {
      fontSize: 14,
      fontFamily: 'Inter-Medium',
      color: theme.colors.textSecondary,
      marginLeft: icon ? 8 : 0,
    },
    amount: {
      fontSize: 24,
      fontFamily: 'Inter-Bold',
      color: getAmountColor(),
    },
  });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        {icon}
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.amount}>{formatAmount(amount)}</Text>
    </Card>
  );
}
