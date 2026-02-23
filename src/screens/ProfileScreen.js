import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { logoutUser } from '@store/slices/authSlice';
import { useTheme } from '@hooks/useTheme';
import Button from '@components/common/atoms/Button';
import ThemeToggle from '@components/molecules/ThemeToggle';
import SVGAccount from '@components/common/svg/SVGAccount';

const ProfileScreen = () => {
  const { theme } = useTheme();
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <ThemeToggle />
      </View>

      <View style={styles.content}>
        <View style={[styles.avatar, { backgroundColor: theme.primaryGlow }]}>
          <SVGAccount width={64} height={64} fill={theme.primary} />
        </View>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Mi perfil</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Tu sesión está activa. Puedes cerrar sesión cuando quieras.
        </Text>

        <View style={styles.actions}>
          <Button
            title="Cerrar sesión"
            onPress={() => dispatch(logoutUser())}
            variant="secondary"
            size="medium"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 40,
  },
  actions: {
    width: '100%',
    maxWidth: 280,
  },
});

export default ProfileScreen;
