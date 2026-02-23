import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCarousels } from '@store/slices/dataSlice';
import ThemeToggle from '@components/molecules/ThemeToggle';
import Carousel from '@components/molecules/Carousel';
import CarouselSkeleton from '@components/molecules/CarouselSkeleton';
import { useTheme } from '@hooks/useTheme';
import { showError } from '@components/common/atoms/Snackbar';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { carousels, status, error } = useSelector(state => state.data);

  useEffect(() => {
    dispatch(fetchCarousels());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const msg = error?.message || 'Error loading carousels';
      showError(msg);
    }
  }, [error]);

  const handleItemPress = (item) => {
    if (item.videoUrl) {
      navigation.navigate('Player', {
        videoUrl: item.videoUrl,
        imageUrl: item.imageUrl,
        title: item.title,
      });
    } else {
      showError('Video no disponible');
    }
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <ThemeToggle />
      </View>
      {status === 'loading' ? (
        <CarouselSkeleton />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {carousels.length > 0 ? (
            carousels.map((carousel, index) => (
              <Carousel
                key={`carousel-${index}`}
                carousel={carousel}
                onItemPress={handleItemPress}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                No carousels available
              </Text>
            </View>
          )}
        </ScrollView>
      )}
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
    paddingTop: 60,
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
  },
});

export default HomeScreen;
