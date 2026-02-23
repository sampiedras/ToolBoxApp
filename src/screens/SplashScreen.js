import React, { useEffect, useRef, useState } from 'react';
import { Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { checkAuth, setSplashComplete } from '@store/slices/authSlice';
import { useTheme } from '@hooks/useTheme';
import SVGLogo from '@components/common/svg/SVGLogo';

const SplashScreen = () => {
  const dispatch = useDispatch();
  const { theme } = useTheme();
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const [isAnimation, setIsAnimation] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      setIsAnimation(true);
    });

    dispatch(checkAuth()).finally(() => {
      setIsAuth(true);
    });
  }, [dispatch, opacityAnim]);

  useEffect(() => {
    if (isAnimation && isAuth) {
      setTimeout(() => {
        dispatch(setSplashComplete());
      }, 300);
    }
  }, [isAnimation, isAuth, dispatch]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Animated.View style={[styles.logoContainer, { opacity: opacityAnim }]}>
        <SVGLogo />
      </Animated.View>
      <Animated.View style={{ opacity: opacityAnim }}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>STREAM</Text>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
});

export default SplashScreen;
