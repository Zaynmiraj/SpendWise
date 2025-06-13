import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Card } from '@/components/Card';
import { useTheme } from '@/contexts/ThemeContext';
import {
  ArrowLeft,
  Smartphone,
  Shield,
  BarChart3,
  Download,
} from 'lucide-react-native';

export default function About() {
  const { theme } = useTheme();

  const features = [
    {
      icon: <Smartphone size={24} color={theme.colors.primary} />,
      title: 'Mobile First',
      description:
        'Designed specifically for mobile devices with intuitive touch interactions',
    },
    {
      icon: <Shield size={24} color={theme.colors.primary} />,
      title: 'Secure Storage',
      description:
        'All your data is stored locally on your device for maximum privacy',
    },
    {
      icon: <BarChart3 size={24} color={theme.colors.primary} />,
      title: 'Smart Analytics',
      description:
        'Get insights into your spending patterns with detailed statistics',
    },
    {
      icon: <Download size={24} color={theme.colors.primary} />,
      title: 'Data Export',
      description:
        'Export your transaction history to CSV for backup or analysis',
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    backButton: {
      padding: 8,
      marginRight: 12,
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
    },
    content: {
      flex: 1,
      padding: 20,
      gap: 20,
    },
    appInfo: {
      alignItems: 'center',
      marginBottom: 20,
    },
    appIcon: {
      width: 80,
      height: 80,
      borderRadius: 20,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    appName: {
      fontSize: 28,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
      marginBottom: 8,
    },
    appVersion: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
      marginBottom: 16,
    },
    appDescription: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
    },
    sectionTitle: {
      fontSize: 20,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
      marginBottom: 16,
    },
    featuresList: {
      gap: 16,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 16,
    },
    featureContent: {
      flex: 1,
    },
    featureTitle: {
      fontSize: 16,
      fontFamily: 'Inter-SemiBold',
      color: theme.colors.text,
      marginBottom: 4,
    },
    featureDescription: {
      fontSize: 14,
      fontFamily: 'Inter-Regular',
      color: theme.colors.textSecondary,
      lineHeight: 20,
    },
    footer: {
      alignItems: 'center',
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      marginBottom: 40,
    },
    footerText: {
      color: theme.colors.text, // Text color from theme
      textAlign: 'center',
      fontSize: 14,
    },
    footerHeading: {
      fontWeight: 'bold',
      fontSize: 16,
      color: theme.colors.accent, // Accent color from theme
    },
    footerDeveloper: {
      fontSize: 18,
      color: theme.colors.primary, // Primary color from theme for emphasis
      fontWeight: 'bold',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.appInfo}>
            <View style={styles.appIcon}>
              <BarChart3 size={40} color="#FFFFFF" />
            </View>
            <Text style={styles.appName}>SpendWise</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appDescription}>
              Take control of your finances with our comprehensive expense
              tracking app. Monitor your income, track expenses, and gain
              valuable insights into your spending habits.
            </Text>
          </View>
        </Card>

        <Card style={{ marginVertical: 10 }}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                {feature.icon}
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        <Card>
          <View style={styles.footer}>
            <TouchableOpacity
              onPress={() => Linking.openURL('https://facebook.com/fedumiraj')}
            >
              <Text style={styles.footerText}>
                <Text style={styles.footerHeading}>
                  Crafted with Passion by{' '}
                </Text>
                <Text style={styles.footerDeveloper}>ZaYn Miraj</Text>
                {'\n'}© 2025 - All Rights Reserved
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
