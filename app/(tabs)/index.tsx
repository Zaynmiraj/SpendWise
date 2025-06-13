import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/Header';
import { Card } from '@/components/Card';
import { StatsCard } from '@/components/StatsCard';
import { DateFilterComponent } from '@/components/DateFilter';
import { TransactionList } from '@/components/TransactionList';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { DateFilter } from '@/types';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Settings,
} from 'lucide-react-native';
import { router } from 'expo-router';

export default function Dashboard() {
  const { theme } = useTheme();
  const { getStats, getFilteredTransactions, deleteTransaction } =
    useTransactions();
  const [dateFilter, setDateFilter] = useState<DateFilter>('month');

  const stats = getStats(dateFilter);
  const recentTransactions = getFilteredTransactions(dateFilter).slice(-5);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      padding: 20,
      gap: 20,
    },
    welcomeCard: {
      backgroundColor: theme.colors.primary,
      borderRadius: 20,
      padding: 24,
    },
    welcomeText: {
      fontSize: 18,
      fontFamily: 'Inter-Medium',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    balanceText: {
      fontSize: 32,
      fontFamily: 'Inter-Bold',
      color: '#FFFFFF',
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    sectionTitle: {
      fontSize: 20,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
      marginBottom: 12,
    },
  });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Dashboard"
        rightAction={{
          icon: <Settings size={24} color={theme.colors.text} />,
          onPress: () => router.push('/about'),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>Total Balance</Text>
          <Text style={styles.balanceText}>{formatAmount(stats.profit)}</Text>
        </Card>

        <DateFilterComponent
          selectedFilter={dateFilter}
          onFilterChange={setDateFilter}
        />

        <View style={styles.statsRow}>
          <StatsCard
            title="Income"
            amount={stats.totalIncome}
            type="income"
            icon={<TrendingUp size={20} color={theme.colors.income} />}
          />
          <StatsCard
            title="Expenses"
            amount={stats.totalExpense}
            type="expense"
            icon={<TrendingDown size={20} color={theme.colors.expense} />}
          />
        </View>

        <View style={styles.statsRow}>
          <StatsCard
            title="Profit"
            amount={stats.profit}
            type={stats.profit >= 0 ? 'income' : 'expense'}
            icon={
              <DollarSign
                size={20}
                color={
                  stats.profit >= 0 ? theme.colors.income : theme.colors.expense
                }
              />
            }
          />
          <StatsCard
            title="Transactions"
            amount={stats.transactionCount}
            icon={<Activity size={20} color={theme.colors.primary} />}
          />
        </View>

        <View>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TransactionList
            transactions={recentTransactions}
            onDeleteTransaction={deleteTransaction}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
