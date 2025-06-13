import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { DateFilter } from '@/types';
import { useTheme } from '@/contexts/ThemeContext';

interface DateFilterProps {
  selectedFilter: DateFilter;
  onFilterChange: (filter: DateFilter) => void;
}

export function DateFilterComponent({
  selectedFilter,
  onFilterChange,
}: DateFilterProps) {
  const { theme } = useTheme();
  const filters: { label: string; value: DateFilter }[] = [
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
    { label: 'Year', value: 'year' },
  ];

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      padding: 4,
      marginVertical: 12,
    },
    filterButton: {
      flex: 1,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: 'center',
    },
    activeFilter: {
      backgroundColor: theme.colors.primary,
    },
    filterText: {
      fontFamily: 'Inter-Medium',
      fontSize: 14,
      color: theme.colors.textSecondary,
    },
    activeFilterText: {
      color: '#FFFFFF',
    },
  });

  return (
    <View style={styles.container}>
      {filters.map(({ label, value }) => (
        <TouchableOpacity
          key={value}
          style={[
            styles.filterButton,
            selectedFilter === value && styles.activeFilter,
          ]}
          onPress={() => onFilterChange(value)}
        >
          <Text
            style={[
              styles.filterText,
              selectedFilter === value && styles.activeFilterText,
            ]}
          >
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
