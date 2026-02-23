import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@hooks/useTheme';

const THUMB = { width: 280, height: 160 };
const POSTER = { width: 160, height: 240 };
const ITEM_COUNT = 3;

const SkeletonBox = ({ style, shimmer }) => {
  const { theme } = useTheme();
  return (
    <Animated.View
      style={[
        style,
        { backgroundColor: theme.skeletonBase },
        { opacity: shimmer },
      ]}
    />
  );
};

const CarouselSkeletonRow = ({ type, shimmer }) => {
  const size = type === 'poster' ? POSTER : THUMB;
  return (
    <View style={styles.row}>
      {Array.from({ length: ITEM_COUNT }).map((_, i) => (
        <View
          key={i}
          style={[styles.card, { width: size.width, height: size.height }]}
        >
          <SkeletonBox
            shimmer={shimmer}
            style={[styles.cardImage, { height: type === 'poster' ? '85%' : '75%' }]}
          />
          <View style={styles.cardFooter}>
            <SkeletonBox shimmer={shimmer} style={styles.titleBar} />
            <SkeletonBox shimmer={shimmer} style={styles.titleBarShort} />
          </View>
        </View>
      ))}
    </View>
  );
};

const CarouselSkeleton = () => {
  const { theme } = useTheme();
  const shimmer = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [shimmer]);

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <SkeletonBox shimmer={shimmer} style={[styles.sectionTitle, { backgroundColor: theme.skeletonBase }]} />
        <CarouselSkeletonRow type="thumb" shimmer={shimmer} />
      </View>

      <View style={styles.section}>
        <SkeletonBox shimmer={shimmer} style={[styles.sectionTitle, { backgroundColor: theme.skeletonBase }]} />
        <CarouselSkeletonRow type="poster" shimmer={shimmer} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    height: 22,
    width: 160,
    borderRadius: 6,
    marginBottom: 16,
    marginHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    borderRadius: 0,
  },
  cardFooter: {
    padding: 8,
    gap: 6,
  },
  titleBar: {
    height: 12,
    borderRadius: 4,
    width: '80%',
  },
  titleBarShort: {
    height: 12,
    borderRadius: 4,
    width: '50%',
  },
});

export default CarouselSkeleton;
