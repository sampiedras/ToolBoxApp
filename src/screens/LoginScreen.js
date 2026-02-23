import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '@store/slices/authSlice';
import { useTheme } from '@hooks/useTheme';
import Button from '@components/common/atoms/Button';
import Input from '@components/common/atoms/Input';
import { showError } from '@components/common/atoms/Snackbar';
import ThemeToggle from '@components/molecules/ThemeToggle';
import SVGLogo from '@components/common/svg/SVGLogo';
import SVGAccount from '@components/common/svg/SVGAccount';

const LoginScreen = () => {
  const [sub, setSub] = useState('ToolboxMobileTest');
  const dispatch = useDispatch();
  const { status, error } = useSelector(state => state.auth);
  const { theme } = useTheme();

  useEffect(() => {
    if (error) {
      showError(error.message, 3000);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleLogin = () => {
    if (!sub.trim()) return;
    dispatch(loginUser(sub));
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <SVGLogo />
          </View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Welcome Back
          </Text>

          <Input
            label="Sub"
            value={sub}
            onChangeText={setSub}
            placeholder="Enter subscriber ID"
            Icon={SVGAccount}
          />

          <Button
            title="Log In"
            onPress={handleLogin}
            loading={status === 'loading'}
            variant="primary"
            size="medium"
          />
        </View>
      </TouchableWithoutFeedback>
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
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
});

export default LoginScreen;
