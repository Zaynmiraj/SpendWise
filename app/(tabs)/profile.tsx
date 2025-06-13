import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/Header';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { useAsyncStorage } from '@/hooks/useStorage';
import { User } from '@/types';
import { Settings, Palette, Trash2, Info } from 'lucide-react-native';
import { router } from 'expo-router';

export default function Profile() {
  const { theme, themes, setTheme } = useTheme();
  const { clearAllTransactions } = useTransactions();
  const { value: user, storeValue: setUser } = useAsyncStorage<User>('user', {
    name: '',
    email: '',
    phone: '',
  });

  const [editedUser, setEditedUser] = useState(user);
  const [showThemes, setShowThemes] = useState(false);

  const handleSaveProfile = () => {
    setUser(editedUser);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleClearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your transactions. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: () => {
            clearAllTransactions();
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ]
    );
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
    sectionTitle: {
      fontSize: 18,
      fontFamily: 'Inter-Bold',
      color: theme.colors.text,
      marginBottom: 12,
    },
    inputGroup: {
      gap: 8,
    },
    label: {
      fontSize: 16,
      fontFamily: 'Inter-SemiBold',
      color: theme.colors.text,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 12,
      padding: 16,
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
    },
    themeSelector: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 12,
      backgroundColor: theme.colors.background,
    },
    themeSelectorText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.text,
    },
    themeOptions: {
      marginTop: 8,
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    themeOption: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    themeOptionText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.text,
    },
    activeTheme: {
      backgroundColor: theme.colors.primary + '20',
    },
    settingsItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    settingsItemText: {
      fontSize: 16,
      fontFamily: 'Inter-Regular',
      color: theme.colors.text,
      marginLeft: 12,
      flex: 1,
    },
    dangerText: {
      color: theme.colors.error,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Profile" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={editedUser.name}
              onChangeText={(text) =>
                setEditedUser({ ...editedUser, name: text })
              }
              placeholder="Enter your full name"
              placeholderTextColor={theme.colors.textSecondary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={editedUser.email}
              onChangeText={(text) =>
                setEditedUser({ ...editedUser, email: text })
              }
              placeholder="Enter your email"
              placeholderTextColor={theme.colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              value={editedUser.phone}
              onChangeText={(text) =>
                setEditedUser({ ...editedUser, phone: text })
              }
              placeholder="Enter your phone number"
              placeholderTextColor={theme.colors.textSecondary}
              keyboardType="phone-pad"
            />
          </View>

          <Button
            title="Save Profile"
            onPress={handleSaveProfile}
            variant="primary"
            size="large"
          />
        </Card>

        <Card style={{ marginVertical: 10 }}>
          <Text style={styles.sectionTitle}>Appearance</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Theme</Text>
            <TouchableOpacity
              style={styles.themeSelector}
              onPress={() => setShowThemes(!showThemes)}
            >
              <Text style={styles.themeSelectorText}>{theme.name}</Text>
              <Palette size={20} color={theme.colors.textSecondary} />
            </TouchableOpacity>

            {showThemes && (
              <View style={styles.themeOptions}>
                {themes.map((t, index) => (
                  <TouchableOpacity
                    key={t.id}
                    style={[
                      styles.themeOption,
                      t.id === theme.id && styles.activeTheme,
                      index === themes.length - 1 && { borderBottomWidth: 0 },
                    ]}
                    onPress={() => {
                      setTheme(t.id);
                      setShowThemes(false);
                    }}
                  >
                    <Text style={styles.themeOptionText}>{t.name}</Text>
                    <View
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: t.colors.primary,
                      }}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Settings</Text>

          <TouchableOpacity
            style={styles.settingsItem}
            onPress={() => router.push('/about')}
          >
            <Info size={20} color={theme.colors.textSecondary} />
            <Text style={styles.settingsItemText}>About</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.settingsItem, { borderBottomWidth: 0 }]}
            onPress={handleClearAllData}
          >
            <Trash2 size={20} color={theme.colors.error} />
            <Text style={[styles.settingsItemText, styles.dangerText]}>
              Clear All Data
            </Text>
          </TouchableOpacity>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
