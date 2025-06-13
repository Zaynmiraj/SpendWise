import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/Header';
import { TransactionForm } from '@/components/TransactionForm';
import { useTheme } from '@/contexts/ThemeContext';

export default function Income() {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      padding: 20,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Add Income" />
      <View style={styles.content}>
        <TransactionForm type="income" />
      </View>
    </SafeAreaView>
  );
}