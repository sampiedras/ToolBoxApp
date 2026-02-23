import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Animated,
} from 'react-native';
import Video from 'react-native-video';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';

const HLS_BUFFER_CONFIG = {
  minBufferMs: 5000,
  maxBufferMs: 15000,
  bufferForPlaybackMs: 1000,
  bufferForPlaybackAfterRebufferMs: 2000,
  live: { targetOffsetMs: 500 },
};

const AUTO_HIDE_MS = 3500;

const PlayerScreen = () => {
  const navigation = useNavigation();
  const { videoUrl, imageUrl, title } = useRoute().params || {};
  const { theme } = useTheme();
  const overlayOpacity = useRef(new Animated.Value(1)).current;
  const isOverlayVisible = useRef(true);
  const hideTimer = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const animateOverlay = useCallback((toValue, duration = 250) => {
    Animated.timing(overlayOpacity, {
      toValue,
      duration,
      useNativeDriver: true,
    }).start(() => {
      isOverlayVisible.current = toValue === 1;
    });
  }, [overlayOpacity]);

  const scheduleHide = useCallback(() => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => animateOverlay(0, 350), AUTO_HIDE_MS);
  }, [animateOverlay]);

  const handleScreenTap = useCallback(() => {
    if (!isOverlayVisible.current) {
      animateOverlay(1, 200);
    }
    scheduleHide();
  }, [animateOverlay, scheduleHide]);

  // Sync overlay with Android native controls visibility
  const handleControlsVisibilityChange = useCallback(({ isVisible }) => {
    animateOverlay(isVisible ? 1 : 0, isVisible ? 200 : 350);
    if (isVisible) {
      scheduleHide();
    } else {
      clearTimeout(hideTimer.current);
    }
  }, [animateOverlay, scheduleHide]);

  useEffect(() => {
    scheduleHide();
    return () => clearTimeout(hideTimer.current);
  }, [scheduleHide]);

  if (!videoUrl) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <SafeAreaView edges={['top']} style={styles.topBar}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.iconText}>✕</Text>
          </TouchableOpacity>
        </SafeAreaView>
        <Text style={[styles.unavailableText, { color: theme.textSecondary }]}>
          Video no disponible
        </Text>
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={handleScreenTap}>
      <View style={styles.container}>
        <Video
          source={{ uri: videoUrl }}
          style={styles.video}
          controls
          resizeMode="contain"
          fullscreenOrientation="landscape"
          fullscreenAutorotate
          poster={imageUrl ? { source: { uri: imageUrl }, resizeMode: 'cover' } : undefined}
          bufferConfig={HLS_BUFFER_CONFIG}
          preferredForwardBufferDuration={5}
          automaticallyWaitsToMinimizeStalling
          playInBackground={false}
          playWhenInactive={false}
          controlsStyles={{
            seekIncrementMS: 10000,
            hideNavigationBarOnFullScreenMode: true,
            hideNotificationBarOnFullScreenMode: true,
            hideSettingButton: true,
          }}
          onLoadStart={() => setIsLoading(true)}
          onLoad={() => setIsLoading(false)}
          onError={useCallback((e) => {
            setIsLoading(false);
            console.error('Video Error:', e.error);
          }, [])}
          onControlsVisibilityChange={handleControlsVisibilityChange}
        />

        {isLoading && (
          <View style={styles.loaderContainer} pointerEvents="none">
            <ActivityIndicator size="large" color={theme.primary} />
            {title && (
              <Text style={styles.loaderTitle} numberOfLines={1}>
                {title}
              </Text>
            )}
          </View>
        )}

        {/* Overlay sincronizada con los controles nativos */}
        <Animated.View
          style={[styles.overlay, { opacity: overlayOpacity }]}
          pointerEvents="box-none"
        >
          <SafeAreaView edges={['top']} style={styles.topBar}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.iconText}>✕</Text>
            </TouchableOpacity>
          </SafeAreaView>

        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loaderTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '500',
    maxWidth: '70%',
    textAlign: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  unavailableText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default PlayerScreen;
