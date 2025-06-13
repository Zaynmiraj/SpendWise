import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/Header';
import { DateFilterComponent } from '@/components/DateFilter';
import { TransactionList } from '@/components/TransactionList';
import { Button } from '@/components/Button';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { DateFilter } from '@/types';
import { Download } from 'lucide-react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export default function History() {
  const { theme } = useTheme();
  const { getFilteredTransactions, deleteTransaction } = useTransactions();
  const [dateFilter, setDateFilter] = useState<DateFilter>('month');

  const transactions = getFilteredTransactions(dateFilter);

  const exportToCSV = async () => {
    if (transactions.length === 0) {
      Alert.alert('No Data', 'No transactions to export');
      return;
    }

    const headers = 'Date,Type,Category,Description,Amount\n';
    const csvData = transactions
      .map(t => 
        `${new Date(t.date).toLocaleDateString()},${t.type},${t.category},"${t.description}",${t.amount}`
      )
      .join('\n');
    
    const csvContent = headers + csvData;
    const fileName = `transactions_${dateFilter}_${new Date().toISOString().split('T')[0]}.csv`;
    const fileUri = FileSystem.documentDirectory + fileName;

    try {
      await FileSystem.writeAsStringAsync(fileUri, csvContent, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri);
      } else {
        Alert.alert('Success', `File saved to ${fileUri}`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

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
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    title: {
      fontSize: 20,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
    },
    exportButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: theme.colors.secondary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
    },
    exportButtonText: {
      fontSize: 14,
      fontFamily: 'Inter-SemiBold',
      color: '#FFFFFF',
    },
    transactionCount: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
      marginBottom: 16,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Transaction History" />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <DateFilterComponent
          selectedFilter={dateFilter}
          onFilterChange={setDateFilter}
        />

        <View style={styles.header}>
          <Text style={styles.title}>Transactions</Text>
          <Button
            title="Export CSV"
            onPress={exportToCSV}
            variant="secondary"
            size="small"
          />
        </View>

        <Text style={styles.transactionCount}>
          {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </Text>

        <TransactionList
          transactions={transactions}
          onDeleteTransaction={deleteTransaction}
        />
      </ScrollView>
    </SafeAreaView>
  );
}