import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Card } from './Card';
import { useTheme } from '@/contexts/ThemeContext';
import { Transaction } from '@/types';
import { Trash2 } from 'lucide-react-native';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction?: (id: string) => void;
}

export function TransactionList({ transactions, onDeleteTransaction }: TransactionListProps) {
  const { theme } = useTheme();

  const handleDelete = (transaction: Transaction) => {
    Alert.alert(
      'Delete Transaction',
      `Are you sure you want to delete this ${transaction.type}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteTransaction?.(transaction.id),
        },
      ]
    );
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
    },
    emptyText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    transactionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    transactionInfo: {
      flex: 1,
    },
    description: {
      fontSize: 16,
      fontFamily: 'Inter-SemiBold',
      color: theme.colors.text,
      marginBottom: 4,
    },
    categoryAndDate: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    category: {
      fontSize: 14,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
    },
    date: {
      fontSize: 14,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
    },
    amountContainer: {
      alignItems: 'flex-end',
      marginRight: 8,
    },
    amount: {
      fontSize: 18,
      fontFamily: 'Inter-Bold',
    },
    incomeAmount: {
      color: theme.colors.income,
    },
    expenseAmount: {
      color: theme.colors.expense,
    },
    deleteButton: {
      padding: 8,
    },
  });

  const renderTransaction = ({ item, index }: { item: Transaction; index: number }) => (
    <View
      style={[
        styles.transactionItem,
        index === transactions.length - 1 && { borderBottomWidth: 0 },
      ]}
    >
      <View style={styles.transactionInfo}>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.categoryAndDate}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.date}>• {formatDate(item.date)}</Text>
        </View>
      </View>
      <View style={styles.amountContainer}>
        <Text
          style={[
            styles.amount,
            item.type === 'income' ? styles.incomeAmount : styles.expenseAmount,
          ]}
        >
          {item.type === 'income' ? '+' : '-'}{formatAmount(item.amount)}
        </Text>
      </View>
      {onDeleteTransaction && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item)}
        >
          <Trash2 size={20} color={theme.colors.error} />
        </TouchableOpacity>
      )}
    </View>
  );

  if (transactions.length === 0) {
    return (
      <Card style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No transactions found</Text>
        </View>
      </Card>
    );
  }

  return (
    <Card style={styles.container}>
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </Card>
  );
}